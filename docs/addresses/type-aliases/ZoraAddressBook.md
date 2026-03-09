[**@catalogworks/cdk-viem**](../../README.md) • **Docs**

***

[@catalogworks/cdk-viem](../../modules.md) / [addresses](../README.md) / ZoraAddressBook

# Type Alias: ZoraAddressBook

> **ZoraAddressBook**: `{ [Network in NetworkName]: Network extends "mainnet" ? { [Contract in ZoraContractNamesMainnet]: string } : Network extends "rinkeby" ? { [Contract in ZoraContractNamesRinkeby]: string } : Network extends "goerli" ? { [Contract in ZoraContractNamesGoerli]: string } : Network extends "op_goerli" ? { [Contract in ZoraContractNamesOpGoerli]: string } : Network extends "op_sepolia" ? { [Contract in ZoraContractNamesOpSepolia]: string } : Network extends "optimism" ? { [Contract in ZoraContractNamesOptimism]: string } : never }`

## Defined in

[src/addresses.ts:67](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/addresses.ts#L67)
