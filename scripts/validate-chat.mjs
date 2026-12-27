// Validate src/data/chat.js against docs/chapters/NN.md.
//
// Checks: 32 chapters in id order with matching titles, legal speakers,
// non-empty original/translation, no replacement char / known typo /
// removed variant readings, per-message quote balance, docs 原文/解说
// sections present, chat-original coverage of the docs 原文 section, and
// chat-解说 purity against the docs 解说 section (every chat 解说
// character must appear, in order, in docs; docs additionally carries
// guide prefixes like 佛说：‘…’ that chat strips, so docs coverage is
// only floored, not exact).
//
// Coverage: both sides are normalized to letters/numbers only (whitespace,
// punctuation and quotes dropped), then coverage = LCS(chat, docs) / |docs|.
// Guide phrases (佛告须菩提： etc.) are narrator entries with their own
// original + 解说, so originals alone concatenate to the full chapter text
// and coverage is expected at 100%. The legacy scene field (transition
// phrase shown without 解说) is rejected outright.
//
// Variant readings are checked in chat data and the docs 原文 section only;
// mentions in 逐句解析 (discussing the circulating edition) are allowed.
// 七宝持用布施 is only a variant in chapter 28; chapter 32 keeps it.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const COVERAGE_MIN = 0.99; // originals concatenate to full text
const TRANSLATION_COVERAGE_MIN = 0.7; // docs 解说 guide prefixes are stripped in chat
const TRANSLATION_MAX = 80; // per-bubble 解说 cap (Space-version granularity)
const SPEAKERS = new Set(['buddha', 'subhuti', 'narrator']);
const BAD_PATTERNS = ['\uFFFD', '须菩提f'];
const VARIANT_PATTERNS = ['实无不来', '是名般若波罗蜜', '是名忍辱波罗蜜', '是名凡夫'];
const VARIANT_CH28 = '七宝持用布施';
const QUOTE_PAIRS = { '「': '」', '『': '』', '‘': '’' };
const QUOTE_CLOSERS = new Set(Object.values(QUOTE_PAIRS));

const errors = [];
const err = (msg) => errors.push(msg);

const CN_DIGITS = '一二三四五六七八九';
function cnNumeral(n) {
  if (n <= 10) return n === 10 ? '十' : CN_DIGITS[n - 1];
  if (n < 20) return '十' + CN_DIGITS[n - 11];
  const tens = CN_DIGITS[Math.floor(n / 10) - 1] + '十';
  return n % 10 === 0 ? tens : tens + CN_DIGITS[(n % 10) - 1];
}

const normalize = (s) => Array.from(s.replace(/[^\p{L}\p{N}]/gu, ''));

// Longest common subsequence length plus the unmatched chars on both sides.
function lcs(a, b) {
  const dp = Array.from({ length: a.length + 1 }, () => new Uint32Array(b.length + 1));
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const unmatchedA = [];
  const unmatchedB = [];
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) unmatchedA.push(a[i++]);
    else unmatchedB.push(b[j++]);
  }
  while (i < a.length) unmatchedA.push(a[i++]);
  while (j < b.length) unmatchedB.push(b[j++]);
  return { length: dp[0][0], unmatchedA, unmatchedB };
}

function quoteProblem(s) {
  const stack = [];
  for (const c of s) {
    if (QUOTE_PAIRS[c]) stack.push(QUOTE_PAIRS[c]);
    else if (QUOTE_CLOSERS.has(c)) {
      if (stack.pop() !== c) return `多出或错配的闭引号「${c}」`;
    }
  }
  if (stack.length) return `未闭合的引号，缺「${stack.join('')}」`;
  return null;
}

function checkBadText(where, text, chapterId) {
  for (const p of BAD_PATTERNS) {
    if (text.includes(p)) err(`${where} 含${p === '\uFFFD' ? '替换字符 �' : `误字「${p}」`}`);
  }
  for (const p of VARIANT_PATTERNS) {
    if (text.includes(p)) err(`${where} 含异文残留「${p}」`);
  }
  if (chapterId === 28 && text.includes(VARIANT_CH28)) {
    err(`${where} 含异文残留「${VARIANT_CH28}」（第28分）`);
  }
}

// --- Load docs chapters -------------------------------------------------
const docs = new Map(); // id -> { title, original, vernacular }
for (let id = 1; id <= 32; id++) {
  const file = path.join(root, 'docs', 'chapters', `${String(id).padStart(2, '0')}.md`);
  let md;
  try {
    md = fs.readFileSync(file, 'utf8');
  } catch {
    err(`docs/chapters/${String(id).padStart(2, '0')}.md 不存在或不可读`);
    continue;
  }
  const title = md.match(/^title:\s*(.+)$/m)?.[1].trim() ?? '';
  const sections = {};
  const parts = md.split(/^##\s+(.+)$/m);
  for (let k = 1; k < parts.length; k += 2) sections[parts[k].trim()] = parts[k + 1] ?? '';
  const original = sections['原文'];
  const vernacular = sections['解说'];
  if (original === undefined) err(`第${id}分 docs 缺「## 原文」段`);
  else if (!original.replace(/>/g, '').trim()) {
    err(`第${id}分 docs「## 原文」段为空`);
  } else if (!/^>/m.test(original)) err(`第${id}分 docs「## 原文」段无 blockquote（> 行）`);
  if (vernacular === undefined) err(`第${id}分 docs 缺「## 解说」段`);
  else if (!vernacular.trim()) err(`第${id}分 docs「## 解说」段为空`);
  const originalText = (original ?? '').replace(/^> ?/gm, '');
  if (originalText.trim()) checkBadText(`第${id}分 docs 原文段`, originalText, id);
  docs.set(id, { title, originalText, vernacularText: vernacular ?? '' });
}

// --- Load chat data -------------------------------------------------------
let chapters;
try {
  ({ chapters } = await import(pathToFileURL(path.join(root, 'src', 'data', 'chat.js')).href));
} catch (e) {
  console.error(`无法导入 src/data/chat.js：${e.message}`);
  process.exit(1);
}
if (!Array.isArray(chapters)) {
  console.error('src/data/chat.js 未导出 chapters 数组');
  process.exit(1);
}
if (chapters.length !== 32) err(`chat 章数应为 32，实际 ${chapters.length}`);

const rows = [];
let messageCount = 0;
chapters.forEach((chapter, idx) => {
  const expectId = idx + 1;
  if (chapter?.id !== expectId) {
    err(`chat 第 ${idx + 1} 章 id 应为 ${expectId}，实际 ${JSON.stringify(chapter?.id)}`);
  }
  const id = Number.isInteger(chapter?.id) ? chapter.id : expectId;
  const title = typeof chapter?.title === 'string' ? chapter.title : '';
  if (!title.includes(`第${id}分`) && !title.includes(`第${cnNumeral(id)}分`)) {
    err(`第${id}分 chat title「${title}」不含「第${id}分/第${cnNumeral(id)}分」`);
  }
  const doc = docs.get(id);
  if (doc?.title) {
    const suffix = (t) => t.split('分').slice(1).join('分').trim();
    if (suffix(title) && suffix(doc.title) && suffix(title) !== suffix(doc.title)) {
      err(`第${id}分 title 与 docs 不对应：chat「${title}」vs docs「${doc.title}」`);
    }
  }
  if (title) checkBadText(`第${id}分 chat title`, title, id);

  const messages = chapter?.messages;
  if (!Array.isArray(messages) || messages.length === 0) {
    err(`第${id}分 chat messages 为空或非数组`);
    return;
  }
  messageCount += messages.length;
  messages.forEach((m, mi) => {
    const where = `第${id}分 第${mi + 1}条`;
    if (!SPEAKERS.has(m?.speaker)) err(`${where} speaker 不合法：${JSON.stringify(m?.speaker)}`);
    for (const field of ['original', 'translation']) {
      const v = m?.[field];
      if (typeof v !== 'string' || !v.trim()) {
        err(`${where} ${field} 为空或非字符串`);
        continue;
      }
      checkBadText(`${where} ${field}`, v, id);
      if (field === 'translation' && v.length > TRANSLATION_MAX) {
        err(`${where} 解说 ${v.length} 字 > ${TRANSLATION_MAX} 字上限，请拆分气泡`);
      }
      const qp = quoteProblem(v);
      if (qp) err(`${where} ${field} 引号不平衡：${qp}（${v.slice(0, 30)}…）`);
    }
    if (m?.scene !== undefined) {
      err(`${where} 含已废弃的 scene 字段：过渡句应为旁白条目（原文+解说）`);
    }
    if (m?.verse !== undefined) {
      if (m.verse !== true) err(`${where} verse 存在但不是 true`);
      else if (!String(m?.original ?? '').includes('\n')) {
        err(`${where} verse 偈语原文未分行（缺换行）`);
      }
    }
    if (m?.note !== undefined) {
      if (typeof m.note !== 'string' || !m.note.trim()) {
        err(`${where} note 存在但为空或非字符串`);
      } else checkBadText(`${where} note`, m.note, id);
    }
  });

  if (doc?.originalText.trim()) {
    const docChars = normalize(doc.originalText);
    const chatChars = normalize(
      messages.map((m) => (typeof m?.original === 'string' ? m.original : '')).join(''),
    );
    const { length, unmatchedB } = lcs(chatChars, docChars);
    const coverage = docChars.length ? length / docChars.length : 0;
    const purity = chatChars.length ? length / chatChars.length : 0;
    let translationCoverage = null;
    let translationPurity = null;
    if (doc?.vernacularText.trim()) {
      const docT = normalize(doc.vernacularText);
      const chatT = normalize(messages.map((m) => (typeof m?.translation === 'string' ? m.translation : '')).join(''));
      const lt = lcs(chatT, docT);
      translationCoverage = docT.length ? lt.length / docT.length : 0;
      translationPurity = chatT.length ? lt.length / chatT.length : 0;
      if (translationPurity < 1) {
        err(
          `第${id}分 解说与 docs 不一致：chat 解说有 ${(chatT.length - lt.length)} 字不在 docs 解说中` +
          `（chat 独有：${lt.unmatchedA.join('').slice(0, 60)}）`,
        );
      }
      if (translationCoverage < TRANSLATION_COVERAGE_MIN) {
        err(`第${id}分 解说覆盖率 ${(translationCoverage * 100).toFixed(1)}% < ${TRANSLATION_COVERAGE_MIN * 100}%`);
      }
    }
    rows.push({ id, messages: messages.length, doc: docChars.length, chat: chatChars.length, coverage, purity, translationCoverage, translationPurity });
    if (coverage < COVERAGE_MIN) {
      const missing = unmatchedB.join('').slice(0, 60);
      err(
        `第${id}分 原文覆盖率 ${(coverage * 100).toFixed(1)}% < ${COVERAGE_MIN * 100}%` +
        `（docs ${docChars.length} 字，chat ${chatChars.length} 字；未覆盖的 docs 原文：${missing}${unmatchedB.length > 60 ? '…' : ''}）`,
      );
    }
  }
});

// --- Report -----------------------------------------------------------------
console.log('章  条数  docs字数  chat字数  原文覆盖  原文纯度  解说覆盖  解说纯度');
for (const r of rows) {
  console.log(
    `${String(r.id).padStart(2)}  ${String(r.messages).padStart(4)}  ${String(r.doc).padStart(8)}  ` +
    `${String(r.chat).padStart(8)}  ${(r.coverage * 100).toFixed(1).padStart(6)}%  ${(r.purity * 100).toFixed(1).padStart(6)}%  ` +
    `${r.translationCoverage == null ? '     -' : (r.translationCoverage * 100).toFixed(1).padStart(6) + '%'}  ` +
    `${r.translationPurity == null ? '     -' : (r.translationPurity * 100).toFixed(1).padStart(6) + '%'} `,
  );
}
if (errors.length) {
  console.log(`\n✗ 校验失败，共 ${errors.length} 项：`);
  errors.forEach((e, i) => console.log(`${i + 1}. ${e}`));
  process.exit(1);
}
const minCoverage = Math.min(...rows.map((r) => r.coverage));
console.log(
  `\n✓ 校验通过：32 章、${messageCount} 条消息，原文覆盖率最低 ${(minCoverage * 100).toFixed(1)}%（阈值 ${COVERAGE_MIN * 100}%），解说与 docs 逐字对应`,
);
