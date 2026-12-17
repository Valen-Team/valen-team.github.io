import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';
const sidebars: SidebarsConfig = {
  openSkydive: [
    'index',
    {
      type: 'category',
      label: 'Getting started',
      collapsed: false,
      items: ['start/quickstart', 'start/models-and-privacy', 'start/mcp', 'start/packaging'],
    },
    {
      type: 'category',
      label: 'Benchmarks and verification',
      items: ['reference/performance', 'reference/benchmark', 'reference/testing', 'reference/observations'],
    },
  ],
};
export default sidebars;
