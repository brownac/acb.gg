export const PROFILE_IMG = 'https://s3.us-east-2.amazonaws.com/acb.gg/images/IMG_0450.JPG';
export const RESUME = '/assets/AustinResume-Current.pdf';
export const GITHUB = 'https://github.com/brownac';
export const LIGHT_THEME = {
  development: '../public/light-theme.css',
  production: 'light-theme.css',
};
export const DARK_THEME = {
  development: '../public/dark-theme.css',
  production: 'dark-theme.css',
};

export const SOCIALS = {
  linkedin: 'https://www.linkedin.com/in/austin-brown-8a2b62b4/',
  instagram: 'https://www.instagram.com/nitsuanworb/',
  email: 'mailto:austincurtisbrown@gmail.com',
};

export type SocialName = keyof typeof SOCIALS;
