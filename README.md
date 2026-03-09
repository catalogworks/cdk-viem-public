## CDK: The Catalog Development Kit

```
         __  __
        /\ \/\ \
  ___   \_\ \ \ \/'\
 /'___\ /'_` \ \ , <
/\ \__//\ \L\ \ \ \\`\
\ \____\ \___,_\ \_\ \_\
 \/____/\/__,_ /\/_/\/_/

VIEM EDITION
```

---

## Info


The Catalog Development Kit (Viem Edition) (**CDK**) is a small set of tools to easily and safely interact with Catalog contracts and related Zora market contracts.
The CDK is written in TS and can be used in any JS environment.

The original CDK (Ethers) is no longer supported or maintained. Please use this version going forward.


## Overview

`@catalogworks/cdk-viem` contains contract wrapper classes for usage with `viem`, utility functions, types, metadata schemas, and contract ABI's for contracts relevant to the Catalog ecosystem (legacy + radio + C2)

Importable typescript ABI's for contracts used in this package are available in the [abi](./src/abi/) directory.

Catalog music related JSON metadata schemas are importable from the [schemas](./src/schemas/) directory, including typescript declaration files. Utilities for generating + validating metadata are exported from [metadata](./src/metadata.ts)

For C2/Catalog Release, there is a set of utility functions for signature based functions, used with our engine/tx relay service, exported from [crutils](./src/crutils.ts)

This repository uses `vitest` for unit tests, and `pnpm` for package management.

---

### Install

```bash
yarn add @catalogworks/cdk-viem
```

```bash
npm install --save @catalogworks/cdk-viem
```

```bash
pnpm add @catalogworks/cdk-viem
```

---

### Development

Important!: This project uses `pnpm` for package management. Development with `yarn` is not supported.

```bash
git clone https://github.com/catalogworks/cdk-viem.git
```

```bash
cd cdk
```

```bash
pnpm install
```

To build: (for publishing/local testing and use)

```bash
pnpm build
```

Build output is located in the generated `./dist` directory.

---

### License

View: [LICENSE](./LICENSE)

Zora related code is licensed under [MIT](https://github.com/ourzora/zdk/blob/v1-archive/LICENSE)

---

### Contributing

This package is designed specifically for usage at Catalog, and development for this package is handled internally. Creating an issue is welcome for any security related contributions from developers outside of our organization.

Please create a fork of this repository for your own personal needs.
