import { defineConfig } from 'vitepress'

// Diamond Sutra site: 32 chapters, original text plus full explanation.
export default defineConfig({
  base: '/jingangjing/',
  lang: 'zh-CN',
  title: '金刚经',
  description: '《金刚般若波罗蜜经》三十二分逐章读解：先原文、再逐句白话解析',
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '第1分', link: '/chapters/01' },
    ],
    sidebar: [
      {
        text: '三十二分',
        items: [
        { text: '第1分 法会因由分', link: '/chapters/01' },
        { text: '第2分 善现启请分', link: '/chapters/02' },
        { text: '第3分 大乘正宗分', link: '/chapters/03' },
        { text: '第4分 妙行无住分', link: '/chapters/04' },
        { text: '第5分 如理实见分', link: '/chapters/05' },
        { text: '第6分 正信希有分', link: '/chapters/06' },
        { text: '第7分 无得无说分', link: '/chapters/07' },
        { text: '第8分 依法出生分', link: '/chapters/08' },
        { text: '第9分 一相无相分', link: '/chapters/09' },
        { text: '第10分 庄严净土分', link: '/chapters/10' },
        { text: '第11分 无为福胜分', link: '/chapters/11' },
        { text: '第12分 尊重正教分', link: '/chapters/12' },
        { text: '第13分 如法受持分', link: '/chapters/13' },
        { text: '第14分 离相寂灭分', link: '/chapters/14' },
        { text: '第15分 持经功德分', link: '/chapters/15' },
        { text: '第16分 能净业障分', link: '/chapters/16' },
        { text: '第17分 究竟无我分', link: '/chapters/17' },
        { text: '第18分 一体同观分', link: '/chapters/18' },
        { text: '第19分 法界通化分', link: '/chapters/19' },
        { text: '第20分 离色离相分', link: '/chapters/20' },
        { text: '第21分 非说所说分', link: '/chapters/21' },
        { text: '第22分 无法可得分', link: '/chapters/22' },
        { text: '第23分 净心行善分', link: '/chapters/23' },
        { text: '第24分 福智无比分', link: '/chapters/24' },
        { text: '第25分 化无所化分', link: '/chapters/25' },
        { text: '第26分 法身非相分', link: '/chapters/26' },
        { text: '第27分 无断无灭分', link: '/chapters/27' },
        { text: '第28分 不受不贪分', link: '/chapters/28' },
        { text: '第29分 威仪寂静分', link: '/chapters/29' },
        { text: '第30分 一合理相分', link: '/chapters/30' },
        { text: '第31分 知见不生分', link: '/chapters/31' },
        { text: '第32分 应化非真分', link: '/chapters/32' }
        ],
      },
    ],
    outline: { label: '本页目录' },
    docFooter: { prev: '上一分', next: '下一分' },
    search: { provider: 'local' },
  },
})
