[**@catalogworks/cdk-viem**](../../README.md) • **Docs**

***

[@catalogworks/cdk-viem](../../modules.md) / [splits](../README.md) / Split

# Class: Split

## Extends

- [`BaseContract`](../../basecontract/classes/BaseContract.md)\<[`AllCatalogContractNames`](../../addresses/type-aliases/AllCatalogContractNames.md), [`SplitABI`](../type-aliases/SplitABI.md)\>

## Constructors

### new Split()

> **new Split**(`signerOrProvider`, `chainId`, `contractAddress`?): [`Split`](Split.md)

#### Parameters

• **signerOrProvider**: `object` \| `object` \| `object`

• **chainId**: `1` \| `5` \| `1337` \| `8453` \| `84532`

• **contractAddress?**: \`0x$\{string\}\`

#### Returns

[`Split`](Split.md)

#### Overrides

[`BaseContract`](../../basecontract/classes/BaseContract.md).[`constructor`](../../basecontract/classes/BaseContract.md#constructors)

#### Defined in

[src/splits.ts:32](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/splits.ts#L32)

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

> **contract**: `GetContractReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `ClientType`, \`0x$\{string\}\`\>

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

### acceptControl()

> **acceptControl**(`splitAddress`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"acceptControl"`\>\>

#### Parameters

• **splitAddress**: `string`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"acceptControl"`\>\>

#### Defined in

[src/splits.ts:109](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/splits.ts#L109)

***

### cancelControlTransfer()

> **cancelControlTransfer**(`splitAddress`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"cancelControlTransfer"`\>\>

#### Parameters

• **splitAddress**: `string`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"cancelControlTransfer"`\>\>

#### Defined in

[src/splits.ts:152](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/splits.ts#L152)

***

### createImmutableSplit()

> **createImmutableSplit**(`accountAddresses`, `percentAllocations`, `distributorFee`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"createSplit"`\>\>

#### Parameters

• **accountAddresses**: `string`[]

• **percentAllocations**: `number`[]

• **distributorFee**: `number`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"createSplit"`\>\>

#### Defined in

[src/splits.ts:254](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/splits.ts#L254)

***

### createMutableSplit()

> **createMutableSplit**(`accountAddresses`, `percentAllocations`, `distributorFee`, `controllerAddress`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"createSplit"`\>\>

#### Parameters

• **accountAddresses**: `string`[]

• **percentAllocations**: `number`[]

• **distributorFee**: `number`

• **controllerAddress**: `string`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"createSplit"`\>\>

#### Defined in

[src/splits.ts:195](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/splits.ts#L195)

***

### distributeERC20()

> **distributeERC20**(`splitAddress`, `tokenAddress`, `accountAddresses`, `percentAllocations`, `distributorFee`, `distributorAddress`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"distributeERC20"`\>\>

#### Parameters

• **splitAddress**: `string`

• **tokenAddress**: `string`

• **accountAddresses**: `string`[]

• **percentAllocations**: `number`[]

• **distributorFee**: `number`

• **distributorAddress**: `string`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"distributeERC20"`\>\>

#### Defined in

[src/splits.ts:312](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/splits.ts#L312)

***

### distributeETH()

> **distributeETH**(`splitAddress`, `accountAddresses`, `percentAllocations`, `distributorFee`, `distributorAddress`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"distributeETH"`\>\>

#### Parameters

• **splitAddress**: `string`

• **accountAddresses**: `string`[]

• **percentAllocations**: `number`[]

• **distributorFee**: `number`

• **distributorAddress**: `string`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"distributeETH"`\>\>

#### Defined in

[src/splits.ts:380](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/splits.ts#L380)

***

### encodeFunctionData()

> `protected` **encodeFunctionData**(`functionName`, `args`): \`0x$\{string\}\`

#### Parameters

• **functionName**: `"concat"` \| `"indexOf"` \| `"lastIndexOf"` \| `"slice"` \| `"length"` \| `"includes"` \| `"at"` \| `"toLocaleString"` \| `"toString"` \| `"join"` \| `"every"` \| `"some"` \| `"forEach"` \| `"map"` \| `"filter"` \| `"reduce"` \| `"reduceRight"` \| `"find"` \| `"findIndex"` \| `"entries"` \| `"keys"` \| `"values"` \| `"flatMap"` \| `"flat"` \| `"findLast"` \| `"findLastIndex"` \| `"toReversed"` \| `"toSorted"` \| `"toSpliced"` \| `"with"` \| `"0"` \| `"5"` \| `"3"` \| `"4"` \| `"1"` \| `"2"` \| `"6"` \| `"18"` \| `"8"` \| `"9"` \| `"10"` \| `"11"` \| `"32"` \| `"16"` \| `"22"` \| `"7"` \| `"12"` \| `"13"` \| `"14"` \| `"15"` \| `"17"` \| `"19"` \| `"20"` \| `"21"` \| `"23"` \| `"24"` \| `"25"` \| `"26"` \| `"27"` \| `"28"` \| `"29"` \| `"30"` \| `"31"` \| `"39"` \| `"38"` \| `"37"` \| `"36"` \| `"35"` \| `"34"` \| `"33"`

• **args**: `unknown`[]

#### Returns

\`0x$\{string\}\`

#### Inherited from

[`BaseContract`](../../basecontract/classes/BaseContract.md).[`encodeFunctionData`](../../basecontract/classes/BaseContract.md#encodefunctiondata)

#### Defined in

[src/basecontract.ts:123](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/basecontract.ts#L123)

***

### ensureNotReadOnly()

> `protected` **ensureNotReadOnly**(): `asserts this is BaseContract<AllCatalogContractNames, readonly [Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object]> & Object`

#### Returns

`asserts this is BaseContract<AllCatalogContractNames, readonly [Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object]> & Object`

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

### getController()

> **getController**(`splitAddress`): `Promise`\<`string`\>

#### Parameters

• **splitAddress**: `string`

#### Returns

`Promise`\<`string`\>

#### Defined in

[src/splits.ts:50](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/splits.ts#L50)

***

### getERC20Balance()

> **getERC20Balance**(`splitAddress`, `tokenAddress`): `Promise`\<`bigint`\>

#### Parameters

• **splitAddress**: `string`

• **tokenAddress**: `string`

#### Returns

`Promise`\<`bigint`\>

#### Defined in

[src/splits.ts:55](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/splits.ts#L55)

***

### getETHBalance()

> **getETHBalance**(`splitAddress`): `Promise`\<`bigint`\>

#### Parameters

• **splitAddress**: `string`

#### Returns

`Promise`\<`bigint`\>

#### Defined in

[src/splits.ts:66](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/splits.ts#L66)

***

### getHash()

> **getHash**(`splitAddress`): `Promise`\<`string`\>

#### Parameters

• **splitAddress**: `string`

#### Returns

`Promise`\<`string`\>

#### Defined in

[src/splits.ts:71](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/splits.ts#L71)

***

### getNewPotentialController()

> **getNewPotentialController**(`splitAddress`): `Promise`\<`string`\>

#### Parameters

• **splitAddress**: `string`

#### Returns

`Promise`\<`string`\>

#### Defined in

[src/splits.ts:76](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/splits.ts#L76)

***

### getPercentageScale()

> **getPercentageScale**(): `Promise`\<`bigint`\>

#### Returns

`Promise`\<`bigint`\>

#### Defined in

[src/splits.ts:102](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/splits.ts#L102)

***

### makeSplitImmutable()

> **makeSplitImmutable**(`splitAddress`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"makeSplitImmutable"`\>\>

#### Parameters

• **splitAddress**: `string`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"makeSplitImmutable"`\>\>

#### Defined in

[src/splits.ts:443](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/splits.ts#L443)

***

### predictImmutableSplitAddress()

> **predictImmutableSplitAddress**(`accountAddresses`, `percentAllocations`, `distributorFee`): `Promise`\<`string`\>

#### Parameters

• **accountAddresses**: `string`[]

• **percentAllocations**: `number`[]

• **distributorFee**: `number`

#### Returns

`Promise`\<`string`\>

#### Defined in

[src/splits.ts:85](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/splits.ts#L85)

***

### transferControl()

> **transferControl**(`splitAddress`, `newControllerAddress`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"transferControl"`\>\>

#### Parameters

• **splitAddress**: `string`

• **newControllerAddress**: `string`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"transferControl"`\>\>

#### Defined in

[src/splits.ts:484](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/splits.ts#L484)

***

### updateAndDistributeERC20()

> **updateAndDistributeERC20**(`splitAddress`, `tokenAddress`, `accountAddresses`, `percentAllocations`, `distributorFee`, `distributorAddress`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"updateAndDistributeERC20"`\>\>

#### Parameters

• **splitAddress**: `string`

• **tokenAddress**: `string`

• **accountAddresses**: `string`[]

• **percentAllocations**: `number`[]

• **distributorFee**: `number`

• **distributorAddress**: `string`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"updateAndDistributeERC20"`\>\>

#### Defined in

[src/splits.ts:529](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/splits.ts#L529)

***

### updateAndDistributeETH()

> **updateAndDistributeETH**(`splitAddress`, `accountAddresses`, `percentAllocations`, `distributorFee`, `distributorAddress`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"updateAndDistributeETH"`\>\>

#### Parameters

• **splitAddress**: `string`

• **accountAddresses**: `string`[]

• **percentAllocations**: `number`[]

• **distributorFee**: `number`

• **distributorAddress**: `string`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"updateAndDistributeETH"`\>\>

#### Defined in

[src/splits.ts:598](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/splits.ts#L598)

***

### updateSplit()

> **updateSplit**(`splitAddress`, `accountAddresses`, `percentAllocations`, `distributorFee`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"updateSplit"`\>\>

#### Parameters

• **splitAddress**: `string`

• **accountAddresses**: `string`[]

• **percentAllocations**: `number`[]

• **distributorFee**: `number`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"updateSplit"`\>\>

#### Defined in

[src/splits.ts:663](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/splits.ts#L663)

***

### walletImplementation()

> **walletImplementation**(): `Promise`\<`string`\>

#### Returns

`Promise`\<`string`\>

#### Defined in

[src/splits.ts:98](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/splits.ts#L98)

***

### withdraw()

> **withdraw**(`accountAddress`, `withdrawETH`, `tokenAddresses`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"withdraw"`\>\>

#### Parameters

• **accountAddress**: `string`

• **withdrawETH**: `bigint`

• **tokenAddresses**: `string`[]

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"withdraw"`\>\>

#### Defined in

[src/splits.ts:723](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/splits.ts#L723)
