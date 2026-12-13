# Orders system scaffold

A TypeScript project structure for the modular monolith, with separate `server`, `web`, `mobile`, and `shared` packages.

## Build and checks

- Run `npm install` once at the repository root.
- `npm run build` compiles the four TypeScript packages in project-reference order.
- `npm run check` checks the module/client dependency boundaries, then performs a clean build.

The mobile package is pinned to React Native 0.81.5 and React 19.1.0. Its build compiles TypeScript only; it does not produce an Android APK/AAB or iOS archive, which require native platform toolchains and are outside this scaffold's build criterion.

The seven server module folders declare the architecture interfaces. They contain no application behavior or persistence implementation.
