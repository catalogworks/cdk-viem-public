[**@catalogworks/cdk-viem**](../../README.md) • **Docs**

***

[@catalogworks/cdk-viem](../../modules.md) / [crutils](../README.md) / getCR1155SignTypedDataParametersAndEncodedData

# Function: getCR1155SignTypedDataParametersAndEncodedData()

> **getCR1155SignTypedDataParametersAndEncodedData**(`verifyingContract`, `signingAccount`, `chainId`, `messageData`): `object`

Utility function to get viem compatible SignTypedData parameters with type-safe message data and encoded data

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

`object`

Viem SignTypedData compatible parameters and encoded data

### encodedData

> **encodedData**: \`0x$\{string\}\`

### signTypedDataParams

> **signTypedDataParams**: `SignTypedDataParameters`

## Defined in

[src/crutils.ts:189](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/crutils.ts#L189)
