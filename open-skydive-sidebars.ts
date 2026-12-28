import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';
import {openSkydiveGroups, toSidebarItems} from './src/data/navigation';

const sidebars: SidebarsConfig = {openSkydive: toSidebarItems(openSkydiveGroups)};
export default sidebars;
