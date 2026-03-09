[**@catalogworks/cdk-viem**](../../README.md) • **Docs**

***

[@catalogworks/cdk-viem](../../modules.md) / [offersv1](../README.md) / OffersV1

# Class: OffersV1

## Extends

- [`BaseContract`](../../basecontract/classes/BaseContract.md)\<[`AllZoraContractNames`](../../addresses/type-aliases/AllZoraContractNames.md), [`OffersV1Abi`](../type-aliases/OffersV1Abi.md)\>

## Constructors

### new OffersV1()

> **new OffersV1**(`signerOrProvider`, `chainId`, `contractAddress`?): [`OffersV1`](OffersV1.md)

#### Parameters

• **signerOrProvider**: `object` \| `object` \| `object`

• **chainId**: `1` \| `5` \| `1337`

• **contractAddress?**: \`0x$\{string\}\`

#### Returns

[`OffersV1`](OffersV1.md)

#### Overrides

[`BaseContract`](../../basecontract/classes/BaseContract.md).[`constructor`](../../basecontract/classes/BaseContract.md#constructors)

#### Defined in

[src/offersv1.ts:28](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/offersv1.ts#L28)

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

> **contract**: `GetContractReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `ClientType`, \`0x$\{string\}\`\>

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

### cancelOffer()

> **cancelOffer**(`tokenContractAddress`, `tokenId`, `offerId`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"cancelOffer"`\>\>

#### Parameters

• **tokenContractAddress**: `string`

• **tokenId**: `bigint`

• **offerId**: `bigint`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"cancelOffer"`\>\>

#### Defined in

[src/offersv1.ts:283](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/offersv1.ts#L283)

***

### createOffer()

> **createOffer**(`tokenContractAddress`, `tokenId`, `offerCurrency`, `offerAmount`, `findersFeeBPS`, `amount`?): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"createOffer"`\>\>

#### Parameters

• **tokenContractAddress**: `string`

• **tokenId**: `bigint`

• **offerCurrency**: `string`

• **offerAmount**: `bigint`

• **findersFeeBPS**: `number`

• **amount?**: `bigint`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"createOffer"`\>\>

#### Defined in

[src/offersv1.ts:89](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/offersv1.ts#L89)

***

### encodeFunctionData()

> `protected` **encodeFunctionData**(`functionName`, `args`): \`0x$\{string\}\`

#### Parameters

• **functionName**: `"concat"` \| `"indexOf"` \| `"lastIndexOf"` \| `"slice"` \| `"length"` \| `"includes"` \| `"at"` \| `"toLocaleString"` \| `"toString"` \| `"join"` \| `"every"` \| `"some"` \| `"forEach"` \| `"map"` \| `"filter"` \| `"reduce"` \| `"reduceRight"` \| `"find"` \| `"findIndex"` \| `"entries"` \| `"keys"` \| `"values"` \| `"flatMap"` \| `"flat"` \| `"findLast"` \| `"findLastIndex"` \| `"toReversed"` \| `"toSorted"` \| `"toSpliced"` \| `"with"` \| `"0"` \| `"5"` \| `"3"` \| `"4"` \| `"1"` \| `"2"` \| `"6"` \| `"18"` \| `"8"` \| `"9"` \| `"10"` \| `"11"` \| `"16"` \| `"7"` \| `"12"` \| `"13"` \| `"14"` \| `"15"` \| `"17"` \| `"19"`

• **args**: `unknown`[]

#### Returns

\`0x$\{string\}\`

#### Inherited from

[`BaseContract`](../../basecontract/classes/BaseContract.md).[`encodeFunctionData`](../../basecontract/classes/BaseContract.md#encodefunctiondata)

#### Defined in

[src/basecontract.ts:123](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/basecontract.ts#L123)

***

### ensureNotReadOnly()

> `protected` **ensureNotReadOnly**(): `asserts this is BaseContract<AllZoraContractNames, readonly [Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object]> & Object`

#### Returns

`asserts this is BaseContract<AllZoraContractNames, readonly [Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object]> & Object`

#### Inherited from

[`BaseContract`](../../basecontract/classes/BaseContract.md).[`ensureNotReadOnly`](../../basecontract/classes/BaseContract.md#ensurenotreadonly)

#### Defined in

[src/basecontract.ts:103](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/basecontract.ts#L103)

***

### fetchOffers()

> **fetchOffers**(`inputAddress`, `inputTokenId`, `inputOfferId`): `Promise`\<readonly [\`0x$\{string\}\`, \`0x$\{string\}\`, `number`, `bigint`]\>

#### Parameters

• **inputAddress**: `string`

• **inputTokenId**: `bigint`

• **inputOfferId**: `bigint`

#### Returns

`Promise`\<readonly [\`0x$\{string\}\`, \`0x$\{string\}\`, `number`, `bigint`]\>

#### Defined in

[src/offersv1.ts:50](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/offersv1.ts#L50)

***

### fetchOffersForNFT()

> **fetchOffersForNFT**(`inputAddress`, `tokenId`, `length`): `Promise`\<`bigint`\>

#### Parameters

• **inputAddress**: `string`

• **tokenId**: `bigint`

• **length**: `bigint`

#### Returns

`Promise`\<`bigint`\>

#### Defined in

[src/offersv1.ts:67](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/offersv1.ts#L67)

***

### fillOffer()

> **fillOffer**(`tokenContractAddress`, `tokenId`, `offerId`, `offerCurrency`, `offerAmount`, `finderAddress`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"fillOffer"`\>\>

#### Parameters

• **tokenContractAddress**: `string`

• **tokenId**: `bigint`

• **offerId**: `bigint`

• **offerCurrency**: `string`

• **offerAmount**: `bigint`

• **finderAddress**: `string`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"fillOffer"`\>\>

#### Defined in

[src/offersv1.ts:325](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/offersv1.ts#L325)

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

### setOfferAmount()

> **setOfferAmount**(`tokenContractAddress`, `tokenId`, `offerId`, `offerCurrency`, `offerAmount`, `amount`?): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setOfferAmount"`\>\>

#### Parameters

• **tokenContractAddress**: `string`

• **tokenId**: `bigint`

• **offerId**: `bigint`

• **offerCurrency**: `string`

• **offerAmount**: `bigint`

• **amount?**: `bigint`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setOfferAmount"`\>\>

#### Defined in

[src/offersv1.ts:188](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/offersv1.ts#L188)
