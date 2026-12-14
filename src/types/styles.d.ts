// CSS and Less files are handled by webpack, so tell TypeScript what they export.
declare module '*.css' {
  const classes: { [key: string]: string };
  export default classes;
}

declare module '*.less' {
  const classes: { [key: string]: string };
  export default classes;
}
