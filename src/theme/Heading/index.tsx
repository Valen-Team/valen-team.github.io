import React,{useContext} from 'react';
import Original from '@theme-original/Heading';
import type {Props} from '@theme/Heading';
import {LedeContext} from '../../components/modern/shared';

// A doc page's frontmatter description reads as a lede directly under its title.
export default function Heading(props:Props){const lede=useContext(LedeContext);return props.as==='h1'&&lede?<><Original {...props}/><p className="modern-lede">{lede}</p></>:<Original {...props}/>;}
