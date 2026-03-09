[**@catalogworks/cdk-viem**](../../README.md) • **Docs**

***

[@catalogworks/cdk-viem](../../modules.md) / [catalogrelease](../README.md) / CatalogRelease

# Class: CatalogRelease

## Extends

- [`BaseContract`](../../basecontract/classes/BaseContract.md)\<[`AllCatalogContractNames`](../../addresses/type-aliases/AllCatalogContractNames.md), [`CatalogReleaseABIType`](../type-aliases/CatalogReleaseABIType.md)\>

## Constructors

### new CatalogRelease()

> **new CatalogRelease**(`signerOrProvider`, `chainId`, `contractAddress`): [`CatalogRelease`](CatalogRelease.md)

#### Parameters

• **signerOrProvider**: `object` \| `object` \| `object`

• **chainId**: `1337` \| `8453` \| `84532`

• **contractAddress**: \`0x$\{string\}\`

#### Returns

[`CatalogRelease`](CatalogRelease.md)

#### Overrides

[`BaseContract`](../../basecontract/classes/BaseContract.md).[`constructor`](../../basecontract/classes/BaseContract.md#constructors)

#### Defined in

[src/catalogrelease.ts:48](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L48)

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

> **contract**: `GetContractReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `ClientType`, \`0x$\{string\}\`\>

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

### albumMintConfiguration()

> **albumMintConfiguration**(`albumId`): `Promise`\<`object`\>

Get the sales configuration for a given albumId

#### Parameters

• **albumId**: `bigint`

input albumId

#### Returns

`Promise`\<`object`\>

album mint configuration struct

##### albumPrice

> **albumPrice**: `bigint`

##### fundsRecipient

> **fundsRecipient**: \`0x$\{string\}\`

##### tokenIds

> **tokenIds**: readonly `bigint`[]

#### Defined in

[src/catalogrelease.ts:139](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L139)

***

### albumPrice()

> **albumPrice**(`albumId`): `Promise`\<`bigint`\>

Get the price of a given albumId

#### Parameters

• **albumId**: `bigint`

input albumId

#### Returns

`Promise`\<`bigint`\>

the price of the album

#### Defined in

[src/catalogrelease.ts:113](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L113)

***

### balanceOf()

> **balanceOf**(`userAddress`, `tokenId`): `Promise`\<`bigint`\>

Get the ERC1155 balance of a given user address and tokenId

#### Parameters

• **userAddress**: \`0x$\{string\}\`

input user address

• **tokenId**: `bigint`

input tokenId

#### Returns

`Promise`\<`bigint`\>

bigint of the user's balance

#### Defined in

[src/catalogrelease.ts:246](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L246)

***

### contractName()

> **contractName**(): `Promise`\<`string`\>

Get the name of the contract

#### Returns

`Promise`\<`string`\>

string of the contract name

#### Defined in

[src/catalogrelease.ts:87](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L87)

***

### contractURI()

> **contractURI**(): `Promise`\<`string`\>

Get the URI of the contract (metadata)

#### Returns

`Promise`\<`string`\>

string of the contract URI (metadata url)

#### Defined in

[src/catalogrelease.ts:95](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L95)

***

### encodeFunctionData()

> `protected` **encodeFunctionData**(`functionName`, `args`): \`0x$\{string\}\`

#### Parameters

• **functionName**: `"concat"` \| `"indexOf"` \| `"lastIndexOf"` \| `"slice"` \| `"length"` \| `"includes"` \| `"at"` \| `"toLocaleString"` \| `"toString"` \| `"join"` \| `"every"` \| `"some"` \| `"forEach"` \| `"map"` \| `"filter"` \| `"reduce"` \| `"reduceRight"` \| `"find"` \| `"findIndex"` \| `"entries"` \| `"keys"` \| `"values"` \| `"flatMap"` \| `"flat"` \| `"findLast"` \| `"findLastIndex"` \| `"toReversed"` \| `"toSorted"` \| `"toSpliced"` \| `"with"` \| `"0"` \| `"5"` \| `"3"` \| `"4"` \| `"1"` \| `"2"` \| `"6"` \| `"18"` \| `"8"` \| `"9"` \| `"10"` \| `"11"` \| `"32"` \| `"16"` \| `"22"` \| `"7"` \| `"12"` \| `"13"` \| `"14"` \| `"15"` \| `"17"` \| `"19"` \| `"20"` \| `"21"` \| `"23"` \| `"24"` \| `"25"` \| `"26"` \| `"27"` \| `"28"` \| `"29"` \| `"30"` \| `"31"` \| `"40"` \| `"48"` \| `"56"` \| `"64"` \| `"72"` \| `"80"` \| `"88"` \| `"96"` \| `"39"` \| `"38"` \| `"37"` \| `"36"` \| `"35"` \| `"34"` \| `"33"` \| `"62"` \| `"99"` \| `"41"` \| `"42"` \| `"43"` \| `"44"` \| `"45"` \| `"46"` \| `"47"` \| `"49"` \| `"50"` \| `"51"` \| `"52"` \| `"53"` \| `"54"` \| `"55"` \| `"57"` \| `"58"` \| `"59"` \| `"60"` \| `"61"` \| `"63"` \| `"65"` \| `"66"` \| `"67"` \| `"68"` \| `"69"` \| `"70"` \| `"71"` \| `"73"` \| `"74"` \| `"75"` \| `"76"` \| `"77"` \| `"78"` \| `"79"` \| `"81"` \| `"82"` \| `"83"` \| `"84"` \| `"85"` \| `"86"` \| `"87"` \| `"89"` \| `"90"` \| `"91"` \| `"92"` \| `"93"` \| `"94"` \| `"95"` \| `"97"` \| `"98"` \| `"104"` \| `"100"` \| `"101"` \| `"102"` \| `"103"` \| `"105"` \| `"106"` \| `"107"` \| `"108"` \| `"109"`

• **args**: `unknown`[]

#### Returns

\`0x$\{string\}\`

#### Inherited from

[`BaseContract`](../../basecontract/classes/BaseContract.md).[`encodeFunctionData`](../../basecontract/classes/BaseContract.md#encodefunctiondata)

#### Defined in

[src/basecontract.ts:123](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/basecontract.ts#L123)

***

### ensureNotReadOnly()

> `protected` **ensureNotReadOnly**(): `asserts this is BaseContract<AllCatalogContractNames, readonly [Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object]> & Object`

#### Returns

`asserts this is BaseContract<AllCatalogContractNames, readonly [Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object]> & Object`

#### Inherited from

[`BaseContract`](../../basecontract/classes/BaseContract.md).[`ensureNotReadOnly`](../../basecontract/classes/BaseContract.md#ensurenotreadonly)

#### Defined in

[src/basecontract.ts:103](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/basecontract.ts#L103)

***

### fetchEncodedFunctionCall()

> **fetchEncodedFunctionCall**(`inputFunctionName`, `inputs`): `Promise`\<\`0x$\{string\}\`\>

Fetch the encoded function call for a given function name and inputs

#### Parameters

• **inputFunctionName**: `"name"` \| `"multicall"` \| `"owner"` \| `"implementation"` \| `"balanceOf"` \| `"initialize"` \| `"isApprovedForAll"` \| `"proxiableUUID"` \| `"renounceOwnership"` \| `"royaltyInfo"` \| `"safeTransferFrom"` \| `"setApprovalForAll"` \| `"supportsInterface"` \| `"transferOwnership"` \| `"upgradeToAndCall"` \| `"tokenPrice"` \| `"CONTRACT_BASE_ID"` \| `"UPGRADE_INTERFACE_VERSION"` \| `"acceptOwnership"` \| `"balanceOfBatch"` \| `"contractMetadata"` \| `"contractURI"` \| `"mintTokenAdmin"` \| `"pendingOwner"` \| `"safeBatchTransferFrom"` \| `"setReferralReward"` \| `"uri"` \| `"setupToken"` \| `"tokenInfo"` \| `"updateContractURI"` \| `"updateTokenURI"` \| `"withdraw"` \| `"AUTH_SCOPE_ARTIST"` \| `"AUTH_SCOPE_MANAGER"` \| `"AUTH_SCOPE_OWNER"` \| `"MINT_CONTROLLER_CONTRACT"` \| `"albumMintConfiguration"` \| `"albumPrice"` \| `"contractPermissions"` \| `"eip712Domain"` \| `"getDomainSeparator"` \| `"hasContractAuthScope"` \| `"hasTokenAuthScope"` \| `"lzPurchaseTokenWithValue"` \| `"purchaseAlbumWithValue"` \| `"purchaseTokenWithValue"` \| `"referralReward"` \| `"removeContractAuthScope"` \| `"removeSingleContractAuthScope"` \| `"removeSingleTokenAuthScope"` \| `"removeTokenAuthScope"` \| `"setAlbumMintConfiguration"` \| `"setContractAuthScope"` \| `"setTokenAuthScope"` \| `"setTokenMintConfiguration"` \| `"tokenCount"` \| `"tokenMintConfiguration"` \| `"tokenPermissions"` \| `"updatePayoutAddressForTokenOrAlbum"`

function name

• **inputs**: `undefined` \| readonly [] \| readonly [\`0x$\{string\}\`, `bigint`] \| readonly [\`0x$\{string\}\`] \| readonly [\`0x$\{string\}\`, `bigint`, `bigint`, \`0x$\{string\}\`] \| readonly [`bigint`] \| readonly [`string`] \| readonly [`bigint`, `bigint`] \| readonly [\`0x$\{string\}\`, `boolean`] \| readonly [`bigint`, \`0x$\{string\}\`] \| readonly [`bigint`, `string`] \| readonly [\`0x$\{string\}\`, \`0x$\{string\}\`] \| readonly [`boolean`] \| readonly [\`0x$\{string\}\`, \`0x$\{string\}\`, `bigint`, `bigint`, \`0x$\{string\}\`] \| readonly [readonly \`0x$\{string\}\`[], readonly `bigint`[]] \| readonly [`bigint`, \`0x$\{string\}\`, `bigint`] \| readonly [\`0x$\{string\}\`, \`0x$\{string\}\`, `string`, `string`, readonly \`0x$\{string\}\`[]] \| readonly [\`0x$\{string\}\`, \`0x$\{string\}\`, readonly \`0x$\{string\}\`[]] \| readonly [\`0x$\{string\}\`, \`0x$\{string\}\`, \`0x$\{string\}\`, `bigint`, `bigint`, \`0x$\{string\}\`, \`0x$\{string\}\`] \| readonly [\`0x$\{string\}\`, \`0x$\{string\}\`, \`0x$\{string\}\`] \| readonly [readonly \`0x$\{string\}\`[]] \| readonly [\`0x$\{string\}\`, `bigint`, `bigint`, \`0x$\{string\}\`, \`0x$\{string\}\`] \| readonly [\`0x$\{string\}\`, `bigint`, `bigint`, `bigint`, \`0x$\{string\}\`, \`0x$\{string\}\`] \| readonly [\`0x$\{string\}\`, \`0x$\{string\}\`, readonly `bigint`[], readonly `bigint`[], \`0x$\{string\}\`] \| readonly [`object`] \| readonly [`bigint`, `object`] \| readonly [`object`] \| readonly [`bigint`, \`0x$\{string\}\`, `boolean`]

abi inputs for the function

#### Returns

`Promise`\<\`0x$\{string\}\`\>

Promise encoded function call

#### Defined in

[src/catalogrelease.ts:256](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L256)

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

### getContractPermissionScope()

> **getContractPermissionScope**(`userAddress`): `Promise`\<`bigint`\>

Get the contract permission scope for a given user address

#### Parameters

• **userAddress**: \`0x$\{string\}\`

input user address

#### Returns

`Promise`\<`bigint`\>

contract permission scope

#### Defined in

[src/catalogrelease.ts:174](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L174)

***

### getDomainSeparator()

> **getDomainSeparator**(): `Promise`\<\`0x$\{string\}\`\>

Get the EIP712 domain separator for the contract

#### Returns

`Promise`\<\`0x$\{string\}\`\>

EIP712 domain separator

#### Defined in

[src/catalogrelease.ts:212](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L212)

***

### getEIP712Domain()

> **getEIP712Domain**(): `Promise`\<readonly [\`0x$\{string\}\`, `string`, `string`, `bigint`, \`0x$\{string\}\`, \`0x$\{string\}\`, readonly `bigint`[]]\>

Get the EIP712 domain for the contract

#### Returns

`Promise`\<readonly [\`0x$\{string\}\`, `string`, `string`, `bigint`, \`0x$\{string\}\`, \`0x$\{string\}\`, readonly `bigint`[]]\>

string of the EIP712 domain

#### Defined in

[src/catalogrelease.ts:228](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L228)

***

### getMintControllerContract()

> **getMintControllerContract**(): `Promise`\<\`0x$\{string\}\`\>

Get the mint controller contract address

#### Returns

`Promise`\<\`0x$\{string\}\`\>

mint controller contract address

#### Defined in

[src/catalogrelease.ts:220](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L220)

***

### getTokenCount()

> **getTokenCount**(): `Promise`\<`bigint`\>

Get the current tokenId count for the contract

#### Returns

`Promise`\<`bigint`\>

bigint of the current tokenId count

#### Defined in

[src/catalogrelease.ts:236](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L236)

***

### getTokenPermissionScope()

> **getTokenPermissionScope**(`userAddress`, `tokenId`): `Promise`\<`bigint`\>

Get the token permission scope for a given user address and tokenId

#### Parameters

• **userAddress**: \`0x$\{string\}\`

input user address

• **tokenId**: `bigint`

input tokenId

#### Returns

`Promise`\<`bigint`\>

token permission scope

#### Defined in

[src/catalogrelease.ts:184](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L184)

***

### hasContractAuthScope()

> **hasContractAuthScope**(`userAddress`, `scope`): `Promise`\<`boolean`\>

Check if an address has a given contract permission scope

#### Parameters

• **userAddress**: \`0x$\{string\}\`

input user address

• **scope**: [`CatalogReleaseAuthScope`](../../types/enumerations/CatalogReleaseAuthScope.md)

input auth scope

#### Returns

`Promise`\<`boolean`\>

boolean indicating if the user has the given scope

#### Defined in

[src/catalogrelease.ts:197](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L197)

***

### implementationAddress()

> **implementationAddress**(): `Promise`\<`string`\>

Get the proxied implementation address of the contract

#### Returns

`Promise`\<`string`\>

proxied implementation address

#### Defined in

[src/catalogrelease.ts:157](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L157)

***

### lazyPurchaseTokenWithValue()

> **lazyPurchaseTokenWithValue**(`encodedStruct`, `signature`, `recipientAddress`, `amount`, `value`, `referral0`?, `referral1`?): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"lzPurchaseTokenWithValue"`\>\>

Lazy purchase a token with signed token setup data and input amount + value

#### Parameters

• **encodedStruct**: \`0x$\{string\}\`

the encoded data struct for the signature

• **signature**: \`0x$\{string\}\`

the signature for the encoded data struct

• **recipientAddress**: \`0x$\{string\}\`

the recipient address for the token

• **amount**: `bigint`

the amount of tokens to mint

• **value**: `bigint`

the value of the purchase (1e6)

• **referral0?**: \`0x$\{string\}\`

optional referral address 0

• **referral1?**: \`0x$\{string\}\`

optional referral address 1

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"lzPurchaseTokenWithValue"`\>\>

Promise transaction object

#### Defined in

[src/catalogrelease.ts:1781](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L1781)

***

### mintTokenAdmin()

> **mintTokenAdmin**(`recipientAddress`, `tokenId`, `amount`, `additionalCalldata`?): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"mintTokenAdmin"`\>\>

Mint a token without payment from a privileged admin account

#### Parameters

• **recipientAddress**: \`0x$\{string\}\`

token recipient address

• **tokenId**: `bigint`

token id to mint

• **amount**: `bigint`

amount of tokens to mint

• **additionalCalldata?**: \`0x$\{string\}\`

optional additional calldata for the mint

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"mintTokenAdmin"`\>\>

Promise transaction object

#### Defined in

[src/catalogrelease.ts:288](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L288)

***

### mintTokenAdminWithSignature()

> **mintTokenAdminWithSignature**(`encodedStruct`, `signature`, `signerAddress`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"mintTokenAdmin"`\>\>

Mint a given token with a signature from a privileged admin account

#### Parameters

• **encodedStruct**: \`0x$\{string\}\`

the encoded data struct for the signature

• **signature**: \`0x$\{string\}\`

the signature for the encoded data struct

• **signerAddress**: \`0x$\{string\}\`

the signer address for the signature

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"mintTokenAdmin"`\>\>

Promise transaction object

#### Defined in

[src/catalogrelease.ts:416](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L416)

***

### multicall()

> **multicall**(`calls`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"multicall"`\>\>

Multicall method for batched contract calls

#### Parameters

• **calls**: \`0x$\{string\}\`[]

array of calldata

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"multicall"`\>\>

Promise transaction object

#### Defined in

[src/catalogrelease.ts:2313](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L2313)

***

### owner()

> **owner**(): `Promise`\<`string`\>

Get the owner address of the contract

#### Returns

`Promise`\<`string`\>

owner address

#### Defined in

[src/catalogrelease.ts:165](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L165)

***

### purchaseAlbumWithValue()

> **purchaseAlbumWithValue**(`recipientAddress`, `albumId`, `value`, `referral0`?, `referral1`?): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"purchaseAlbumWithValue"`\>\>

Purchase an album with a given albumId and value (must be greater than or equal to the album price)

#### Parameters

• **recipientAddress**: \`0x$\{string\}\`

the recipient address of the album

• **albumId**: `bigint`

the album id to purchase

• **value**: `bigint`

the monetary value to purchase the album (must be greater than or equal to the album price)

• **referral0?**: \`0x$\{string\}\`

optional referral address 1

• **referral1?**: \`0x$\{string\}\`

optional referral address 2

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"purchaseAlbumWithValue"`\>\>

Promise transaction object

#### Defined in

[src/catalogrelease.ts:538](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L538)

***

### purchaseTokenWithValue()

> **purchaseTokenWithValue**(`recipientAddress`, `tokenId`, `amount`, `value`, `referral0`?, `referral1`?): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"purchaseTokenWithValue"`\>\>

Purchase a token with a given tokenId, amount and value

#### Parameters

• **recipientAddress**: \`0x$\{string\}\`

the recipient address of the token

• **tokenId**: `bigint`

the token id to purchase

• **amount**: `bigint`

the amount of tokens to purchase

• **value**: `bigint`

the monetary value to purchase the token (must be greater than or equal to the token price)

• **referral0?**: \`0x$\{string\}\`

optional referral address 1

• **referral1?**: \`0x$\{string\}\`

optional referral address 2

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"purchaseTokenWithValue"`\>\>

Promise transaction object

#### Defined in

[src/catalogrelease.ts:471](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L471)

***

### referralReward()

> **referralReward**(): `Promise`\<`boolean`\>

Get the referral reward status of the contract

#### Returns

`Promise`\<`boolean`\>

boolean value indicating if referral rewards are enabled or not

#### Defined in

[src/catalogrelease.ts:121](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L121)

***

### removeContractAuthScope()

> **removeContractAuthScope**(`permittedUser`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"removeContractAuthScope"`\>\>

Removes all contract level auth scopes for a given user

#### Parameters

• **permittedUser**: \`0x$\{string\}\`

the user to remove the scopes for

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"removeContractAuthScope"`\>\>

Promise transaction object

#### Defined in

[src/catalogrelease.ts:2098](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L2098)

***

### removeSingleContractAuthScope()

> **removeSingleContractAuthScope**(`permittedUser`, `scope`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"removeSingleContractAuthScope"`\>\>

Removes a single contract level auth scope for a given user

#### Parameters

• **permittedUser**: \`0x$\{string\}\`

the user to remove the scope for

• **scope**: [`CatalogReleaseAuthScope`](../../types/enumerations/CatalogReleaseAuthScope.md)

the auth scope to remove

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"removeSingleContractAuthScope"`\>\>

Promise transaction object

#### Defined in

[src/catalogrelease.ts:2202](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L2202)

***

### removeSingleTokenAuthScope()

> **removeSingleTokenAuthScope**(`tokenId`, `permittedUser`, `scope`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"removeSingleTokenAuthScope"`\>\>

Removes a single token level auth scope for a given user and tokenId

#### Parameters

• **tokenId**: `bigint`

the token id to remove the scope for

• **permittedUser**: \`0x$\{string\}\`

the user to remove the scope for

• **scope**: [`CatalogReleaseAuthScope`](../../types/enumerations/CatalogReleaseAuthScope.md)

the auth scope to remove

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"removeSingleTokenAuthScope"`\>\>

Promise transaction object

#### Defined in

[src/catalogrelease.ts:2260](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L2260)

***

### removeTokenAuthScope()

> **removeTokenAuthScope**(`tokenId`, `permittedUser`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"removeTokenAuthScope"`\>\>

Removes all token level auth scopes for a given user and tokenId

#### Parameters

• **tokenId**: `bigint`

the token id to remove the scopes for

• **permittedUser**: \`0x$\{string\}\`

the user to remove the scopes for

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"removeTokenAuthScope"`\>\>

Promise transaction object

#### Defined in

[src/catalogrelease.ts:2150](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L2150)

***

### royaltyInfo()

> **royaltyInfo**(`tokenId`, `salePrice`): `Promise`\<readonly [\`0x$\{string\}\`, `bigint`]\>

Get the royalty info for a given tokenId and sale price (ERC-2981)

#### Parameters

• **tokenId**: `bigint`

• **salePrice**: `bigint`

#### Returns

`Promise`\<readonly [\`0x$\{string\}\`, `bigint`]\>

royalty address and amount

#### Defined in

[src/catalogrelease.ts:149](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L149)

***

### safeTransferFrom()

> **safeTransferFrom**(`from`, `to`, `tokenId`, `amount`, `additionalCalldata`?): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"safeTransferFrom"`\>\>

ERC1155 safeTransferFrom

#### Parameters

• **from**: \`0x$\{string\}\`

the adddress to transfer from

• **to**: \`0x$\{string\}\`

the address to transfer to

• **tokenId**: `bigint`

the token id to transfer

• **amount**: `bigint`

the amount to transfer

• **additionalCalldata?**: \`0x$\{string\}\`

optional additional calldata for the transfer

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"safeTransferFrom"`\>\>

Promise transaction object

#### Defined in

[src/catalogrelease.ts:1919](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L1919)

***

### setAlbumMintConfiguration()

> **setAlbumMintConfiguration**(`albumPrice`, `fundsRecipient`, `tokenIds`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setAlbumMintConfiguration"`\>\>

Set the mint configuration for a given albumId

#### Parameters

• **albumPrice**: `bigint`

input album price (1e6)

• **fundsRecipient**: \`0x$\{string\}\`

the sales fund recipient address

• **tokenIds**: `bigint`[]

array of tokenIds in the album

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setAlbumMintConfiguration"`\>\>

Promise transaction object

#### Defined in

[src/catalogrelease.ts:930](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L930)

***

### setAlbumMintConfigurationWithSignature()

> **setAlbumMintConfigurationWithSignature**(`encodedStruct`, `signature`, `signerAddress`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setAlbumMintConfiguration"`\>\>

Set the mint configuration for a given albumId with a signature from a privileged admin account

#### Parameters

• **encodedStruct**: \`0x$\{string\}\`

the encoded data struct for the signature

• **signature**: \`0x$\{string\}\`

the signature for the encoded data struct

• **signerAddress**: \`0x$\{string\}\`

the signer address for the signature

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setAlbumMintConfiguration"`\>\>

Promise transaction object

#### Defined in

[src/catalogrelease.ts:1041](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L1041)

***

### setContractAuthScope()

> **setContractAuthScope**(`permittedUser`, `scope`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setContractAuthScope"`\>\>

Set the contract auth scope for a given user

#### Parameters

• **permittedUser**: \`0x$\{string\}\`

the user to set the scope for

• **scope**: [`CatalogReleaseAuthScope`](../../types/enumerations/CatalogReleaseAuthScope.md)

the auth scope to set

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setContractAuthScope"`\>\>

Promise transaction object

#### Defined in

[src/catalogrelease.ts:1993](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L1993)

***

### setReferralReward()

> **setReferralReward**(`reward`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setReferralReward"`\>\>

Enable or disable referral rewards for the contract

#### Parameters

• **reward**: `boolean`

boolean value to enable or disable referral rewards

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setReferralReward"`\>\>

Promise transaction object

#### Defined in

[src/catalogrelease.ts:602](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L602)

***

### setReferralRewardWithSignature()

> **setReferralRewardWithSignature**(`encodedStruct`, `signature`, `signerAddress`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setReferralReward"`\>\>

Set referral rewards with a signature from a privileged admin account

#### Parameters

• **encodedStruct**: \`0x$\{string\}\`

the encoded data struct for the signature

• **signature**: \`0x$\{string\}\`

the signature for the encoded data struct

• **signerAddress**: \`0x$\{string\}\`

the signer address for the signature

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setReferralReward"`\>\>

Promise transaction object

#### Defined in

[src/catalogrelease.ts:692](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L692)

***

### setTokenAuthScope()

> **setTokenAuthScope**(`tokenId`, `permittedUser`, `scope`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setTokenAuthScope"`\>\>

Set the token auth scope for a given tokenId and user

#### Parameters

• **tokenId**: `bigint`

the token id to set the scope for

• **permittedUser**: \`0x$\{string\}\`

the user to set the scope for

• **scope**: [`CatalogReleaseAuthScope`](../../types/enumerations/CatalogReleaseAuthScope.md)

the auth scope to set

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setTokenAuthScope"`\>\>

Promise transaction object

#### Defined in

[src/catalogrelease.ts:2046](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L2046)

***

### setTokenMintConfiguration()

> **setTokenMintConfiguration**(`tokenId`, `mintConfig`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setTokenMintConfiguration"`\>\>

Set the mint configuration for a given tokenId

#### Parameters

• **tokenId**: `bigint`

input tokenId

• **mintConfig**

input mint configuration struct

• **mintConfig.fundsRecipient**: \`0x$\{string\}\`

• **mintConfig.pricePerToken**: `bigint`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setTokenMintConfiguration"`\>\>

Promise transaction object

#### Defined in

[src/catalogrelease.ts:747](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L747)

***

### setTokenMintConfigurationWithSignature()

> **setTokenMintConfigurationWithSignature**(`encodedStruct`, `signature`, `signerAddress`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setTokenMintConfiguration"`\>\>

Set the mint configuration for a given tokenId with a signature from a privileged admin account

#### Parameters

• **encodedStruct**: \`0x$\{string\}\`

the encoded data struct for the signature

• **signature**: \`0x$\{string\}\`

the signature for the encoded data struct

• **signerAddress**: \`0x$\{string\}\`

the signer address for the signature

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setTokenMintConfiguration"`\>\>

Promise transaction object

#### Defined in

[src/catalogrelease.ts:873](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L873)

***

### setupToken()

> **setupToken**(`inputTokenConfig`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setupToken"`\>\>

Setup a new token with the given configuration

#### Parameters

• **inputTokenConfig**

input token configuration struct

• **inputTokenConfig.artistAddress**: \`0x$\{string\}\`

• **inputTokenConfig.artistPayoutAddress**: \`0x$\{string\}\`

• **inputTokenConfig.contentHash**: \`0x$\{string\}\`

• **inputTokenConfig.tokenPrice**: `bigint`

• **inputTokenConfig.uri**: `string`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setupToken"`\>\>

Promise transaction object

#### Defined in

[src/catalogrelease.ts:1096](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L1096)

***

### signForMintTokenAdmin()

> **signForMintTokenAdmin**(`recipientAddress`, `tokenId`, `amount`, `nonce`, `additionalCalldata`?): `Promise`\<`object`\>

Sign typed data for signature based mintTokenAdmin

#### Parameters

• **recipientAddress**: \`0x$\{string\}\`

the recipient address of the token

• **tokenId**: `bigint`

the token id to mint

• **amount**: `bigint`

the amount of tokens to mint

• **nonce**: `bigint`

the nonce for the signature

• **additionalCalldata?**: \`0x$\{string\}\`

optional additional calldata for the mint

#### Returns

`Promise`\<`object`\>

Promise signature and encoded struct

##### encodedStruct

> **encodedStruct**: \`0x$\{string\}\` = `abiEncoded`

##### signature

> **signature**: \`0x$\{string\}\`

#### Defined in

[src/catalogrelease.ts:360](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L360)

***

### signForSetAlbumMintConfiguration()

> **signForSetAlbumMintConfiguration**(`albumPrice`, `fundsRecipient`, `tokenIds`, `nonce`): `Promise`\<`object`\>

Sign typed data for signature based setAlbumMintConfiguration

#### Parameters

• **albumPrice**: `bigint`

input album price (1e6)

• **fundsRecipient**: \`0x$\{string\}\`

the sales fund recipient address

• **tokenIds**: `bigint`[]

array of tokenIds in the album

• **nonce**: `bigint`

the nonce for the signature

#### Returns

`Promise`\<`object`\>

Promise signature and encoded struct

##### encodedStruct

> **encodedStruct**: \`0x$\{string\}\` = `abiEncoded`

##### signature

> **signature**: \`0x$\{string\}\`

#### Defined in

[src/catalogrelease.ts:987](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L987)

***

### signForSetReferralReward()

> **signForSetReferralReward**(`rewardEnabled`, `nonce`): `Promise`\<`object`\>

Sign typed data for signature based setReferralReward

#### Parameters

• **rewardEnabled**: `boolean`

boolean value to enable or disable referral rewards

• **nonce**: `bigint`

the nonce for the signature

#### Returns

`Promise`\<`object`\>

Promise signature and encoded struct

##### encodedStruct

> **encodedStruct**: \`0x$\{string\}\` = `abiEncoded`

##### signature

> **signature**: \`0x$\{string\}\`

#### Defined in

[src/catalogrelease.ts:649](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L649)

***

### signForSetTokenMintConfiguration()

> **signForSetTokenMintConfiguration**(`tokenId`, `mintConfig`, `nonce`): `Promise`\<`object`\>

Sign typed data for signature based setTokenMintConfiguration

#### Parameters

• **tokenId**: `bigint`

input tokenId

• **mintConfig**

input mint configuration struct

• **mintConfig.fundsRecipient**: \`0x$\{string\}\`

• **mintConfig.pricePerToken**: `bigint`

• **nonce**: `bigint`

the nonce for the signature

#### Returns

`Promise`\<`object`\>

Promise signature and encoded struct

##### encodedStruct

> **encodedStruct**: \`0x$\{string\}\` = `abiEncoded`

##### signature

> **signature**: \`0x$\{string\}\`

#### Defined in

[src/catalogrelease.ts:820](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L820)

***

### signForSetupToken()

> **signForSetupToken**(`inputTokenConfig`, `nonce`): `Promise`\<`object`\>

Sign typed data for signature based setupToken

#### Parameters

• **inputTokenConfig**

input token configuration struct

• **inputTokenConfig.artistAddress**: \`0x$\{string\}\`

• **inputTokenConfig.artistPayoutAddress**: \`0x$\{string\}\`

• **inputTokenConfig.contentHash**: \`0x$\{string\}\`

• **inputTokenConfig.tokenPrice**: `bigint`

• **inputTokenConfig.uri**: `string`

• **nonce**: `bigint`

the nonce for the signature

#### Returns

`Promise`\<`object`\>

Promise signature and encoded struct

##### encodedStruct

> **encodedStruct**: \`0x$\{string\}\` = `abiEncoded`

##### signature

> **signature**: \`0x$\{string\}\`

#### Defined in

[src/catalogrelease.ts:1177](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L1177)

***

### signForUpdateAlbumArtistPayoutAddress()

> **signForUpdateAlbumArtistPayoutAddress**(`albumId`, `newPayoutAddress`, `nonce`): `Promise`\<`object`\>

Sign typed data for signature based updateAlbumArtistPayoutAddress

#### Parameters

• **albumId**: `bigint`

the album id to update

• **newPayoutAddress**: \`0x$\{string\}\`

the new payout address

• **nonce**: `bigint`

the nonce for the signature

#### Returns

`Promise`\<`object`\>

Promise signature and encoded struct

##### encodedStruct

> **encodedStruct**: \`0x$\{string\}\` = `abiEncoded`

##### signature

> **signature**: \`0x$\{string\}\`

#### Defined in

[src/catalogrelease.ts:1623](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L1623)

***

### signForUpdateTokenArtistPayoutAddress()

> **signForUpdateTokenArtistPayoutAddress**(`tokenId`, `newPayoutAddress`, `nonce`): `Promise`\<`object`\>

Sign typed data for signature based updateTokenArtistPayoutAddress

#### Parameters

• **tokenId**: `bigint`

the token id to update

• **newPayoutAddress**: \`0x$\{string\}\`

the new payout address

• **nonce**: `bigint`

the nonce for the signature

#### Returns

`Promise`\<`object`\>

Promise signature and encoded struct

##### encodedStruct

> **encodedStruct**: \`0x$\{string\}\` = `abiEncoded`

##### signature

> **signature**: \`0x$\{string\}\`

#### Defined in

[src/catalogrelease.ts:1453](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L1453)

***

### signForUpdateTokenURI()

> **signForUpdateTokenURI**(`tokenId`, `uri`, `nonce`): `Promise`\<`object`\>

Sign typed data for signature based updateTokenURI

#### Parameters

• **tokenId**: `bigint`

input tokenId

• **uri**: `string`

input uri

• **nonce**: `bigint`

the nonce for the signature

#### Returns

`Promise`\<`object`\>

Promise signature and encoded struct

##### encodedStruct

> **encodedStruct**: \`0x$\{string\}\` = `abiEncoded`

##### signature

> **signature**: \`0x$\{string\}\`

#### Defined in

[src/catalogrelease.ts:1291](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L1291)

***

### tokenInfo()

> **tokenInfo**(`tokenId`): `Promise`\<`object`\>

Get the token info struct for a given tokenId

#### Parameters

• **tokenId**: `bigint`

#### Returns

`Promise`\<`object`\>

token info struct

##### artist

> **artist**: \`0x$\{string\}\`

##### contentHash

> **contentHash**: \`0x$\{string\}\`

##### uri

> **uri**: `object`

##### uri.arweaveURI

> **arweaveURI**: \`0x$\{string\}\`

##### uri.normal

> **normal**: `string`

#### Defined in

[src/catalogrelease.ts:79](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L79)

***

### tokenMintConfiguration()

> **tokenMintConfiguration**(`tokenId`): `Promise`\<`object`\>

Get the sales configuration for a given tokenId

#### Parameters

• **tokenId**: `bigint`

input tokenId

#### Returns

`Promise`\<`object`\>

mint configuration struct

##### fundsRecipient

> **fundsRecipient**: \`0x$\{string\}\`

##### pricePerToken

> **pricePerToken**: `bigint`

#### Defined in

[src/catalogrelease.ts:130](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L130)

***

### tokenPrice()

> **tokenPrice**(`tokenId`): `Promise`\<`bigint`\>

Get the token price for a given tokenId (in 1e6 decimals)

#### Parameters

• **tokenId**: `bigint`

input tokenId

#### Returns

`Promise`\<`bigint`\>

token price of the tokenId

#### Defined in

[src/catalogrelease.ts:104](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L104)

***

### tokenURI()

> **tokenURI**(`tokenId`): `Promise`\<`string`\>

Get the uri for a given tokenId

#### Parameters

• **tokenId**: `bigint`

input tokenId

#### Returns

`Promise`\<`string`\>

URI string

#### Defined in

[src/catalogrelease.ts:70](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L70)

***

### updateAlbumArtistPayoutAddress()

> **updateAlbumArtistPayoutAddress**(`albumId`, `newPayoutAddress`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"updatePayoutAddressForTokenOrAlbum"`\>\>

Update the album artist payout address for a given albumId

#### Parameters

• **albumId**: `bigint`

input albumId

• **newPayoutAddress**: \`0x$\{string\}\`

input new payout address

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"updatePayoutAddressForTokenOrAlbum"`\>\>

Promise transaction object

#### Defined in

[src/catalogrelease.ts:1564](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L1564)

***

### updateAlbumArtistPayoutAddressWithSignature()

> **updateAlbumArtistPayoutAddressWithSignature**(`encodedStruct`, `signature`, `signerAddress`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"updatePayoutAddressForTokenOrAlbum"`\>\>

Update the album artist payout address for a given albumId with a signature from a privileged admin account

#### Parameters

• **encodedStruct**: \`0x$\{string\}\`

the encoded data struct for the signature

• **signature**: \`0x$\{string\}\`

the signature for the encoded data struct

• **signerAddress**: \`0x$\{string\}\`

the signer address for the signature

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"updatePayoutAddressForTokenOrAlbum"`\>\>

Promise transaction object

#### Defined in

[src/catalogrelease.ts:1673](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L1673)

***

### updateContractURI()

> **updateContractURI**(`uri`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"updateContractURI"`\>\>

Update the contract URI

#### Parameters

• **uri**: `string`

input uri

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"updateContractURI"`\>\>

Promise transaction object

#### Defined in

[src/catalogrelease.ts:1731](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L1731)

***

### updateTokenArtistPayoutAddress()

> **updateTokenArtistPayoutAddress**(`tokenId`, `newPayoutAddress`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"updatePayoutAddressForTokenOrAlbum"`\>\>

Update the token artist payout address for a given tokenId

#### Parameters

• **tokenId**: `bigint`

input tokenId

• **newPayoutAddress**: \`0x$\{string\}\`

input new payout address

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"updatePayoutAddressForTokenOrAlbum"`\>\>

Promise transaction object

#### Defined in

[src/catalogrelease.ts:1394](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L1394)

***

### updateTokenArtistPayoutAddressWithSignature()

> **updateTokenArtistPayoutAddressWithSignature**(`encodedStruct`, `signature`, `signerAddress`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"updatePayoutAddressForTokenOrAlbum"`\>\>

Update the token artist payout address for a given tokenId with a signature from a privileged admin account

#### Parameters

• **encodedStruct**: \`0x$\{string\}\`

the encoded data struct for the signature

• **signature**: \`0x$\{string\}\`

the signature for the encoded data struct

• **signerAddress**: \`0x$\{string\}\`

the signer address for the signature

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"updatePayoutAddressForTokenOrAlbum"`\>\>

Promise transaction object

#### Defined in

[src/catalogrelease.ts:1503](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L1503)

***

### updateTokenURI()

> **updateTokenURI**(`tokenId`, `uri`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"updateTokenURI"`\>\>

Update the token URI for a given tokenId

#### Parameters

• **tokenId**: `bigint`

input tokenId

• **uri**: `string`

input uri

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"updateTokenURI"`\>\>

Promise transaction object

#### Defined in

[src/catalogrelease.ts:1243](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L1243)

***

### updateTokenURIWithSignature()

> **updateTokenURIWithSignature**(`encodedStruct`, `signature`, `signerAddress`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"updateTokenURI"`\>\>

Update the token URI for a given tokenId with a signature from a privileged admin account

#### Parameters

• **encodedStruct**: \`0x$\{string\}\`

the encoded data struct for the signature

• **signature**: \`0x$\{string\}\`

the signature for the encoded data struct

• **signerAddress**: \`0x$\{string\}\`

the signer address for the signature

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"updateTokenURI"`\>\>

Promise transaction object

#### Defined in

[src/catalogrelease.ts:1341](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L1341)

***

### withdrawFundsFromContract()

> **withdrawFundsFromContract**(`recipientAddress`, `tokenAddress`?): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"withdraw"`\>\>

Withdraw funds mistakenly sent to the contract

#### Parameters

• **recipientAddress**: \`0x$\{string\}\`

the recipient address for the funds

• **tokenAddress?**: \`0x$\{string\}\`

optional token address to withdraw (ERC20)

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"withdraw"`\>\>

Promise transaction object

#### Defined in

[src/catalogrelease.ts:1862](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogrelease.ts#L1862)
