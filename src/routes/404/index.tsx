import { h } from 'preact';
import type { RoutableProps } from 'preact-router';

import style from './style.css';

const NotFound = (_props: RoutableProps) => (
  <div class={style.notFound}>
    <div class={style.content}>
      <h1 class={style.code}>404</h1>
      <h3>Page not found</h3>
      <p>The page you are looking for does not exist.</p>
      <p>
        <a href="/">go back home</a>
      </p>
    </div>
  </div>
);

export default NotFound;
