[**@catalogworks/cdk-viem**](../../README.md) • **Docs**

***

[@catalogworks/cdk-viem](../../modules.md) / [crutils](../README.md) / getCR1155SignTypedDataParameters

# Function: getCR1155SignTypedDataParameters()

> **getCR1155SignTypedDataParameters**(`verifyingContract`, `signingAccount`, `chainId`, `messageData`): `SignTypedDataParameters`

Utility function to get viem compatible SignTypedData parameters with type-safe message data

## Parameters

• **verifyingContract**: \`0x$\{string\}\`

input CR1155 contract address

• **signingAccount**: \`0x$\{string\}\`

input signing account address

• **chainId**: `number`

input chainId

• **messageData**: `CR1155MessageType`

input message data

## Returns

`SignTypedDataParameters`

Viem SignTypedData compatible parameters

## Defined in

[src/crutils.ts:138](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/crutils.ts#L138)
