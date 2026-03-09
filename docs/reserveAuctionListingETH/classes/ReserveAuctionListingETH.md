[**@catalogworks/cdk-viem**](../../README.md) • **Docs**

***

[@catalogworks/cdk-viem](../../modules.md) / [reserveAuctionListingETH](../README.md) / ReserveAuctionListingETH

# Class: ReserveAuctionListingETH

## Extends

- [`BaseContract`](../../basecontract/classes/BaseContract.md)\<[`AllZoraContractNames`](../../addresses/type-aliases/AllZoraContractNames.md), [`ReserveAuctionListingETHAbi`](../type-aliases/ReserveAuctionListingETHAbi.md)\>

## Constructors

### new ReserveAuctionListingETH()

> **new ReserveAuctionListingETH**(`signerOrProvider`, `chainId`, `contractAddress`?): [`ReserveAuctionListingETH`](ReserveAuctionListingETH.md)

#### Parameters

• **signerOrProvider**: `object` \| `object`

• **chainId**: `1` \| `5` \| `1337`

• **contractAddress?**: \`0x$\{string\}\`

#### Returns

[`ReserveAuctionListingETH`](ReserveAuctionListingETH.md)

#### Overrides

[`BaseContract`](../../basecontract/classes/BaseContract.md).[`constructor`](../../basecontract/classes/BaseContract.md#constructors)

#### Defined in

[src/reserveAuctionListingETH.ts:32](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/reserveAuctionListingETH.ts#L32)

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

> **contract**: `GetContractReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `ClientType`, \`0x$\{string\}\`\>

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

### cancelAuction()

> **cancelAuction**(`tokenContractAddress`, `tokenId`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"cancelAuction"`\>\>

#### Parameters

• **tokenContractAddress**: `string`

• **tokenId**: `bigint`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"cancelAuction"`\>\>

#### Defined in

[src/reserveAuctionListingETH.ts:178](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/reserveAuctionListingETH.ts#L178)

***

### createAuction()

> **createAuction**(`tokenContractAddress`, `tokenId`, `duration`, `reservePrice`, `sellerFundsRecipient`, `startTime`, `listingFeeBPS`, `listingFeeRecipient`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"createAuction"`\>\>

#### Parameters

• **tokenContractAddress**: `string`

• **tokenId**: `bigint`

• **duration**: `bigint`

• **reservePrice**: `bigint`

• **sellerFundsRecipient**: `string`

• **startTime**: `bigint`

• **listingFeeBPS**: `bigint`

• **listingFeeRecipient**: `string`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"createAuction"`\>\>

#### Defined in

[src/reserveAuctionListingETH.ts:94](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/reserveAuctionListingETH.ts#L94)

***

### createBid()

> **createBid**(`amount`, `tokenContractAddress`, `tokenId`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"createBid"`\>\>

#### Parameters

• **amount**: `bigint`

• **tokenContractAddress**: `string`

• **tokenId**: `bigint`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"createBid"`\>\>

#### Defined in

[src/reserveAuctionListingETH.ts:228](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/reserveAuctionListingETH.ts#L228)

***

### encodeFunctionData()

> `protected` **encodeFunctionData**(`functionName`, `args`): \`0x$\{string\}\`

#### Parameters

• **functionName**: `"concat"` \| `"indexOf"` \| `"lastIndexOf"` \| `"slice"` \| `"length"` \| `"includes"` \| `"at"` \| `"toLocaleString"` \| `"toString"` \| `"join"` \| `"every"` \| `"some"` \| `"forEach"` \| `"map"` \| `"filter"` \| `"reduce"` \| `"reduceRight"` \| `"find"` \| `"findIndex"` \| `"entries"` \| `"keys"` \| `"values"` \| `"flatMap"` \| `"flat"` \| `"findLast"` \| `"findLastIndex"` \| `"toReversed"` \| `"toSorted"` \| `"toSpliced"` \| `"with"` \| `"0"` \| `"5"` \| `"3"` \| `"4"` \| `"1"` \| `"2"` \| `"6"` \| `"18"` \| `"8"` \| `"9"` \| `"10"` \| `"11"` \| `"16"` \| `"7"` \| `"12"` \| `"13"` \| `"14"` \| `"15"` \| `"17"`

• **args**: `unknown`[]

#### Returns

\`0x$\{string\}\`

#### Inherited from

[`BaseContract`](../../basecontract/classes/BaseContract.md).[`encodeFunctionData`](../../basecontract/classes/BaseContract.md#encodefunctiondata)

#### Defined in

[src/basecontract.ts:123](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/basecontract.ts#L123)

***

### ensureNotReadOnly()

> `protected` **ensureNotReadOnly**(): `asserts this is BaseContract<AllZoraContractNames, readonly [Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object]> & Object`

#### Returns

`asserts this is BaseContract<AllZoraContractNames, readonly [Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object]> & Object`

#### Inherited from

[`BaseContract`](../../basecontract/classes/BaseContract.md).[`ensureNotReadOnly`](../../basecontract/classes/BaseContract.md#ensurenotreadonly)

#### Defined in

[src/basecontract.ts:103](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/basecontract.ts#L103)

***

### fetchAuctionForNFT()

> **fetchAuctionForNFT**(`inputAddress`, `inputTokenId`): `Promise`\<readonly [\`0x$\{string\}\`, `bigint`, \`0x$\{string\}\`, `bigint`, \`0x$\{string\}\`, `number`, `number`, \`0x$\{string\}\`, `bigint`, `number`]\>

#### Parameters

• **inputAddress**: `string`

• **inputTokenId**: `bigint`

#### Returns

`Promise`\<readonly [\`0x$\{string\}\`, `bigint`, \`0x$\{string\}\`, `bigint`, \`0x$\{string\}\`, `number`, `number`, \`0x$\{string\}\`, `bigint`, `number`]\>

#### Defined in

[src/reserveAuctionListingETH.ts:52](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/reserveAuctionListingETH.ts#L52)

***

### fetchErc721TransferHelper()

> **fetchErc721TransferHelper**(): `Promise`\<`string`\>

#### Returns

`Promise`\<`string`\>

#### Defined in

[src/reserveAuctionListingETH.ts:78](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/reserveAuctionListingETH.ts#L78)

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

### setAuctionReservePrice()

> **setAuctionReservePrice**(`tokenContractAddress`, `tokenId`, `reservePrice`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setAuctionReservePrice"`\>\>

#### Parameters

• **tokenContractAddress**: `string`

• **tokenId**: `bigint`

• **reservePrice**: `bigint`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setAuctionReservePrice"`\>\>

#### Defined in

[src/reserveAuctionListingETH.ts:281](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/reserveAuctionListingETH.ts#L281)

***

### settleAuction()

> **settleAuction**(`tokenContractAddress`, `tokenId`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"settleAuction"`\>\>

#### Parameters

• **tokenContractAddress**: `string`

• **tokenId**: `bigint`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"settleAuction"`\>\>

#### Defined in

[src/reserveAuctionListingETH.ts:334](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/reserveAuctionListingETH.ts#L334)
