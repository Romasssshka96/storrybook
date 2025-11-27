declare module '*.module.css' {
  const classes: { readonly [key: string]: string }; // настройка TypeScript, для  CSS Modules
  export default classes;
}