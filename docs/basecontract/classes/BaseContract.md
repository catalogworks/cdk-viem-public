[**@catalogworks/cdk-viem**](../../README.md) • **Docs**

***

[@catalogworks/cdk-viem](../../modules.md) / [basecontract](../README.md) / BaseContract

# Class: BaseContract\<ContractNames, TAbi\>

## Extended by

- [`AsksV11`](../../asksv11/classes/AsksV11.md)
- [`Catalog`](../../catalog/classes/Catalog.md)
- [`CatalogCosigns`](../../catalogcosigns/classes/CatalogCosigns.md)
- [`CatalogRelease`](../../catalogrelease/classes/CatalogRelease.md)
- [`CatalogReleaseFactory`](../../catalogreleasefactory/classes/CatalogReleaseFactory.md)
- [`OffersV1`](../../offersv1/classes/OffersV1.md)
- [`ReserveAuctionERC20`](../../reserveAuctionERC20/classes/ReserveAuctionERC20.md)
- [`ReserveAuctionETH`](../../reserveAuctionETH/classes/ReserveAuctionETH.md)
- [`ReserveAuctionFindersERC20`](../../reserveAuctionFindersERC20/classes/ReserveAuctionFindersERC20.md)
- [`ReserveAuctionFindersETH`](../../reserveAuctionFindersETH/classes/ReserveAuctionFindersETH.md)
- [`ReserveAuctionListingERC20`](../../reserveAuctionListingERC20/classes/ReserveAuctionListingERC20.md)
- [`ReserveAuctionListingETH`](../../reserveAuctionListingETH/classes/ReserveAuctionListingETH.md)
- [`Split`](../../splits/classes/Split.md)
- [`USDCFixedPriceController`](../../usdcfixedpricecontroller/classes/USDCFixedPriceController.md)
- [`ZoraAuctionHouse`](../../zoraAuctionHouse/classes/ZoraAuctionHouse.md)
- [`ZoraModuleManager`](../../zoramodulemanager/classes/ZoraModuleManager.md)

## Type Parameters

• **ContractNames** *extends* `string`

• **TAbi** *extends* `Abi` \| readonly `unknown`[]

## Constructors

### new BaseContract()

> **new BaseContract**\<`ContractNames`, `TAbi`\>(`client`, `chainId`, `abi`, `contractAddressBookName`, `addressBook`, `contractAddress`?): [`BaseContract`](BaseContract.md)\<`ContractNames`, `TAbi`\>

#### Parameters

• **client**: `ClientType`

• **chainId**: `SupportedChainIds`

• **abi**: `TAbi`

• **contractAddressBookName**: `ContractNames`

• **addressBook**: [`AddressBook`](../../addresses/type-aliases/AddressBook.md)\<`ContractNames`\>

• **contractAddress?**: \`0x$\{string\}\`

#### Returns

[`BaseContract`](BaseContract.md)\<`ContractNames`, `TAbi`\>

#### Defined in

[src/basecontract.ts:59](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/basecontract.ts#L59)

## Properties

### chain

> **chain**: `Chain`

#### Defined in

[src/basecontract.ts:44](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/basecontract.ts#L44)

***

### chainId

> **chainId**: `SupportedChainIds`

#### Defined in

[src/basecontract.ts:43](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/basecontract.ts#L43)

***

### client

> **client**: `ClientType`

#### Defined in

[src/basecontract.ts:46](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/basecontract.ts#L46)

***

### contract

> **contract**: `GetContractReturnType`\<`TAbi`, `ClientType`, \`0x$\{string\}\`\>

#### Defined in

[src/basecontract.ts:47](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/basecontract.ts#L47)

***

### contractAddress

> **contractAddress**: \`0x$\{string\}\`

#### Defined in

[src/basecontract.ts:45](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/basecontract.ts#L45)

***

### readOnly

> **readOnly**: `boolean`

#### Defined in

[src/basecontract.ts:48](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/basecontract.ts#L48)

## Methods

### encodeFunctionData()

> `protected` **encodeFunctionData**(`functionName`, `args`): \`0x$\{string\}\`

#### Parameters

• **functionName**: keyof `TAbi` & `string`

• **args**: `unknown`[]

#### Returns

\`0x$\{string\}\`

#### Defined in

[src/basecontract.ts:123](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/basecontract.ts#L123)

***

### ensureNotReadOnly()

> `protected` **ensureNotReadOnly**(): `asserts this is BaseContract<ContractNames, TAbi> & Object`

#### Returns

`asserts this is BaseContract<ContractNames, TAbi> & Object`

#### Defined in

[src/basecontract.ts:103](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/basecontract.ts#L103)

***

### getAccount()

> `protected` **getAccount**(): `Account`

#### Returns

`Account`

#### Defined in

[src/basecontract.ts:112](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/basecontract.ts#L112)

***

### getAccountPublic()

> **getAccountPublic**(): `Account`

#### Returns

`Account`

#### Defined in

[src/basecontract.ts:134](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/basecontract.ts#L134)
