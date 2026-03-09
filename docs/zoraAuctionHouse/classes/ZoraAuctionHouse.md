[**@catalogworks/cdk-viem**](../../README.md) • **Docs**

***

[@catalogworks/cdk-viem](../../modules.md) / [zoraAuctionHouse](../README.md) / ZoraAuctionHouse

# Class: ZoraAuctionHouse

## Extends

- [`BaseContract`](../../basecontract/classes/BaseContract.md)\<[`AllZoraContractNames`](../../addresses/type-aliases/AllZoraContractNames.md), [`ZoraAuctionAbi`](../type-aliases/ZoraAuctionAbi.md)\>

## Constructors

### new ZoraAuctionHouse()

> **new ZoraAuctionHouse**(`signerOrProvider`, `chainId`, `contractAddress`?): [`ZoraAuctionHouse`](ZoraAuctionHouse.md)

#### Parameters

• **signerOrProvider**: `object` \| `object` \| `object`

• **chainId**: `1` \| `5` \| `1337`

• **contractAddress?**: \`0x$\{string\}\`

#### Returns

[`ZoraAuctionHouse`](ZoraAuctionHouse.md)

#### Overrides

[`BaseContract`](../../basecontract/classes/BaseContract.md).[`constructor`](../../basecontract/classes/BaseContract.md#constructors)

#### Defined in

[src/zoraAuctionHouse.ts:33](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoraAuctionHouse.ts#L33)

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

> **contract**: `GetContractReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `ClientType`, \`0x$\{string\}\`\>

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

> **cancelAuction**(`auctionId`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"cancelAuction"`\>\>

#### Parameters

• **auctionId**: `bigint`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"cancelAuction"`\>\>

#### Defined in

[src/zoraAuctionHouse.ts:344](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoraAuctionHouse.ts#L344)

***

### createAuction()

> **createAuction**(`tokenId`, `duration`, `reservePrice`, `curator`, `curatorFeePercentage`, `auctionCurrency`, `tokenAddress`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"createAuction"`\>\>

#### Parameters

• **tokenId**: `bigint`

• **duration**: `bigint`

• **reservePrice**: `bigint`

• **curator**: `string`

• **curatorFeePercentage**: `number`

• **auctionCurrency**: `string`

• **tokenAddress**: `string`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"createAuction"`\>\>

#### Defined in

[src/zoraAuctionHouse.ts:70](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoraAuctionHouse.ts#L70)

***

### createBid()

> **createBid**(`auctionId`, `amount`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"createBid"`\>\>

#### Parameters

• **auctionId**: `bigint`

• **amount**: `bigint`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"createBid"`\>\>

#### Defined in

[src/zoraAuctionHouse.ts:229](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoraAuctionHouse.ts#L229)

***

### encodeFunctionData()

> `protected` **encodeFunctionData**(`functionName`, `args`): \`0x$\{string\}\`

#### Parameters

• **functionName**: `"concat"` \| `"indexOf"` \| `"lastIndexOf"` \| `"slice"` \| `"length"` \| `"includes"` \| `"at"` \| `"toLocaleString"` \| `"toString"` \| `"join"` \| `"every"` \| `"some"` \| `"forEach"` \| `"map"` \| `"filter"` \| `"reduce"` \| `"reduceRight"` \| `"find"` \| `"findIndex"` \| `"entries"` \| `"keys"` \| `"values"` \| `"flatMap"` \| `"flat"` \| `"findLast"` \| `"findLastIndex"` \| `"toReversed"` \| `"toSorted"` \| `"toSpliced"` \| `"with"` \| `"0"` \| `"5"` \| `"3"` \| `"4"` \| `"1"` \| `"2"` \| `"6"` \| `"18"` \| `"8"` \| `"9"` \| `"10"` \| `"11"` \| `"16"` \| `"7"` \| `"12"` \| `"13"` \| `"14"` \| `"15"` \| `"17"` \| `"19"` \| `"20"`

• **args**: `unknown`[]

#### Returns

\`0x$\{string\}\`

#### Inherited from

[`BaseContract`](../../basecontract/classes/BaseContract.md).[`encodeFunctionData`](../../basecontract/classes/BaseContract.md#encodefunctiondata)

#### Defined in

[src/basecontract.ts:123](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/basecontract.ts#L123)

***

### endAuction()

> **endAuction**(`auctionId`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"endAuction"`\>\>

#### Parameters

• **auctionId**: `bigint`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"endAuction"`\>\>

#### Defined in

[src/zoraAuctionHouse.ts:310](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoraAuctionHouse.ts#L310)

***

### ensureNotReadOnly()

> `protected` **ensureNotReadOnly**(): `asserts this is BaseContract<AllZoraContractNames, readonly [Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object]> & Object`

#### Returns

`asserts this is BaseContract<AllZoraContractNames, readonly [Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object]> & Object`

#### Inherited from

[`BaseContract`](../../basecontract/classes/BaseContract.md).[`ensureNotReadOnly`](../../basecontract/classes/BaseContract.md#ensurenotreadonly)

#### Defined in

[src/basecontract.ts:103](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/basecontract.ts#L103)

***

### fetchAuction()

> **fetchAuction**(`auctionId`): `Promise`\<readonly [`bigint`, \`0x$\{string\}\`, `boolean`, `bigint`, `bigint`, `bigint`, `bigint`, `number`, \`0x$\{string\}\`, \`0x$\{string\}\`, \`0x$\{string\}\`, \`0x$\{string\}\`]\>

#### Parameters

• **auctionId**: `bigint`

#### Returns

`Promise`\<readonly [`bigint`, \`0x$\{string\}\`, `boolean`, `bigint`, `bigint`, `bigint`, `bigint`, `number`, \`0x$\{string\}\`, \`0x$\{string\}\`, \`0x$\{string\}\`, \`0x$\{string\}\`]\>

#### Defined in

[src/zoraAuctionHouse.ts:50](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoraAuctionHouse.ts#L50)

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

### setAuctionApproval()

> **setAuctionApproval**(`auctionId`, `approved`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setAuctionApproval"`\>\>

#### Parameters

• **auctionId**: `bigint`

• **approved**: `boolean`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setAuctionApproval"`\>\>

#### Defined in

[src/zoraAuctionHouse.ts:141](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoraAuctionHouse.ts#L141)

***

### setAuctionReservePrice()

> **setAuctionReservePrice**(`auctionId`, `reservePrice`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setAuctionReservePrice"`\>\>

#### Parameters

• **auctionId**: `bigint`

• **reservePrice**: `bigint`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setAuctionReservePrice"`\>\>

#### Defined in

[src/zoraAuctionHouse.ts:183](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoraAuctionHouse.ts#L183)
