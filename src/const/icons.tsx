import { h } from 'preact';
import type { ComponentType, VNode } from 'preact';

import {
  InstagramOutlined,
  FacebookOutlined,
  LinkedinOutlined,
  MailOutlined,
} from '@ant-design/icons';

// The ant design icon types need React's prop types, so use the components as
// plain Preact components here.
const facebook = FacebookOutlined as unknown as ComponentType;
const instagram = InstagramOutlined as unknown as ComponentType;
const linkedin = LinkedinOutlined as unknown as ComponentType;
const email = MailOutlined as unknown as ComponentType;

export const socialIcons: Record<string, VNode> = {
  facebook: h(facebook, {}),
  instagram: h(instagram, {}),
  linkedin: h(linkedin, {}),
  email: h(email, {}),
};
