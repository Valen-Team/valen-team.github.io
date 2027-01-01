import Reliability from '../components/modern/Reliability';
import MDXComponents from '@theme-original/MDXComponents';
import ThemedImage from '@theme/ThemedImage';
import {Card, Cards, Steps, Symptoms} from '../components/modern/DocComponents';
import {LatestVersion, ValenSkydiveDownloads, RecentReleases} from '../components/modern/ReleaseWidgets';

// Available in every Markdown and MDX page without an import.
export default {...MDXComponents, Reliability, Card, Cards, Steps, Symptoms, ThemedImage, LatestVersion, ValenSkydiveDownloads, RecentReleases};
