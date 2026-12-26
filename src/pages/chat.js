import React, {useEffect, useRef, useState} from 'react';
import Layout from '@theme/Layout';
import {chapters} from '../data/chat';
import styles from './chat.module.css';

const MODES = [
  ['both', '双显'],
  ['original', '只原文'],
  ['translation', '只白话'],
];

function Bubble({message, mode}) {
  const {speaker, original, translation} = message;
  if (speaker === 'narrator') {
    return (
      <div className={styles.narrator}>
        {mode !== 'translation' && <p className={styles.original}>{original}</p>}
        {mode !== 'original' && <p className={styles.translation}>{translation}</p>}
      </div>
    );
  }
  const isBuddha = speaker === 'buddha';
  return (
    <div className={`${styles.row} ${isBuddha ? styles.left : styles.right}`}>
      <div className={styles.avatar}>{isBuddha ? '佛' : '须'}</div>
      <div className={styles.bubbleWrap}>
        <div className={styles.name}>{isBuddha ? '佛陀' : '须菩提'}</div>
        <div className={`${styles.bubble} ${isBuddha ? styles.buddha : styles.subhuti}`}>
          {mode !== 'translation' && <p className={styles.original}>{original}</p>}
          {mode === 'both' && <hr className={styles.divider} />}
          {mode !== 'original' && <p className={styles.translation}>{translation}</p>}
        </div>
      </div>
    </div>
  );
}

export default function ChatPage() {
  const [mode, setMode] = useState('both');
  const [current, setCurrent] = useState(chapters[0].title);
  const sectionRefs = useRef({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setCurrent(e.target.dataset.title);
        });
      },
      {rootMargin: '-40% 0px -55% 0px'},
    );
    Object.values(sectionRefs.current).forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const jump = (id) => {
    sectionRefs.current[id]?.scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  return (
    <Layout title="金刚经对话版" description="佛陀与须菩提的对话，原文加白话">
      <div className={styles.toolbar}>
        <span className={styles.current}>{current}</span>
        <span className={styles.modes}>
          {MODES.map(([value, label]) => (
            <button
              key={value}
              className={mode === value ? styles.modeActive : styles.mode}
              onClick={() => setMode(value)}>
              {label}
            </button>
          ))}
        </span>
      </div>
      <main className={styles.main}>
        <div className={styles.chips}>
          {chapters.map((c) => (
            <button key={c.id} className={styles.chip} onClick={() => jump(c.id)}>
              第{c.id}分
            </button>
          ))}
        </div>
        {chapters.map((chapter) => (
          <section
            key={chapter.id}
            data-title={chapter.title}
            ref={(el) => (sectionRefs.current[chapter.id] = el)}
            className={styles.section}>
            <div className={styles.chapterTag}>{chapter.title}</div>
            {chapter.messages.map((m, i) => (
              <Bubble key={i} message={m} mode={mode} />
            ))}
          </section>
        ))}
        <p className={styles.footer}>前五分 · 后续二十七分续做中</p>
      </main>
    </Layout>
  );
}
