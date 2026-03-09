[**@catalogworks/cdk-viem**](../../README.md) • **Docs**

***

[@catalogworks/cdk-viem](../../modules.md) / [crutils](../README.md) / getCR1155SigningDomain

# Function: getCR1155SigningDomain()

> **getCR1155SigningDomain**(`verifyingContract`, `chainId`): `object`

## Parameters

• **verifyingContract**: \`0x$\{string\}\`

input CR1155 contract address

• **chainId**: `number`

input chainId

## Returns

`object`

Viem SignTypedData compatible domain object for CR1155 signing types

### chainId

> `readonly` **chainId**: `number`

### name

> `readonly` **name**: `"CRDelegator"` = `"CRDelegator"`

### verifyingContract

> `readonly` **verifyingContract**: \`0x$\{string\}\`

### version

> `readonly` **version**: `"1"` = `"1"`

## Defined in

[src/crutils.ts:80](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/crutils.ts#L80)
