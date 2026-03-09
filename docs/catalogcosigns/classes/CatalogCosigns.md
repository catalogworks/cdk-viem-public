[**@catalogworks/cdk-viem**](../../README.md) • **Docs**

***

[@catalogworks/cdk-viem](../../modules.md) / [catalogcosigns](../README.md) / CatalogCosigns

# Class: CatalogCosigns

## Extends

- [`BaseContract`](../../basecontract/classes/BaseContract.md)\<[`AllCatalogContractNames`](../../addresses/type-aliases/AllCatalogContractNames.md), [`CatalogCosignsABIType`](../type-aliases/CatalogCosignsABIType.md)\>

## Constructors

### new CatalogCosigns()

> **new CatalogCosigns**(`signerOrProvider`, `chainId`, `contractAddress`?): [`CatalogCosigns`](CatalogCosigns.md)

#### Parameters

• **signerOrProvider**: `object` \| `object` \| `object`

• **chainId**: `1337` \| `8453` \| `84532`

• **contractAddress?**: \`0x$\{string\}\`

#### Returns

[`CatalogCosigns`](CatalogCosigns.md)

#### Overrides

[`BaseContract`](../../basecontract/classes/BaseContract.md).[`constructor`](../../basecontract/classes/BaseContract.md#constructors)

#### Defined in

[src/catalogcosigns.ts:35](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogcosigns.ts#L35)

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

> **contract**: `GetContractReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `ClientType`, \`0x$\{string\}\`\>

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

### cosignToken()

> **cosignToken**: (`value`, `tokenId`, `amount`, `referrer0`, `referrer1`) => `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"purchaseToken"`\>\>

Purchases a token.

#### Parameters

• **value**: `bigint`

The amount of ETH to send as the tx value.

• **tokenId**: `bigint`

The ID of the token.

• **amount**: `bigint`

The amount of tokens to purchase.

• **referrer0**: \`0x$\{string\}\`

The address of the referrer.

• **referrer1**: \`0x$\{string\}\`

The address of the secondary referrer.

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"purchaseToken"`\>\>

A promise that resolves when the token has been purchased.

#### Defined in

[src/catalogcosigns.ts:993](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogcosigns.ts#L993)

***

### readOnly

> **readOnly**: `boolean`

#### Inherited from

[`BaseContract`](../../basecontract/classes/BaseContract.md).[`readOnly`](../../basecontract/classes/BaseContract.md#readonly)

#### Defined in

[src/basecontract.ts:48](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/basecontract.ts#L48)

***

### setupCosignToken()

> **setupCosignToken**: (`inputTokenData`, `referralRewardPercentage`) => `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setupToken"`\>\>

Initiates storage for a cosign token.

#### Parameters

• **inputTokenData**

The data for the token.

• **inputTokenData.artist**: \`0x$\{string\}\`

• **inputTokenData.artistPayoutAddress**: \`0x$\{string\}\`

• **inputTokenData.contentHash**: \`0x$\{string\}\`

• **inputTokenData.l1ContractAddress**: \`0x$\{string\}\`

• **inputTokenData.l1TokenId**: `bigint`

• **inputTokenData.uri**: `string`

• **referralRewardPercentage**: `bigint`

The referral reward percentage for the token.

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setupToken"`\>\>

A promise that resolves when the token has been set up.

#### Defined in

[src/catalogcosigns.ts:995](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogcosigns.ts#L995)

***

### withdraw()

> **withdraw**: () => `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"withdraw"`\>\>

Withdraws funds from the contract.

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"withdraw"`\>\>

A promise that resolves when the funds have been withdrawn.

#### Defined in

[src/catalogcosigns.ts:994](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogcosigns.ts#L994)

## Methods

### encodeFunctionData()

> `protected` **encodeFunctionData**(`functionName`, `args`): \`0x$\{string\}\`

#### Parameters

• **functionName**: `"concat"` \| `"indexOf"` \| `"lastIndexOf"` \| `"slice"` \| `"length"` \| `"includes"` \| `"at"` \| `"toLocaleString"` \| `"toString"` \| `"join"` \| `"every"` \| `"some"` \| `"forEach"` \| `"map"` \| `"filter"` \| `"reduce"` \| `"reduceRight"` \| `"find"` \| `"findIndex"` \| `"entries"` \| `"keys"` \| `"values"` \| `"flatMap"` \| `"flat"` \| `"findLast"` \| `"findLastIndex"` \| `"toReversed"` \| `"toSorted"` \| `"toSpliced"` \| `"with"` \| `"0"` \| `"5"` \| `"3"` \| `"4"` \| `"1"` \| `"2"` \| `"6"` \| `"18"` \| `"8"` \| `"9"` \| `"10"` \| `"11"` \| `"32"` \| `"16"` \| `"22"` \| `"7"` \| `"12"` \| `"13"` \| `"14"` \| `"15"` \| `"17"` \| `"19"` \| `"20"` \| `"21"` \| `"23"` \| `"24"` \| `"25"` \| `"26"` \| `"27"` \| `"28"` \| `"29"` \| `"30"` \| `"31"` \| `"40"` \| `"48"` \| `"56"` \| `"64"` \| `"72"` \| `"80"` \| `"88"` \| `"39"` \| `"38"` \| `"37"` \| `"36"` \| `"35"` \| `"34"` \| `"33"` \| `"62"` \| `"41"` \| `"42"` \| `"43"` \| `"44"` \| `"45"` \| `"46"` \| `"47"` \| `"49"` \| `"50"` \| `"51"` \| `"52"` \| `"53"` \| `"54"` \| `"55"` \| `"57"` \| `"58"` \| `"59"` \| `"60"` \| `"61"` \| `"63"` \| `"65"` \| `"66"` \| `"67"` \| `"68"` \| `"69"` \| `"70"` \| `"71"` \| `"73"` \| `"74"` \| `"75"` \| `"76"` \| `"77"` \| `"78"` \| `"79"` \| `"81"` \| `"82"` \| `"83"` \| `"84"` \| `"85"` \| `"86"` \| `"87"` \| `"89"` \| `"90"` \| `"91"` \| `"92"`

• **args**: `unknown`[]

#### Returns

\`0x$\{string\}\`

#### Inherited from

[`BaseContract`](../../basecontract/classes/BaseContract.md).[`encodeFunctionData`](../../basecontract/classes/BaseContract.md#encodefunctiondata)

#### Defined in

[src/basecontract.ts:123](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/basecontract.ts#L123)

***

### ensureNotReadOnly()

> `protected` **ensureNotReadOnly**(): `asserts this is BaseContract<AllCatalogContractNames, readonly [Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object]> & Object`

#### Returns

`asserts this is BaseContract<AllCatalogContractNames, readonly [Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object, Object]> & Object`

#### Inherited from

[`BaseContract`](../../basecontract/classes/BaseContract.md).[`ensureNotReadOnly`](../../basecontract/classes/BaseContract.md#ensurenotreadonly)

#### Defined in

[src/basecontract.ts:103](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/basecontract.ts#L103)

***

### fetchArtistFee()

> **fetchArtistFee**(): `Promise`\<`bigint`\>

Fetches the artist fee.

#### Returns

`Promise`\<`bigint`\>

A promise that resolves to the artist fee.

#### Defined in

[src/catalogcosigns.ts:127](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogcosigns.ts#L127)

***

### fetchAuthPermission()

> **fetchAuthPermission**(`inputAddress`): `Promise`\<`bigint`\>

Fetches the authorization permission for a given address.

#### Parameters

• **inputAddress**: \`0x$\{string\}\`

The address to check for authorization permission.

#### Returns

`Promise`\<`bigint`\>

A promise that resolves to the authorization permission of the address.

#### Defined in

[src/catalogcosigns.ts:160](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogcosigns.ts#L160)

***

### fetchBalanceOf()

> **fetchBalanceOf**(`account`, `tokenId`): `Promise`\<`bigint`\>

Fetches the balance of a given account for a given token ID.

#### Parameters

• **account**: \`0x$\{string\}\`

The address of the account.

• **tokenId**: `bigint`

The ID of the token.

#### Returns

`Promise`\<`bigint`\>

A promise that resolves to the balance of the account for the token.

#### Defined in

[src/catalogcosigns.ts:225](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogcosigns.ts#L225)

***

### fetchBalanceOfBatch()

> **fetchBalanceOfBatch**(`accounts`, `tokenIds`): `Promise`\<readonly `bigint`[]\>

Fetches the balances of an input array of accounts for an input array of token IDs.

#### Parameters

• **accounts**: \`0x$\{string\}\`[]

The addresses of the accounts.

• **tokenIds**: `bigint`[]

The IDs of the tokens.

#### Returns

`Promise`\<readonly `bigint`[]\>

A promise that resolves to an array of balances for the accounts.

#### Defined in

[src/catalogcosigns.ts:238](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogcosigns.ts#L238)

***

### fetchContractMetadata()

> **fetchContractMetadata**(): `Promise`\<`string`\>

Fetches the metadata of the contract.

#### Returns

`Promise`\<`string`\>

A promise that resolves to the metadata of the contract.

#### Defined in

[src/catalogcosigns.ts:189](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogcosigns.ts#L189)

***

### fetchContractName()

> **fetchContractName**(): `Promise`\<`string`\>

Fetches the name of the contract.

#### Returns

`Promise`\<`string`\>

A promise that resolves to the name of the contract.

#### Defined in

[src/catalogcosigns.ts:87](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogcosigns.ts#L87)

***

### fetchContractOwner()

> **fetchContractOwner**(): `Promise`\<`string`\>

Fetches the owner of the contract.

#### Returns

`Promise`\<`string`\>

A promise that resolves to the address of the contract owner.

#### Defined in

[src/catalogcosigns.ts:170](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogcosigns.ts#L170)

***

### fetchContractURI()

> **fetchContractURI**(): `Promise`\<`string`\>

Fetches the URI of the contract.

#### Returns

`Promise`\<`string`\>

A promise that resolves to the metadata URI of the contract.

#### Defined in

[src/catalogcosigns.ts:95](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogcosigns.ts#L95)

***

### fetchEncodedFunctionCall()

> **fetchEncodedFunctionCall**(`inputFunctionName`, `inputs`): `Promise`\<\`0x$\{string\}\`\>

Fetches the encoded function call for a given function name and inputs.

#### Parameters

• **inputFunctionName**: `"multicall"` \| `"owner"` \| `"balanceOf"` \| `"initialize"` \| `"isApprovedForAll"` \| `"proxiableUUID"` \| `"renounceOwnership"` \| `"safeTransferFrom"` \| `"setApprovalForAll"` \| `"supportsInterface"` \| `"transferOwnership"` \| `"upgradeToAndCall"` \| `"artistFee"` \| `"platformFee"` \| `"platformFeeRecipient"` \| `"tokenPrice"` \| `"AUTH_ADMIN"` \| `"CONTRACT_BASE_ID"` \| `"UPGRADE_INTERFACE_VERSION"` \| `"acceptOwnership"` \| `"authPermissions"` \| `"balanceOfBatch"` \| `"contractMetadata"` \| `"contractName"` \| `"contractURI"` \| `"getL1Details"` \| `"getTokenId"` \| `"mintTokenAdmin"` \| `"pendingOwner"` \| `"purchaseToken"` \| `"purchaseTokenForRecipient"` \| `"referralRewards"` \| `"safeBatchTransferFrom"` \| `"setAdminPermission"` \| `"setFees"` \| `"setPlatformFeeRecipient"` \| `"setReferralReward"` \| `"setTokenPrice"` \| `"uri"` \| `"setupToken"` \| `"tokenInfo"` \| `"tokenInfoByRecord"` \| `"updateContractURI"` \| `"updateTokenArtistPayoutAddress"` \| `"updateTokenURI"` \| `"withdraw"`

The name of the function.

• **inputs**: `any`[]

The inputs for the function.

#### Returns

`Promise`\<\`0x$\{string\}\`\>

A promise that resolves to the encoded function call.

#### Defined in

[src/catalogcosigns.ts:200](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogcosigns.ts#L200)

***

### fetchL1Details()

> **fetchL1Details**(`tokenId`): `Promise`\<readonly [\`0x$\{string\}\`, `bigint`]\>

Fetches the L1 details for a given token ID.

#### Parameters

• **tokenId**: `bigint`

The ID of the token.

#### Returns

`Promise`\<readonly [\`0x$\{string\}\`, `bigint`]\>

A promise that resolves to the L1 details of the token (contractAddress, tokenId).

#### Defined in

[src/catalogcosigns.ts:149](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogcosigns.ts#L149)

***

### fetchPlatformFee()

> **fetchPlatformFee**(): `Promise`\<`bigint`\>

Fetches the platform fee.

#### Returns

`Promise`\<`bigint`\>

A promise that resolves to the platform fee.

#### Defined in

[src/catalogcosigns.ts:111](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogcosigns.ts#L111)

***

### fetchPlatformFeeRecipient()

> **fetchPlatformFeeRecipient**(): `Promise`\<`string`\>

Fetches the recipient of the platform fee.

#### Returns

`Promise`\<`string`\>

A promise that resolves to the address of the platform fee recipient.

#### Defined in

[src/catalogcosigns.ts:119](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogcosigns.ts#L119)

***

### fetchReferralFeePercentageForToken()

> **fetchReferralFeePercentageForToken**(`tokenId`): `Promise`\<`bigint`\>

Fetches the referral fee percentage for a given token ID.

#### Parameters

• **tokenId**: `bigint`

The ID of the token.

#### Returns

`Promise`\<`bigint`\>

A promise that resolves to the referral fee percentage of the token.

#### Defined in

[src/catalogcosigns.ts:179](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogcosigns.ts#L179)

***

### fetchTokenId()

> **fetchTokenId**(`tokenContract`, `tokenId`): `Promise`\<`bigint`\>

Fetches the token ID for a given token contract and token ID.

#### Parameters

• **tokenContract**: \`0x$\{string\}\`

The contract of the token.

• **tokenId**: `bigint`

The ID of the token.

#### Returns

`Promise`\<`bigint`\>

A promise that resolves to the token ID.

#### Defined in

[src/catalogcosigns.ts:137](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogcosigns.ts#L137)

***

### fetchTokenInfo()

> **fetchTokenInfo**(`tokenId`): `Promise`\<[`CosignTokenInfoOutput`](../../types/type-aliases/CosignTokenInfoOutput.md)\>

Fetches information for a given token ID.

#### Parameters

• **tokenId**: `bigint`

The ID of the token.

#### Returns

`Promise`\<[`CosignTokenInfoOutput`](../../types/type-aliases/CosignTokenInfoOutput.md)\>

A promise that resolves to an object containing the token's information.

#### Defined in

[src/catalogcosigns.ts:66](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogcosigns.ts#L66)

***

### fetchTokenInfoByRecord()

> **fetchTokenInfoByRecord**(`L1ContractAddress`, `L1TokenId`): `Promise`\<[`CosignTokenInfoOutput`](../../types/type-aliases/CosignTokenInfoOutput.md)\>

Fetches information for a given token by its record.

#### Parameters

• **L1ContractAddress**: \`0x$\{string\}\`

The L1 contract address of the token.

• **L1TokenId**: `bigint`

The L1 token ID of the token.

#### Returns

`Promise`\<[`CosignTokenInfoOutput`](../../types/type-aliases/CosignTokenInfoOutput.md)\>

A promise that resolves to an object containing the token's information.

#### Defined in

[src/catalogcosigns.ts:76](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogcosigns.ts#L76)

***

### fetchTokenPrice()

> **fetchTokenPrice**(): `Promise`\<`bigint`\>

Fetches the price of the token.

#### Returns

`Promise`\<`bigint`\>

A promise that resolves to the price of the token.

#### Defined in

[src/catalogcosigns.ts:103](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogcosigns.ts#L103)

***

### fetchURI()

> **fetchURI**(`tokenId`): `Promise`\<`string`\>

Fetches the URI for a given token ID.

#### Parameters

• **tokenId**: `bigint`

The ID of the token.

#### Returns

`Promise`\<`string`\>

A promise that resolves to the URI of the token.

#### Defined in

[src/catalogcosigns.ts:57](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogcosigns.ts#L57)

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

### mintTokenAdmin()

> **mintTokenAdmin**(`artistAddress`, `tokenId`, `amount`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"mintTokenAdmin"`\>\>

Mints a token as an admin.

#### Parameters

• **artistAddress**: \`0x$\{string\}\`

The address of the artist to mint to.

• **tokenId**: `bigint`

The ID of the token.

• **amount**: `bigint`

The amount of tokens to mint.

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"mintTokenAdmin"`\>\>

A promise that resolves when the token has been minted.

#### Defined in

[src/catalogcosigns.ts:254](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogcosigns.ts#L254)

***

### multicall()

> **multicall**(`encodedCalls`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"multicall"`\>\>

Executes a multicall.

#### Parameters

• **encodedCalls**: \`0x$\{string\}\`[]

The encoded calls to make.

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"multicall"`\>\>

A promise that resolves when the multicall has been executed.

#### Defined in

[src/catalogcosigns.ts:955](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogcosigns.ts#L955)

***

### purchaseToken()

> **purchaseToken**(`value`, `tokenId`, `amount`, `referrer0`, `referrer1`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"purchaseToken"`\>\>

Purchases a token.

#### Parameters

• **value**: `bigint`

The amount of ETH to send as the tx value.

• **tokenId**: `bigint`

The ID of the token.

• **amount**: `bigint`

The amount of tokens to purchase.

• **referrer0**: \`0x$\{string\}\`

The address of the referrer.

• **referrer1**: \`0x$\{string\}\`

The address of the secondary referrer.

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"purchaseToken"`\>\>

A promise that resolves when the token has been purchased.

#### Defined in

[src/catalogcosigns.ts:308](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogcosigns.ts#L308)

***

### purchaseTokenForRecipient()

> **purchaseTokenForRecipient**(`value`, `tokenId`, `amount`, `recipient`, `referrer0`, `referrer1`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"purchaseTokenForRecipient"`\>\>

Purchases a token for an input recipient.

#### Parameters

• **value**: `bigint`

The amount of ETH to send as the tx value.

• **tokenId**: `bigint`

The ID of the token.

• **amount**: `bigint`

The amount of tokens to purchase.

• **recipient**: \`0x$\{string\}\`

The address of the recipient.

• **referrer0**: \`0x$\{string\}\`

The address of the referrer.

• **referrer1**: \`0x$\{string\}\`

The address of the secondary referrer.

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"purchaseTokenForRecipient"`\>\>

A promise that resolves when the token has been purchased.

#### Defined in

[src/catalogcosigns.ts:369](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogcosigns.ts#L369)

***

### setAdminPermission()

> **setAdminPermission**(`inputAddress`, `permission`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setAdminPermission"`\>\>

Sets the auth permission for a given address.

#### Parameters

• **inputAddress**: \`0x$\{string\}\`

The address to set the permission for.

• **permission**: `bigint`

The permission to set.

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setAdminPermission"`\>\>

A promise that resolves when the auth permission has been set.

#### Defined in

[src/catalogcosigns.ts:826](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogcosigns.ts#L826)

***

### setFees()

> **setFees**(`artistFee`, `platformFee`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setFees"`\>\>

Updates the contract fee split percentages.

#### Parameters

• **artistFee**: `bigint`

The new artist fee.

• **platformFee**: `bigint`

The new platform fee.

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setFees"`\>\>

A promise that resolves when the contract fee split percentages have been updated.

#### Defined in

[src/catalogcosigns.ts:726](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogcosigns.ts#L726)

***

### setPlatformFeeRecipient()

> **setPlatformFeeRecipient**(`newPlatformFeeRecipient`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setPlatformFeeRecipient"`\>\>

Updates the platform fee recipient address.

#### Parameters

• **newPlatformFeeRecipient**: \`0x$\{string\}\`

The new platform fee recipient address.

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setPlatformFeeRecipient"`\>\>

A promise that resolves when the platform fee recipient has been updated.

#### Defined in

[src/catalogcosigns.ts:774](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogcosigns.ts#L774)

***

### setTokenPrice()

> **setTokenPrice**(`newPrice`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setTokenPrice"`\>\>

Sets the purchase price for cosign tokens.

#### Parameters

• **newPrice**: `bigint`

The new price of the token.

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setTokenPrice"`\>\>

A promise that resolves when the token price has been set.

#### Defined in

[src/catalogcosigns.ts:877](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogcosigns.ts#L877)

***

### setTokenReferralRewardPercentage()

> **setTokenReferralRewardPercentage**(`tokenId`, `percentage`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setReferralReward"`\>\>

Sets the referral reward percentage for a given token.

#### Parameters

• **tokenId**: `bigint`

The ID of the token.

• **percentage**: `bigint`

The percentage of the referral reward.

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setReferralReward"`\>\>

A promise that resolves when the referral reward percentage has been set.

#### Defined in

[src/catalogcosigns.ts:430](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogcosigns.ts#L430)

***

### setupToken()

> **setupToken**(`inputTokenData`, `referralRewardPercentage`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setupToken"`\>\>

Initiates storage for a cosign token.

#### Parameters

• **inputTokenData**

The data for the token.

• **inputTokenData.artist**: \`0x$\{string\}\`

• **inputTokenData.artistPayoutAddress**: \`0x$\{string\}\`

• **inputTokenData.contentHash**: \`0x$\{string\}\`

• **inputTokenData.l1ContractAddress**: \`0x$\{string\}\`

• **inputTokenData.l1TokenId**: `bigint`

• **inputTokenData.uri**: `string`

• **referralRewardPercentage**: `bigint`

The referral reward percentage for the token.

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setupToken"`\>\>

A promise that resolves when the token has been set up.

#### Defined in

[src/catalogcosigns.ts:481](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogcosigns.ts#L481)

***

### updateContractURI()

> **updateContractURI**(`newURI`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"updateContractURI"`\>\>

Updates the contract metadata URI

#### Parameters

• **newURI**: `string`

The new URI for the contract.

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"updateContractURI"`\>\>

A promise that resolves when the contract URI has been updated.

#### Defined in

[src/catalogcosigns.ts:678](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogcosigns.ts#L678)

***

### updateTokenArtistPayoutAddress()

> **updateTokenArtistPayoutAddress**(`tokenId`, `newArtistPayoutAddress`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"updateTokenArtistPayoutAddress"`\>\>

Updates the artist payout address for a given token.

#### Parameters

• **tokenId**: `bigint`

The ID of the token.

• **newArtistPayoutAddress**: \`0x$\{string\}\`

The new artist payout address for the token.

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"updateTokenArtistPayoutAddress"`\>\>

A promise that resolves when the token artist payout address has been updated.

#### Defined in

[src/catalogcosigns.ts:622](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogcosigns.ts#L622)

***

### updateTokenURI()

> **updateTokenURI**(`tokenId`, `newURI`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"updateTokenURI"`\>\>

Updates the URI for a given token.

#### Parameters

• **tokenId**: `bigint`

The ID of the token.

• **newURI**: `string`

The new URI for the token.

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"updateTokenURI"`\>\>

A promise that resolves when the token URI has been updated.

#### Defined in

[src/catalogcosigns.ts:572](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogcosigns.ts#L572)

***

### withdrawFunds()

> **withdrawFunds**(): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"withdraw"`\>\>

Withdraws funds from the contract.

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"withdraw"`\>\>

A promise that resolves when the funds have been withdrawn.

#### Defined in

[src/catalogcosigns.ts:917](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/catalogcosigns.ts#L917)
