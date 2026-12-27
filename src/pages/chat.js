import React, {useEffect, useLayoutEffect, useRef, useState} from 'react';
import Layout from '@theme/Layout';
import {chapters} from '../data/chat';
import styles from './chat.module.css';

const MODES = [
  ['both', '双显'],
  ['original', '只原文'],
  ['translation', '只解说'],
];
// Avoid React's SSR warning; on the server this is just useEffect.
const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;
const MODE_KEY = 'jingangjing-chat-mode';
const CHAPTER_KEY = 'jingangjing-chat-chapter';

function storageGet(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}
function storageSet(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // private mode etc.: reading position just won't persist
  }
}

function hashChapterId() {
  const m = window.location.hash.match(/^#chapter-(\d+)$/);
  if (!m) return null;
  const id = Number(m[1]);
  return chapters.some((c) => c.id === id) ? id : null;
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Text blocks shared by bubbles and narrator cards. In translation-only
// mode a missing translation falls back to the original.
function MessageText({message, mode}) {
  const {original, translation, verse} = message;
  const showOriginal = mode !== 'translation' || !translation;
  const showTranslation = mode !== 'original' && Boolean(translation);
  const verseClass = verse ? ` ${styles.verse}` : '';
  return (
    <>
      {showOriginal && <p className={`${styles.original}${verseClass}`}>{original}</p>}
      {showOriginal && showTranslation && <hr className={styles.divider} />}
      {showTranslation && (
        <p className={`${styles.translation}${verseClass}`}>{translation}</p>
      )}
    </>
  );
}

function Bubble({message, mode, msgId, groupStart}) {
  const {speaker, note} = message;
  // Short narration (transition phrases like 佛告须菩提：) gets a compact
  // strip; same centered card and background, sized to its content.
  const compact =
    speaker === 'narrator' &&
    message.original.length + message.translation.length <= 26;
  return (
    <div
      data-msg-id={msgId}
      className={`${styles.msg} ${groupStart ? styles.msgStart : styles.msgCont}`}>
      {note && <p className={styles.note}>{note}</p>}
      {speaker === 'narrator' ? (
        <div className={`${styles.narrator} ${compact ? styles.narratorCompact : ''}`}>
          <MessageText message={message} mode={mode} />
        </div>
      ) : (
        <div
          className={`${styles.row} ${speaker === 'buddha' ? styles.left : styles.right} ${
            groupStart ? '' : styles.rowCont
          }`}>
          {groupStart ? (
            <div className={styles.avatar} aria-hidden="true">
              {speaker === 'buddha' ? '佛' : '须'}
            </div>
          ) : (
            <div className={styles.avatarSpacer} aria-hidden="true" />
          )}
          <div className={styles.bubbleWrap}>
            {groupStart && (
              <div className={styles.name}>{speaker === 'buddha' ? '佛陀' : '须菩提'}</div>
            )}
            <div
              className={`${styles.bubble} ${
                speaker === 'buddha' ? styles.buddha : styles.subhuti
              }`}>
              <MessageText message={message} mode={mode} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ChatPage() {
  const [mode, setMode] = useState('both');
  const [currentId, setCurrentId] = useState(chapters[0].id);
  const [tocOpen, setTocOpen] = useState(false);
  const [resumeId, setResumeId] = useState(null);
  const mainRef = useRef(null);
  const sectionRefs = useRef({});
  const headingRefs = useRef({});
  const tocButtonRef = useRef(null);
  const drawerRef = useRef(null);
  const toolbarWrapRef = useRef(null);
  const interactedRef = useRef(false);
  const pendingAnchorRef = useRef(null);
  const pendingHashRef = useRef(null);

  const currentIndex = Math.max(
    0,
    chapters.findIndex((c) => c.id === currentId),
  );
  const current = chapters[currentIndex];

  const scrollToChapter = (id, behavior) => {
    const el = sectionRefs.current[id];
    if (!el) return;
    el.scrollIntoView({behavior, block: 'start'});
    setCurrentId(id);
  };

  const jump = (id, {focus = true} = {}) => {
    const el = sectionRefs.current[id];
    if (!el) return;
    interactedRef.current = true;
    const far = Math.abs(el.getBoundingClientRect().top) > window.innerHeight * 3;
    const behavior = far || prefersReducedMotion() ? 'instant' : 'smooth';
    window.history.pushState(null, '', `#chapter-${id}`);
    scrollToChapter(id, behavior);
    setTocOpen(false);
    setResumeId(null);
    if (focus) headingRefs.current[id]?.focus({preventScroll: true});
  };

  // Record the first message still visible below the sticky bars, so a
  // mode switch can put it back at the same viewport offset.
  const captureAnchor = () => {
    const root = mainRef.current;
    if (!root) return;
    const threshold = window.innerHeight * 0.25;
    for (const el of root.querySelectorAll('[data-msg-id]')) {
      const rect = el.getBoundingClientRect();
      if (rect.bottom > threshold) {
        pendingAnchorRef.current = {id: el.dataset.msgId, top: rect.top};
        return;
      }
    }
    pendingAnchorRef.current = null;
  };

  const switchMode = (next) => {
    if (next === mode) return;
    captureAnchor();
    storageSet(MODE_KEY, next);
    setMode(next);
  };

  useIsoLayoutEffect(() => {
    if (pendingHashRef.current != null) {
      const id = pendingHashRef.current;
      pendingHashRef.current = null;
      pendingAnchorRef.current = null;
      scrollToChapter(id, 'instant');
      return;
    }
    const anchor = pendingAnchorRef.current;
    if (!anchor || !mainRef.current) return;
    pendingAnchorRef.current = null;
    const el = mainRef.current.querySelector(`[data-msg-id="${anchor.id}"]`);
    if (el) window.scrollBy(0, el.getBoundingClientRect().top - anchor.top);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  // Publish the sticky toolbar's real height so chapter scroll-margin
  // clears navbar + toolbar at any width / font size (two-row on small
  // screens, taller when the reader zooms text).
  useEffect(() => {
    const el = toolbarWrapRef.current;
    if (!el) return undefined;
    const set = () =>
      document.documentElement.style.setProperty(
        '--chat-toolbar-h',
        `${el.offsetHeight}px`,
      );
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => {
      ro.disconnect();
      document.documentElement.style.removeProperty('--chat-toolbar-h');
    };
  }, []);

  // Restore saved mode / resume position, honour a #chapter-N deep link.
  useEffect(() => {
    const hashId = hashChapterId();
    const savedMode = storageGet(MODE_KEY);
    if (hashId != null) {
      pendingHashRef.current = hashId;
      interactedRef.current = true;
      storageSet(CHAPTER_KEY, String(hashId));
    } else {
      const saved = Number(storageGet(CHAPTER_KEY));
      if (chapters.some((c) => c.id === saved)) setResumeId(saved);
    }
    if (savedMode && MODES.some(([v]) => v === savedMode) && savedMode !== 'both') {
      if (hashId == null) captureAnchor();
      setMode(savedMode); // layout effect then applies hash / anchor
    } else if (hashId != null) {
      pendingHashRef.current = null;
      scrollToChapter(hashId, 'instant');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Back/forward: undo or redo a jump.
  useEffect(() => {
    const onPop = () => {
      const id = hashChapterId();
      interactedRef.current = true;
      if (id != null) scrollToChapter(id, 'instant');
      else {
        window.scrollTo(0, 0);
        setCurrentId(chapters[0].id);
      }
    };
    window.addEventListener('popstate', onPop);
    window.addEventListener('hashchange', onPop);
    return () => {
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('hashchange', onPop);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Track which chapter is in view for the toolbar / TOC highlight.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setCurrentId(Number(e.target.dataset.chapterId));
        });
      },
      {rootMargin: '-40% 0px -55% 0px'},
    );
    Object.values(sectionRefs.current).forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Persist the reading position, but only once the reader has actually
  // moved (otherwise landing on chapter 1 would erase the resume point).
  useEffect(() => {
    const mark = () => {
      interactedRef.current = true;
    };
    window.addEventListener('wheel', mark, {passive: true});
    window.addEventListener('touchmove', mark, {passive: true});
    window.addEventListener('keydown', mark);
    return () => {
      window.removeEventListener('wheel', mark);
      window.removeEventListener('touchmove', mark);
      window.removeEventListener('keydown', mark);
    };
  }, []);

  useEffect(() => {
    if (interactedRef.current) storageSet(CHAPTER_KEY, String(currentId));
  }, [currentId]);

  const closeToc = ({refocus = true} = {}) => {
    setTocOpen(false);
    if (refocus) tocButtonRef.current?.focus();
  };

  // Drawer focus management: opening moves focus to the current chapter
  // chip, Tab cycles within button + chips, Esc closes and refocuses.
  useEffect(() => {
    if (!tocOpen) return undefined;
    const drawer = drawerRef.current;
    const chips = drawer ? [...drawer.querySelectorAll('button')] : [];
    (chips.find((c) => c.getAttribute('aria-current') === 'true') ?? chips[0])?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setTocOpen(false);
        tocButtonRef.current?.focus();
        return;
      }
      if (e.key !== 'Tab') return;
      // DOM order: 目录 button, mode buttons, then drawer chips.
      const focusables = toolbarWrapRef.current
        ? [...toolbarWrapRef.current.querySelectorAll('button:not([aria-hidden="true"])')]
        : [];
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [tocOpen]);

  const resumeChapter = chapters.find((c) => c.id === resumeId);

  return (
    <Layout title="金刚经对话版" description="佛陀与须菩提的对话，原文加解说">
      <div className={styles.toolbarWrap} ref={toolbarWrapRef}>
        <div className={styles.toolbar}>
          <button
            ref={tocButtonRef}
            type="button"
            className={styles.tocButton}
            aria-expanded={tocOpen}
            aria-controls="chat-toc"
            onClick={() => setTocOpen(!tocOpen)}>
            目录 {tocOpen ? '▴' : '▾'}
          </button>
          <span className={styles.current}>{current.title}</span>
          <span
            className={styles.progress}
            aria-label={`第 ${currentIndex + 1} 分，共 ${chapters.length} 分`}>
            {currentIndex + 1}/{chapters.length}分
          </span>
          <span className={styles.modes} role="group" aria-label="显示模式">
            {MODES.map(([value, label]) => (
              <button
                key={value}
                type="button"
                className={mode === value ? styles.modeActive : styles.mode}
                aria-pressed={mode === value}
                onClick={() => switchMode(value)}>
                {label}
              </button>
            ))}
          </span>
        </div>
        {tocOpen && (
          <>
            <button
              type="button"
              className={styles.backdrop}
              tabIndex={-1}
              aria-hidden="true"
              onClick={() => closeToc()}
            />
            <nav id="chat-toc" ref={drawerRef} className={styles.drawer} aria-label="三十二分目录">
              <div className={styles.tocGrid}>
                {chapters.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className={c.id === currentId ? styles.chipActive : styles.chip}
                    aria-current={c.id === currentId ? 'true' : undefined}
                    onClick={() => jump(c.id)}>
                    {c.title}
                  </button>
                ))}
              </div>
            </nav>
          </>
        )}
      </div>
      <main className={styles.main} ref={mainRef}>
        <header className={styles.intro}>
          <h1 className={styles.h1}>金刚经对话版</h1>
          <p className={styles.introLead}>
            佛陀与须菩提一问一答，按聊天的方式读完整部经。
          </p>
          <details className={styles.introDetails}>
            <summary>关于文本与解说</summary>
            <ul>
              <li>原文依《大正藏》第八册 No.235 鸠摩罗什译本，由繁体转简体。</li>
              <li>流通本有三处多「是名……」一句，本站从大正藏，不取流通本的增句。</li>
              <li>三十二分分目为后世科判，非经文原有。</li>
              <li>解说是白话讲解，含增译，并非逐句直译。</li>
              <li>
                双显适合对照着读；只原文适合诵读或已熟悉经文的人；只解说适合初读先通大意。
              </li>
            </ul>
          </details>
        </header>
        {resumeChapter && (
          <div className={styles.resume}>
            <button
              type="button"
              className={styles.resumeButton}
              onClick={() => jump(resumeChapter.id)}>
              继续读{resumeChapter.title}
            </button>
            <button
              type="button"
              className={styles.resumeClose}
              aria-label="关闭续读提示"
              onClick={() => setResumeId(null)}>
              ✕
            </button>
          </div>
        )}
        {chapters.map((chapter) => (
          <section
            key={chapter.id}
            id={`chapter-${chapter.id}`}
            data-chapter-id={chapter.id}
            ref={(el) => (sectionRefs.current[chapter.id] = el)}
            className={styles.section}>
            <h2
              ref={(el) => (headingRefs.current[chapter.id] = el)}
              tabIndex={-1}
              className={styles.chapterTitle}>
              {chapter.title}
            </h2>
            {chapter.messages.map((m, i) => (
              <Bubble
                key={i}
                message={m}
                mode={mode}
                msgId={`${chapter.id}-${i}`}
                groupStart={i === 0 || chapter.messages[i - 1].speaker !== m.speaker}
              />
            ))}
          </section>
        ))}
        <p className={styles.footer}>三十二分 · 完</p>
      </main>
    </Layout>
  );
}
