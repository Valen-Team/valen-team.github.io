import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';
import {cookbookGroups, toSidebarItems} from './src/data/navigation';

const sidebars: SidebarsConfig = {cookbook: toSidebarItems(cookbookGroups)};
export default sidebars;
