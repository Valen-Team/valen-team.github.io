import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';
import {docGroups, toSidebarItems} from './src/data/navigation';

const sidebars: SidebarsConfig = {main: toSidebarItems(docGroups)};
export default sidebars;
