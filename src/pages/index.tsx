import React from 'react';
import {Redirect, useLocation} from '@docusaurus/router';
import {useChinese} from '../components/Content';

// Local development uses the router. The static site also redirects before hydration.
export default function Index() {
  const {search, hash} = useLocation();
  return <Redirect to={(useChinese() ? '/zh-Hans/valen/' : '/valen/') + search + hash}/>;
}
