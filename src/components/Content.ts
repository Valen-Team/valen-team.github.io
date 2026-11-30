import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

export function useChinese() { return useDocusaurusContext().i18n.currentLocale === 'zh-Hans'; }
