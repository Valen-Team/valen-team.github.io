import React from 'react';
import clsx from 'clsx';
import {useCodeBlockContext} from '@docusaurus/theme-common/internal';
import Container from '@theme/CodeBlock/Container';
import Title from '@theme/CodeBlock/Title';
import Content from '@theme/CodeBlock/Content';
import Buttons from '@theme/CodeBlock/Buttons';
import type {Props} from '@theme/CodeBlock/Layout';

// The wrap and copy buttons sit in the title bar so they never cover code.
export default function CodeBlockLayout({className}: Props) {
  const {metadata} = useCodeBlockContext();
  return <Container as="div" className={clsx(className, metadata.className)}>
    <div className="code-block-header">
      <span><Title>{metadata.title}</Title></span>
      <Buttons className="code-block-buttons"/>
    </div>
    <Content/>
  </Container>;
}
