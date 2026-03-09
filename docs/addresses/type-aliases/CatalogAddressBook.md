[**@catalogworks/cdk-viem**](../../README.md) • **Docs**

***

[@catalogworks/cdk-viem](../../modules.md) / [addresses](../README.md) / CatalogAddressBook

# Type Alias: CatalogAddressBook

> **CatalogAddressBook**: `{ [Network in NetworkName]: Network extends "mainnet" ? { [Contract in CatalogContractNamesMainnet]: string } : Network extends "rinkeby" ? { [Contract in CatalogContractNamesRinkeby]: string } : Network extends "goerli" ? { [Contract in CatalogContractNamesGoerli]: string } : Network extends "base" ? { [Contract in CatalogContractNamesBase]: string } : Network extends "base_sepolia" ? { [Contract in CatalogContractNamesBaseSepolia]: string } : never }`

## Defined in

[src/addresses.ts:83](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/addresses.ts#L83)
