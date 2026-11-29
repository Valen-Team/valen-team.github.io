import React from 'react';
import clsx from 'clsx';
import {CodeBlockContextProvider, useCodeBlockContext, type CodeBlockMetadata} from '@docusaurus/theme-common/internal';
import Container from '@theme/CodeBlock/Container';
import Title from '@theme/CodeBlock/Title';
import Content from '@theme/CodeBlock/Content';
import Buttons from '@theme/CodeBlock/Buttons';
import type {Props} from '@theme/CodeBlock/Layout';

// A `console` block: lines starting with `$ ` (and their `\` continuations) are commands, the rest is output.
// The prompt is drawn by CSS, output is muted, and the copy button copies only the commands.
function splitConsole(metadata: CodeBlockMetadata) {
  const shown: string[] = [], commands: string[] = [], lineClassNames: Record<number, string[]> = {};
  let continued = false;
  metadata.code.split('\n').forEach((line, i) => {
    if (continued || line.startsWith('$ ')) {
      const text = continued ? line : line.slice(2);
      if (!continued) lineClassNames[i] = ['console-command'];
      shown.push(text);
      commands.push(text);
      continued = text.endsWith('\\');
    } else {
      lineClassNames[i] = ['console-output'];
      shown.push(line);
    }
  });
  return {content: {...metadata, code: shown.join('\n'), lineClassNames}, copy: {...metadata, code: commands.join('\n')}};
}

// The wrap and copy buttons sit in the title bar so they never cover code.
// A one-line block without a title has no bar; its copy button sits at the end of the line.
export default function CodeBlockLayout({className}: Props) {
  const {metadata, wordWrap} = useCodeBlockContext();
  const terminal = metadata.language === 'console' ? splitConsole(metadata) : undefined;
  const buttons = <Buttons className="code-block-buttons"/>;
  if (!metadata.title && !metadata.code.trim().includes('\n')) return <Container as="div" className={clsx(className, metadata.className, 'code-block--bare')}>
    <Content/>{buttons}
  </Container>;
  return <Container as="div" className={clsx(className, metadata.className)}>
    <div className="code-block-header">
      <span><Title>{metadata.title}</Title></span>
      {terminal ? <CodeBlockContextProvider metadata={terminal.copy} wordWrap={wordWrap}>{buttons}</CodeBlockContextProvider> : buttons}
    </div>
    {terminal ? <CodeBlockContextProvider metadata={terminal.content} wordWrap={wordWrap}><Content/></CodeBlockContextProvider> : <Content/>}
  </Container>;
}
