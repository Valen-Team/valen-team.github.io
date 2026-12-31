import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';
import {valenSkydiveGroups, toSidebarItems} from './src/data/navigation';

const sidebars: SidebarsConfig = {valenSkydive: toSidebarItems(valenSkydiveGroups)};
export default sidebars;
