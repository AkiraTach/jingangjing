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
          <Link className="button button--secondary button--lg" to="/docs/chapters/01">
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
          <li><Link to="/docs/chapters/01">第1分 法会因由分</Link></li>
          <li><Link to="/docs/chapters/02">第2分 善现启请分</Link></li>
          <li><Link to="/docs/chapters/03">第3分 大乘正宗分</Link></li>
          <li><Link to="/docs/chapters/04">第4分 妙行无住分</Link></li>
          <li><Link to="/docs/chapters/05">第5分 如理实见分</Link></li>
          <li><Link to="/docs/chapters/06">第6分 正信希有分</Link></li>
          <li><Link to="/docs/chapters/07">第7分 无得无说分</Link></li>
          <li><Link to="/docs/chapters/08">第8分 依法出生分</Link></li>
          <li><Link to="/docs/chapters/09">第9分 一相无相分</Link></li>
          <li><Link to="/docs/chapters/10">第10分 庄严净土分</Link></li>
          <li><Link to="/docs/chapters/11">第11分 无为福胜分</Link></li>
          <li><Link to="/docs/chapters/12">第12分 尊重正教分</Link></li>
          <li><Link to="/docs/chapters/13">第13分 如法受持分</Link></li>
          <li><Link to="/docs/chapters/14">第14分 离相寂灭分</Link></li>
          <li><Link to="/docs/chapters/15">第15分 持经功德分</Link></li>
          <li><Link to="/docs/chapters/16">第16分 能净业障分</Link></li>
          <li><Link to="/docs/chapters/17">第17分 究竟无我分</Link></li>
          <li><Link to="/docs/chapters/18">第18分 一体同观分</Link></li>
          <li><Link to="/docs/chapters/19">第19分 法界通化分</Link></li>
          <li><Link to="/docs/chapters/20">第20分 离色离相分</Link></li>
          <li><Link to="/docs/chapters/21">第21分 非说所说分</Link></li>
          <li><Link to="/docs/chapters/22">第22分 无法可得分</Link></li>
          <li><Link to="/docs/chapters/23">第23分 净心行善分</Link></li>
          <li><Link to="/docs/chapters/24">第24分 福智无比分</Link></li>
          <li><Link to="/docs/chapters/25">第25分 化无所化分</Link></li>
          <li><Link to="/docs/chapters/26">第26分 法身非相分</Link></li>
          <li><Link to="/docs/chapters/27">第27分 无断无灭分</Link></li>
          <li><Link to="/docs/chapters/28">第28分 不受不贪分</Link></li>
          <li><Link to="/docs/chapters/29">第29分 威仪寂静分</Link></li>
          <li><Link to="/docs/chapters/30">第30分 一合理相分</Link></li>
          <li><Link to="/docs/chapters/31">第31分 知见不生分</Link></li>
          <li><Link to="/docs/chapters/32">第32分 应化非真分</Link></li>
        </ul>
      </main>
    </Layout>
  );
}
