// Starlight's own settings, as its components read them. The module exists at
// build time, but Starlight publishes no types for it.
declare module 'virtual:starlight/user-config' {
  const config: import('@astrojs/starlight/types').StarlightConfig;
  export default config;
}
