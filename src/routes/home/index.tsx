import { h } from 'preact';
import type { RoutableProps } from 'preact-router';

import style from './style.css';
import * as URLS from '../../const/urls';
import Socials from '../../components/socials';

const Home = (_props: RoutableProps) => (
  <div class={style.home}>
    <div class={style.content}>
      <img class={style.profileImage} src={URLS.PROFILE_IMG} alt="austin" />
      <h3>Hi there! I'm Austin.</h3>
      <p>
        I'm a software engineer located in Philadelphia, currently building new products at <a href="https://klaviyo.com" target="_blank" rel="noreferrer">Klaviyo</a>.
      </p>
      <p>
        You can{" "}
        <a target="_blank" href={URLS.RESUME} download="AustinResume-Current.pdf">
          download my resume
        </a>{" "}
        or <a href={URLS.SOCIALS.email}>contact me via email.</a>
      </p>
      <p>I also <a href="https://blog.acb.gg" target="_blank">write</a> things sometimes.</p>
    </div>
    <Socials />
  </div>
);

export default Home;
