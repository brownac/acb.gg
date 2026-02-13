import { h } from "preact";

import style from "./style.css";
import { home } from "../../copy";
import * as URLS from "../../const/urls";
import Socials from "../../components/socials";

const Home = () => (
  <div class={style.home}>
    <div class={style.content}>
      <img class={style.profileImage} src={URLS.PROFILE_IMG} alt="austin" />
      <h3>{home.greeting}</h3>
      <p>
        I'm a software engineer located in Philadelphia, currently building new products at <a href="https://klaviyo.com" target="_blank">Klaviyo</a>.
      </p>
      <p>
        You can{" "}
        <a target="_blank" href="/assets/AustinResume-Current.pdf" download="AustinResume-Current.pdf">
          {home.downloadResume}
        </a>{" "}
        or <a href={URLS.SOCIALS.email}>{home.contactMe}</a>
      </p>
    </div>
    <Socials />
  </div>
);

export default Home;
