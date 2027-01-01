import React, {useContext} from 'react';
import Original from '@theme-original/Heading';
import type {Props} from '@theme/Heading';
import {DocHeaderContext} from '../../components/modern/shared';

import {useLocation} from '@docusaurus/router';
import {useColorMode} from '@docusaurus/theme-common';
import {productFor} from '../../data/navigation';

export default function Heading(props: Props) {
  const {description, image: cover} = useContext(DocHeaderContext);
  const {pathname} = useLocation();
  const {colorMode} = useColorMode();
  if (props.as !== 'h1' || !description) return <Original {...props}/>;
  const cookbook = pathname.includes('/valen/cookbook/');
  const image = `/img/${productFor(pathname)}${colorMode === 'dark' ? '-night' : ''}.webp`;
  return <>
    <div className="chapter">
      <Original {...props}/>
      {cookbook && cover && <img className="recipe-art" src={cover} width={960} height={640} alt=""/>}
      {!cookbook && !pathname.includes('/jevalkit/') && <img src={image} alt=""/>}
    </div>
    <p className="modern-lede">{description}</p>
  </>;
}
