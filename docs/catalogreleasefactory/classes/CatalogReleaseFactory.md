[**@catalogworks/cdk-viem**](../../README.md) • **Docs**

***

[@catalogworks/cdk-viem](../../modules.md) / [catalogreleasefactory](../README.md) / CatalogReleaseFactory

# Class: CatalogReleaseFactory

## Extends

- [`BaseContract`](../../basecontract/classes/BaseContract.md)\<[`AllCatalogContractNames`](../../addresses/type-aliases/AllCatalogContractNames.md), [`CatalogReleaseFactoryABIType`](../type-aliases/CatalogReleaseFactoryABIType.md)\>

## Constructors

### new CatalogReleaseFactory()

> **new CatalogReleaseFactory**(`signerOrProvider`, `chainId`, `contractAddress`?): [`CatalogReleaseFactory`](CatalogReleaseFactory.md)

#### Parameters

• **signerOrProvider**: `object` \| `object` \| `object`

• **chainId**: `1337` \| `8453` \| `84532`

• **contractAddress?**: \`0x$\{string\}\`

#### Returns

[`CatalogReleaseFactory`](CatalogReleaseFactory.md)

#### Overrides

[`BaseContract`](../../basecontract/classes/BaseContract.md).[`constructor`](../../basecontract/classes/BaseContract.md#constructors)

#### Defined in

[src/catalogreleasefactory.ts:34](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogreleasefactory.ts#L34)

## Properties

### chain

> **chain**: `Chain`

#### Inherited from

[`BaseContract`](../../basecontract/classes/BaseContract.md).[`chain`](../../basecontract/classes/BaseContract.md#chain)

#### Defined in

[src/basecontract.ts:44](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/basecontract.ts#L44)

***

### chainId

> **chainId**: `SupportedChainIds`

#### Inherited from

[`BaseContract`](../../basecontract/classes/BaseContract.md).[`chainId`](../../basecontract/classes/BaseContract.md#chainid)

#### Defined in

[src/basecontract.ts:43](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/basecontract.ts#L43)

***

### client

> **client**: `ClientType`

#### Inherited from

[`BaseContract`](../../basecontract/classes/BaseContract.md).[`client`](../../basecontract/classes/BaseContract.md#client)

#### Defined in

[src/basecontract.ts:46](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/basecontract.ts#L46)

***

### contract

> **contract**: `GetContractReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `ClientType`, \`0x$\{string\}\`\>

#### Inherited from

[`BaseContract`](../../basecontract/classes/BaseContract.md).[`contract`](../../basecontract/classes/BaseContract.md#contract)

#### Defined in

[src/basecontract.ts:47](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/basecontract.ts#L47)

***

### contractAddress

> **contractAddress**: \`0x$\{string\}\`

#### Inherited from

[`BaseContract`](../../basecontract/classes/BaseContract.md).[`contractAddress`](../../basecontract/classes/BaseContract.md#contractaddress)

#### Defined in

[src/basecontract.ts:45](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/basecontract.ts#L45)

***

### readOnly

> **readOnly**: `boolean`

#### Inherited from

[`BaseContract`](../../basecontract/classes/BaseContract.md).[`readOnly`](../../basecontract/classes/BaseContract.md#readonly)

#### Defined in

[src/basecontract.ts:48](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/basecontract.ts#L48)

## Methods

### deployCR1155WithCalls()

> **deployCR1155WithCalls**(`artistAddress`, `operatorAddress`, `contractURI`, `contractName`, `calls`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"deployReleaseContractWithCalls"`\>\>

Deploy non-deterministic CR1155 contract

#### Parameters

• **artistAddress**: \`0x$\{string\}\`

Artist address

• **operatorAddress**: \`0x$\{string\}\`

Operator address (contract owner)

• **contractURI**: `string`

URI of the contract

• **contractName**: `string`

Name of the contract

• **calls**: [\`0x$\{string\}\`]

array of calls to be made during deployment (see getCR1155EncodedFunctionCall)

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"deployReleaseContractWithCalls"`\>\>

transaction object

#### Defined in

[src/catalogreleasefactory.ts:116](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogreleasefactory.ts#L116)

***

### deployCR1155WithCallsDeterministic()

> **deployCR1155WithCallsDeterministic**(`artistAddress`, `operatorAddress`, `contractURI`, `contractName`, `calls`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"deployReleaseContractWithCallsDeterministic"`\>\>

Deploy a CR1155 contract with calls from the signer address

#### Parameters

• **artistAddress**: \`0x$\{string\}\`

Artist address

• **operatorAddress**: \`0x$\{string\}\`

Operator address (contract owner)

• **contractURI**: `string`

URI of the contract

• **contractName**: `string`

Name of the contract

• **calls**: \`0x$\{string\}\`[]

array of calls to be made during deployment (see getCR1155EncodedFunctionCall)

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"deployReleaseContractWithCallsDeterministic"`\>\>

transaction object

#### Defined in

[src/catalogreleasefactory.ts:180](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogreleasefactory.ts#L180)

***

### deployCR1155WithCallsDeterministicSignature()

> **deployCR1155WithCallsDeterministicSignature**(`artistAddress`, `operatorAddress`, `contractURI`, `contractName`, `data`, `signature`, `calls`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"deployReleaseContractWithCallsDeterministic"`\>\>

Deploy a CR1155 contract with calls and a signature, emits CreatorAttribution for the artist

#### Parameters

• **artistAddress**: \`0x$\{string\}\`

Artist address - must be the signer address of the signature/signed typed data

• **operatorAddress**: \`0x$\{string\}\`

Operator address - contract owner

• **contractURI**: `string`

URI of the contract

• **contractName**: `string`

Name of the contract

• **data**: \`0x$\{string\}\`

encoded CR1155SetupConfig struct

• **signature**: \`0x$\{string\}\`

signature of the data

• **calls**: [\`0x$\{string\}\`]

array of calls to be made during deployment (see getCR1155EncodedFunctionCall)

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"deployReleaseContractWithCallsDeterministic"`\>\>

transaction object

#### Defined in

[src/catalogreleasefactory.ts:248](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogreleasefactory.ts#L248)

***

### encodeFunctionData()

> `protected` **encodeFunctionData**(`functionName`, `args`): \`0x$\{string\}\`

#### Parameters

• **functionName**: `"concat"` \| `"indexOf"` \| `"lastIndexOf"` \| `"slice"` \| `"length"` \| `"includes"` \| `"at"` \| `"toLocaleString"` \| `"toString"` \| `"join"` \| `"every"` \| `"some"` \| `"forEach"` \| `"map"` \| `"filter"` \| `"reduce"` \| `"reduceRight"` \| `"find"` \| `"findIndex"` \| `"entries"` \| `"keys"` \| `"values"` \| `"flatMap"` \| `"flat"` \| `"findLast"` \| `"findLastIndex"` \| `"toReversed"` \| `"toSorted"` \| `"toSpliced"` \| `"with"` \| `"0"` \| `"5"` \| `"3"` \| `"4"` \| `"1"` \| `"2"` \| `"6"` \| `"18"` \| `"8"` \| `"9"` \| `"10"` \| `"11"` \| `"16"` \| `"22"` \| `"7"` \| `"12"` \| `"13"` \| `"14"` \| `"15"` \| `"17"` \| `"19"` \| `"20"` \| `"21"` \| `"23"` \| `"24"` \| `"25"` \| `"26"` \| `"27"`

• **args**: `unknown`[]

#### Returns

\`0x$\{string\}\`

#### Inherited from

[`BaseContract`](../../basecontract/classes/BaseContract.md).[`encodeFunctionData`](../../basecontract/classes/BaseContract.md#encodefunctiondata)

#### Defined in

[src/basecontract.ts:123](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/basecontract.ts#L123)

***

### ensureNotReadOnly()

> `protected` **ensureNotReadOnly**(): `asserts this is BaseContract<AllCatalogContractNames, readonly [Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object]> & Object`

#### Returns

`asserts this is BaseContract<AllCatalogContractNames, readonly [Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object]> & Object`

#### Inherited from

[`BaseContract`](../../basecontract/classes/BaseContract.md).[`ensureNotReadOnly`](../../basecontract/classes/BaseContract.md#ensurenotreadonly)

#### Defined in

[src/basecontract.ts:103](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/basecontract.ts#L103)

***

### getAccount()

> `protected` **getAccount**(): `Account`

#### Returns

`Account`

#### Inherited from

[`BaseContract`](../../basecontract/classes/BaseContract.md).[`getAccount`](../../basecontract/classes/BaseContract.md#getaccount)

#### Defined in

[src/basecontract.ts:112](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/basecontract.ts#L112)

***

### getAccountPublic()

> **getAccountPublic**(): `Account`

#### Returns

`Account`

#### Inherited from

[`BaseContract`](../../basecontract/classes/BaseContract.md).[`getAccountPublic`](../../basecontract/classes/BaseContract.md#getaccountpublic)

#### Defined in

[src/basecontract.ts:134](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/basecontract.ts#L134)

***

### getCR1155ImplementationAddress()

> **getCR1155ImplementationAddress**(): `Promise`\<`string`\>

Get the address of the CR1155 implementation contract

#### Returns

`Promise`\<`string`\>

CR1155 implementation contract address

#### Defined in

[src/catalogreleasefactory.ts:55](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogreleasefactory.ts#L55)

***

### getDeterministicTokenContractAddress()

> **getDeterministicTokenContractAddress**(`artistAddress`, `operatorAddress`, `contractURI`, `contractName`, `signerAddress`): `Promise`\<\`0x$\{string\}\`\>

Get the deterministic deployment address of a CR1155 contract

#### Parameters

• **artistAddress**: \`0x$\{string\}\`

Artist address

• **operatorAddress**: \`0x$\{string\}\`

Operator address

• **contractURI**: `string`

URI of the contract

• **contractName**: `string`

Name of the contract

• **signerAddress**: \`0x$\{string\}\`

Signer address

#### Returns

`Promise`\<\`0x$\{string\}\`\>

Deterministic deployment address of the CR1155 contract

#### Defined in

[src/catalogreleasefactory.ts:84](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogreleasefactory.ts#L84)

***

### getOwner()

> **getOwner**(): `Promise`\<`string`\>

Get the address of the owner of the contract

#### Returns

`Promise`\<`string`\>

owner address

#### Defined in

[src/catalogreleasefactory.ts:71](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogreleasefactory.ts#L71)

***

### getUSDCFixedPriceControllerAddress()

> **getUSDCFixedPriceControllerAddress**(): `Promise`\<`string`\>

Get the address of the USDC Fixed Price Controller contract

#### Returns

`Promise`\<`string`\>

USDC Fixed Price Controller contract address

#### Defined in

[src/catalogreleasefactory.ts:63](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogreleasefactory.ts#L63)
