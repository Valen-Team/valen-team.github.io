import React from 'react';
import OriginalCodeBlock from '@theme-original/CodeBlock';
import type {Props} from '@theme/CodeBlock';
import {useChinese} from '../../components/Content';

const languageLabels: Record<string, string> = {
  python: 'Python', py: 'Python', json: 'JSON', jsonc: 'JSONC',
  javascript: 'JavaScript', js: 'JavaScript', typescript: 'TypeScript', ts: 'TypeScript',
  jsx: 'JSX', tsx: 'TSX', yaml: 'YAML', yml: 'YAML',
  html: 'HTML', css: 'CSS', sql: 'SQL', dockerfile: 'Dockerfile',
  text: 'Text', plaintext: 'Text', http: 'HTTP', toml: 'TOML',
};

const terminal = new Set(['bash', 'sh', 'shell', 'shellscript', 'console']);

export default function CodeBlock(props: Props) {
  const zh = useChinese();
  const language = (props.language || props.className?.match(/(?:^|\s)language-([\w-]+)/)?.[1])?.toLowerCase();
  const hasMetadataTitle = /(?:^|\s)title\s*=/.test(props.metastring || '');
  // A one-line block of plain text gets no title bar.
  const plainLine = (!language || language === 'text' || language === 'plaintext') && typeof props.children === 'string' && !props.children.trim().includes('\n');
  const label = language && !plainLine && (terminal.has(language) ? (zh ? '终端' : 'Terminal') : languageLabels[language] || language);
  return <OriginalCodeBlock {...props} title={props.title ?? (hasMetadataTitle ? undefined : label || undefined)}/>;
}
