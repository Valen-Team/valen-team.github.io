import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';
import {rollerGroups, toSidebarItems} from './src/data/navigation';

const sidebars: SidebarsConfig = {roller: toSidebarItems(rollerGroups)};
export default sidebars;
