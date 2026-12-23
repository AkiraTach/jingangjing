import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

export default function Home() {
  return (
    <Layout title="金刚经" description="《金刚般若波罗蜜经》三十二分逐章读解：先原文、再逐句白话解析">
      <header className="hero hero--primary">
        <div className="container">
          <h1 className="hero__title">金刚经</h1>
          <p className="hero__subtitle">三十二分逐章读解</p>
          <p>《金刚般若波罗蜜经》姚秦鸠摩罗什译 · 原文与白话解析</p>
          <Link className="button button--secondary button--lg" to="/docs/next/chapters/01">
            从第1分读起
          </Link>
        </div>
      </header>
      <main className="container margin-vert--lg">
        <p>《金刚经》全名《金刚般若波罗蜜经》，是般若部经典中最广为流传的一部。经中由须菩提发问——发无上菩提心的人，心应安住何处、如何降伏其心——佛陀层层展开，破除我相、人相、众生相、寿者相，指出「凡所有相，皆是虚妄」「应无所住而生其心」。全经按梁昭明太子所分三十二分，一章一页：先是完整原文，然后按每个标点逐片解析。原文用大正藏第八册 No.235 鸠摩罗什译本，繁体字改成了简体字。</p>
                <h2>全面掌握</h2>
        <ul>
          <li><Link to="/docs/next/guide/title-and-translations">经名释义与译本流传</Link></li>
          <li><Link to="/docs/next/guide/structure">科判结构：全经怎么组织</Link></li>
          <li><Link to="/docs/next/guide/concepts">核心概念总表</Link></li>
          <li><Link to="/docs/next/guide/commentaries">历代注疏家</Link></li>
        </ul>
        <h2>目录</h2>
        <ul>
          <li><Link to="/docs/next/chapters/01">第1分 法会因由分 · 佛陀的一顿饭</Link></li>
          <li><Link to="/docs/next/chapters/02">第2分 善现启请分 · 须菩提举手了</Link></li>
          <li><Link to="/docs/next/chapters/03">第3分 大乘正宗分 · 度尽众生，却没度谁</Link></li>
          <li><Link to="/docs/next/chapters/04">第4分 妙行无住分 · 做好事，别记账</Link></li>
          <li><Link to="/docs/next/chapters/05">第5分 如理实见分 · 三十二相也骗人</Link></li>
          <li><Link to="/docs/next/chapters/06">第6分 正信希有分 · 过了河，别扛着船走</Link></li>
          <li><Link to="/docs/next/chapters/07">第7分 无得无说分 · 这里没有标准答案</Link></li>
          <li><Link to="/docs/next/chapters/08">第8分 依法出生分 · 四句话赢过一座宝库</Link></li>
          <li><Link to="/docs/next/chapters/09">第9分 一相无相分 · 拿了果位别挂胸前</Link></li>
          <li><Link to="/docs/next/chapters/10">第10分 庄严净土分 · 装修净土，不用瓷砖</Link></li>
          <li><Link to="/docs/next/chapters/11">第11分 无为福胜分 · 不算账的福，最大</Link></li>
          <li><Link to="/docs/next/chapters/12">第12分 尊重正教分 · 经在哪儿，塔就在哪儿</Link></li>
          <li><Link to="/docs/next/chapters/13">第13分 如法受持分 · 这本经叫什么名字</Link></li>
          <li><Link to="/docs/next/chapters/14">第14分 离相寂灭分 · 须菩提听哭了</Link></li>
          <li><Link to="/docs/next/chapters/15">第15分 持经功德分 · 一天舍身三回也比不上</Link></li>
          <li><Link to="/docs/next/chapters/16">第16分 能净业障分 · 被人看扁，未必是坏事</Link></li>
          <li><Link to="/docs/next/chapters/17">第17分 究竟无我分 · 老问题，再问一遍</Link></li>
          <li><Link to="/docs/next/chapters/18">第18分 一体同观分 · 佛有五眼，心无处抓</Link></li>
          <li><Link to="/docs/next/chapters/19">第19分 法界通化分 · 福气多，因为不当真</Link></li>
          <li><Link to="/docs/next/chapters/20">第20分 离色离相分 · 完美相貌也不算数</Link></li>
          <li><Link to="/docs/next/chapters/21">第21分 非说所说分 · 谁说我说过法？</Link></li>
          <li><Link to="/docs/next/chapters/22">第22分 无法可得分 · 大彻大悟，两手空空</Link></li>
          <li><Link to="/docs/next/chapters/23">第23分 净心行善分 · 心放平，好事照做</Link></li>
          <li><Link to="/docs/next/chapters/24">第24分 福智无比分 · 金山堆成山，还是输了</Link></li>
          <li><Link to="/docs/next/chapters/25">第25分 化无所化分 · 别说“是我救了你”</Link></li>
          <li><Link to="/docs/next/chapters/26">第26分 法身非相分 · 看脸认佛，认错人了</Link></li>
          <li><Link to="/docs/next/chapters/27">第27分 无断无灭分 · 讲空，也别空过头</Link></li>
          <li><Link to="/docs/next/chapters/28">第28分 不受不贪分 · 功德到手，别往兜里揣</Link></li>
          <li><Link to="/docs/next/chapters/29">第29分 威仪寂静分 · 那位不来也不去的人</Link></li>
          <li><Link to="/docs/next/chapters/30">第30分 一合理相分 · 把世界磨成粉之后</Link></li>
          <li><Link to="/docs/next/chapters/31">第31分 知见不生分 · 连“我懂了”也放下</Link></li>
          <li><Link to="/docs/next/chapters/32">第32分 应化非真分 · 梦幻泡影，散会！</Link></li>
        </ul>
      </main>
    </Layout>
  );
}
