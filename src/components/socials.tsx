import { h } from 'preact';
import type { ComponentType } from 'preact';
import { Affix, Avatar, Popover } from 'antd';
import { EllipsisOutlined } from '@ant-design/icons';

import * as URLS from '../const/urls';
import * as ICONS from '../const/icons';

import style from './style.css';

// The ant design icon types need React's prop types, so use the icon as a
// plain Preact component here.
const Ellipsis = EllipsisOutlined as unknown as ComponentType;

const socialNames = Object.keys(URLS.SOCIALS) as URLS.SocialName[];

const content = (
  <div class={style.link}>
    {socialNames.map((link) => (
      <p>
        <a href={URLS.SOCIALS[link]} target="_blank" rel="noreferrer">
          {ICONS.socialIcons[link]} {link}
        </a>
      </p>
    ))}
  </div>
);

const Socials = () => (
  <div class={style.socials}>
    <Popover
      content={content}
      title="Other ways to get in touch"
      placement="topLeft"
    >
      <Affix offsetBottom={10}>
        <Avatar size={64} icon={h(Ellipsis, {})} />
      </Affix>
    </Popover>
  </div>
);

export default Socials;
