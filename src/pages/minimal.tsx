import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import {useChinese} from '../components/Content';
import LiveDecision from '../components/modern/LiveDecision';
import ProductStack from '../components/modern/ProductStack';
import CommunityProjects from '../components/CommunityProjects';

export default function MinimalHome() {
  const zh = useChinese();
  return <Layout
    title={zh ? '快速决策，持续进化。' : 'Fast Decisions. Continuous Evolution.'}
    description={zh ? 'Valen-Decision 多模态决策模型、Open Skydive 开源桌面 Agent 与 Roller 轨迹评测引擎。' : 'Valen-Decision multimodal decision models, Open Skydive desktop agent, and Roller trajectory engine.'}
  >
    <Head>
      <link rel="preconnect" href="https://fonts.googleapis.com"/>
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Inter:wght@400;600&family=Montserrat:wght@400;500;600&display=swap" rel="stylesheet"/>
    </Head>
    <main className="modern-landing ask-landing">
      <div className="modern-hero">
        <h1>{zh ? '问问 Valen' : 'Ask Valen'}</h1>
        <LiveDecision/>
      </div>
      <ProductStack/>
      <CommunityProjects/>
      <div className="modern-bottom-note"><span/>{zh ? '快速决策。持续进化。' : 'Fast decisions. Continuous evolution.'}<span/></div>
    </main>
  </Layout>;
}
