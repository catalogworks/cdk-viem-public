[**@catalogworks/cdk-viem**](../../README.md) • **Docs**

***

[@catalogworks/cdk-viem](../../modules.md) / [reserveAuctionFindersERC20](../README.md) / ReserveAuctionFindersERC20

# Class: ReserveAuctionFindersERC20

## Extends

- [`BaseContract`](../../basecontract/classes/BaseContract.md)\<[`AllZoraContractNames`](../../addresses/type-aliases/AllZoraContractNames.md), [`ReserveAuctionFindersERC20Abi`](../type-aliases/ReserveAuctionFindersERC20Abi.md)\>

## Constructors

### new ReserveAuctionFindersERC20()

> **new ReserveAuctionFindersERC20**(`signerOrProvider`, `chainId`, `contractAddress`?): [`ReserveAuctionFindersERC20`](ReserveAuctionFindersERC20.md)

#### Parameters

• **signerOrProvider**: `object` \| `object` \| `object`

• **chainId**: `1` \| `5` \| `1337`

• **contractAddress?**: \`0x$\{string\}\`

#### Returns

[`ReserveAuctionFindersERC20`](ReserveAuctionFindersERC20.md)

#### Overrides

[`BaseContract`](../../basecontract/classes/BaseContract.md).[`constructor`](../../basecontract/classes/BaseContract.md#constructors)

#### Defined in

[src/reserveAuctionFindersERC20.ts:33](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/reserveAuctionFindersERC20.ts#L33)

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

### cancelAuction()

> **cancelAuction**(`tokenContractAddress`, `tokenId`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"cancelAuction"`\>\>

#### Parameters

• **tokenContractAddress**: `string`

• **tokenId**: `bigint`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"cancelAuction"`\>\>

#### Defined in

[src/reserveAuctionFindersERC20.ts:188](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/reserveAuctionFindersERC20.ts#L188)

***

### createAuction()

> **createAuction**(`tokenContractAddress`, `tokenId`, `duration`, `reservePrice`, `sellerFundsRecipient`, `startTime`, `bidCurrency`, `findersFeeBPS`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"createAuction"`\>\>

#### Parameters

• **tokenContractAddress**: `string`

• **tokenId**: `bigint`

• **duration**: `bigint`

• **reservePrice**: `bigint`

• **sellerFundsRecipient**: `string`

• **startTime**: `bigint`

• **bidCurrency**: `string`

• **findersFeeBPS**: `bigint`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"createAuction"`\>\>

#### Defined in

[src/reserveAuctionFindersERC20.ts:103](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/reserveAuctionFindersERC20.ts#L103)

***

### createBid()

> **createBid**(`tokenContractAddress`, `tokenId`, `amount`, `finderAddress`, `payableAmount`?): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"createBid"`\>\>

#### Parameters

• **tokenContractAddress**: `string`

• **tokenId**: `bigint`

• **amount**: `bigint`

• **finderAddress**: `string`

• **payableAmount?**: `bigint`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"createBid"`\>\>

#### Defined in

[src/reserveAuctionFindersERC20.ts:238](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/reserveAuctionFindersERC20.ts#L238)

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

### fetchAuctionForNFT()

> **fetchAuctionForNFT**(`inputAddress`, `inputTokenId`): `Promise`\<readonly [\`0x$\{string\}\`, \`0x$\{string\}\`, `bigint`, `bigint`, \`0x$\{string\}\`, `bigint`, \`0x$\{string\}\`, `bigint`, \`0x$\{string\}\`, `bigint`, `number`]\>

#### Parameters

• **inputAddress**: `string`

• **inputTokenId**: `bigint`

#### Returns

`Promise`\<readonly [\`0x$\{string\}\`, \`0x$\{string\}\`, `bigint`, `bigint`, \`0x$\{string\}\`, `bigint`, \`0x$\{string\}\`, `bigint`, \`0x$\{string\}\`, `bigint`, `number`]\>

#### Defined in

[src/reserveAuctionFindersERC20.ts:53](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/reserveAuctionFindersERC20.ts#L53)

***

### fetchERC20TransferHelper()

> **fetchERC20TransferHelper**(): `Promise`\<`string`\>

#### Returns

`Promise`\<`string`\>

#### Defined in

[src/reserveAuctionFindersERC20.ts:87](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/reserveAuctionFindersERC20.ts#L87)

***

### fetchERC721TransferHelper()

> **fetchERC721TransferHelper**(): `Promise`\<`string`\>

#### Returns

`Promise`\<`string`\>

#### Defined in

[src/reserveAuctionFindersERC20.ts:80](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/reserveAuctionFindersERC20.ts#L80)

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

> **setAuctionReservePrice**(`tokenContractAddress`, `tokenId`, `reservePrice`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setAuctionReservePrice"`\>\>

#### Parameters

• **tokenContractAddress**: `string`

• **tokenId**: `bigint`

• **reservePrice**: `bigint`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setAuctionReservePrice"`\>\>

#### Defined in

[src/reserveAuctionFindersERC20.ts:358](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/reserveAuctionFindersERC20.ts#L358)

***

### settleAuction()

> **settleAuction**(`tokenContractAddress`, `tokenId`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"settleAuction"`\>\>

#### Parameters

• **tokenContractAddress**: `string`

• **tokenId**: `bigint`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"settleAuction"`\>\>

#### Defined in

[src/reserveAuctionFindersERC20.ts:411](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/reserveAuctionFindersERC20.ts#L411)
