#!/usr/bin/env python3
# Static site generator: index + one page per chapter. No dependencies.
import html
import os
from data import CHAPTERS

OUT = os.path.dirname(os.path.abspath(__file__))
VIDEO = "https://www.youtube.com/watch?v=Oi3YehPXJGM"

CSS = """
:root{--bg:#faf7f0;--ink:#2b2620;--muted:#7a6f5f;--accent:#9a5b13;--card:#fff;--line:#e5dcc9}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font-family:"Noto Serif SC","Songti SC",serif;line-height:1.9}
.wrap{max-width:760px;margin:0 auto;padding:24px 20px 64px}
header.top{border-bottom:1px solid var(--line);padding:14px 20px}
header.top a{color:var(--ink);text-decoration:none;font-weight:700}
h1{font-size:2rem;line-height:1.4;margin:.6em 0 .3em}
h2{font-size:1.25rem;margin:1.6em 0 .5em;color:var(--accent)}
.meta{color:var(--muted);font-size:.92rem}
.original{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:20px 24px}
.original p{margin:.7em 0;text-indent:2em}
ul.points{padding-left:1.2em}
ul.points li{margin:.5em 0}
nav.toc{columns:2;column-gap:32px;margin:24px 0}
nav.toc a{display:block;padding:6px 0;color:var(--ink);text-decoration:none;border-bottom:1px dotted var(--line);break-inside:avoid}
nav.toc a:hover{color:var(--accent)}
.pager{display:flex;justify-content:space-between;gap:16px;margin-top:48px;border-top:1px solid var(--line);padding-top:20px}
.pager a{color:var(--accent);text-decoration:none}
a{color:var(--accent)}
footer{color:var(--muted);font-size:.88rem;border-top:1px solid var(--line);margin-top:48px;padding-top:16px}
@media(max-width:600px){nav.toc{columns:1}h1{font-size:1.6rem}}
"""


def page(title, body):
    return f"""<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(title)}</title>
<style>{CSS}</style>
</head>
<body>
<header class="top"><a href="index.html">金刚经 · 三十二分</a></header>
<div class="wrap">
{body}
<footer>原文：姚秦鸠摩罗什译《金刚般若波罗蜜经》（大正藏 No.235，公版），三十二分目相传为梁昭明太子所加。讲解要点提炼自<a href="{VIDEO}">《素說金剛經》视频讲解</a>的自动转录稿，经校对同音错字；解析为本站原创白话。转录为机器生成，可能仍有错字，请以视频与经文为准。</footer>
</div>
</body>
</html>
"""


def seconds(ts):
    h, m, s = (int(x) for x in ts.split(":"))
    return h * 3600 + m * 60 + s


def main():
    toc = "\n".join(
        f'<a href="chapter-{c["n"]:02d}.html">第{c["n"]}分 · {c["title"]}</a>'
        for c in CHAPTERS
    )
    index_body = f"""
<h1>金刚般若波罗蜜经</h1>
<p class="meta">姚秦天竺三藏鸠摩罗什译 · 三十二分逐章读解</p>
<p>《金刚经》约五千字，是般若部流通最广的经典。全经由须菩提的两个问题展开：发无上觉悟之心的人，心应安住何处？又如何降伏其心？佛的回答贯穿三十二分——应无所住而生其心，凡所有相皆是虚妄，一切有为法如梦幻泡影。</p>
<p>本站每章包含三部分：经文原文、白话解析，以及提炼自《素說金剛經》六小时视频讲解的要点（附该章在视频中的大致时间戳，可点开对照听）。</p>
<h2>目录</h2>
<nav class="toc">{toc}</nav>
"""
    with open(os.path.join(OUT, "index.html"), "w", encoding="utf-8") as f:
        f.write(page("金刚经 · 三十二分逐章读解", index_body))

    for i, c in enumerate(CHAPTERS):
        paras = "\n".join(f"<p>{html.escape(p)}</p>" for p in c["text"])
        points = "\n".join(f"<li>{html.escape(p)}</li>" for p in c["points"])
        prev_link = (
            f'<a href="chapter-{CHAPTERS[i-1]["n"]:02d}.html">← 第{CHAPTERS[i-1]["n"]}分 {CHAPTERS[i-1]["title"]}</a>'
            if i > 0 else "<span></span>"
        )
        next_link = (
            f'<a href="chapter-{CHAPTERS[i+1]["n"]:02d}.html">第{CHAPTERS[i+1]["n"]}分 {CHAPTERS[i+1]["title"]} →</a>'
            if i < len(CHAPTERS) - 1 else "<span></span>"
        )
        body = f"""
<p class="meta"><a href="index.html">目录</a> · 第{c["n"]}分 / 共三十二分</p>
<h1>{c["title"]} · 第{c["n"]}分</h1>
<h2>原文</h2>
<div class="original">{paras}</div>
<h2>白话解析</h2>
<p>{html.escape(c["plain"])}</p>
<h2>讲解要点</h2>
<p class="meta">出自《素說金剛經》视频讲解，本章约始于 <a href="{VIDEO}&amp;t={seconds(c["ts"])}s">{c["ts"]}</a>。</p>
<ul class="points">{points}</ul>
<nav class="pager">{prev_link}{next_link}</nav>
"""
        name = f'chapter-{c["n"]:02d}.html'
        with open(os.path.join(OUT, name), "w", encoding="utf-8") as f:
            f.write(page(f'第{c["n"]}分 {c["title"]} · 金刚经', body))
    print(f"built index + {len(CHAPTERS)} chapters")


if __name__ == "__main__":
    main()
