[**@catalogworks/cdk-viem**](../../README.md) • **Docs**

***

[@catalogworks/cdk-viem](../../modules.md) / [zoramedia](../README.md) / ZoraMedia

# Class: ZoraMedia

## Constructors

### new ZoraMedia()

> **new ZoraMedia**(`signerOrProvider`, `chainId`, `mediaContract`?, `marketContract`?): [`ZoraMedia`](ZoraMedia.md)

#### Parameters

• **signerOrProvider**: `object` \| `object` \| `object`

• **chainId**: `1` \| `5` \| `1337`

• **mediaContract?**: \`0x$\{string\}\`

• **marketContract?**: \`0x$\{string\}\`

#### Returns

[`ZoraMedia`](ZoraMedia.md)

#### Defined in

[src/zoramedia.ts:37](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoramedia.ts#L37)

## Properties

### marketContract

> **marketContract**: [`BaseContract`](../../basecontract/classes/BaseContract.md)\<[`AllZoraContractNames`](../../addresses/type-aliases/AllZoraContractNames.md), readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`]\>

#### Defined in

[src/zoramedia.ts:34](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoramedia.ts#L34)

***

### mediaContract

> **mediaContract**: [`BaseContract`](../../basecontract/classes/BaseContract.md)\<[`AllZoraContractNames`](../../addresses/type-aliases/AllZoraContractNames.md), readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`]\>

#### Defined in

[src/zoramedia.ts:33](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoramedia.ts#L33)

## Methods

### acceptBid()

> **acceptBid**(`tokenId`, `bid`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"acceptBid"`\>\>

#### Parameters

• **tokenId**: `bigint`

• **bid**

• **bid.amount**: `bigint`

• **bid.bidder**: `string`

• **bid.currency**: `string`

• **bid.recipient**: `string`

• **bid.sellOnShare**: `bigint`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"acceptBid"`\>\>

#### Defined in

[src/zoramedia.ts:592](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoramedia.ts#L592)

***

### approve()

> **approve**(`to`, `tokenId`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"approve"`\>\>

#### Parameters

• **to**: `string`

• **tokenId**: `bigint`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"approve"`\>\>

#### Defined in

[src/zoramedia.ts:751](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoramedia.ts#L751)

***

### burn()

> **burn**(`tokenId`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"burn"`\>\>

#### Parameters

• **tokenId**: `bigint`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"burn"`\>\>

#### Defined in

[src/zoramedia.ts:713](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoramedia.ts#L713)

***

### fetchApproved()

> **fetchApproved**(`tokenId`): `Promise`\<`string`\>

#### Parameters

• **tokenId**: `bigint`

#### Returns

`Promise`\<`string`\>

#### Defined in

[src/zoramedia.ts:156](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoramedia.ts#L156)

***

### fetchBalanceOf()

> **fetchBalanceOf**(`owner`): `Promise`\<`bigint`\>

#### Parameters

• **owner**: `string`

#### Returns

`Promise`\<`bigint`\>

#### Defined in

[src/zoramedia.ts:130](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoramedia.ts#L130)

***

### fetchContentHash()

> **fetchContentHash**(`tokenId`): `Promise`\<`string`\>

#### Parameters

• **tokenId**: `bigint`

#### Returns

`Promise`\<`string`\>

#### Defined in

[src/zoramedia.ts:64](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoramedia.ts#L64)

***

### fetchContentURI()

> **fetchContentURI**(`tokenId`): `Promise`\<`string`\>

#### Parameters

• **tokenId**: `bigint`

#### Returns

`Promise`\<`string`\>

#### Defined in

[src/zoramedia.ts:72](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoramedia.ts#L72)

***

### fetchCreator()

> **fetchCreator**(`tokenId`): `Promise`\<`string`\>

#### Parameters

• **tokenId**: `bigint`

#### Returns

`Promise`\<`string`\>

#### Defined in

[src/zoramedia.ts:80](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoramedia.ts#L80)

***

### fetchCurrentAsk()

> **fetchCurrentAsk**(`tokenId`): `Promise`\<`object`\>

#### Parameters

• **tokenId**: `bigint`

#### Returns

`Promise`\<`object`\>

##### amount

> **amount**: `bigint`

##### currency

> **currency**: \`0x$\{string\}\`

#### Defined in

[src/zoramedia.ts:92](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoramedia.ts#L92)

***

### fetchCurrentBidForBidder()

> **fetchCurrentBidForBidder**(`tokenId`, `bidder`): `Promise`\<`object`\>

#### Parameters

• **tokenId**: `bigint`

• **bidder**: `string`

#### Returns

`Promise`\<`object`\>

##### amount

> **amount**: `bigint`

##### bidder

> **bidder**: \`0x$\{string\}\`

##### currency

> **currency**: \`0x$\{string\}\`

##### recipient

> **recipient**: \`0x$\{string\}\`

##### sellOnShare

> **sellOnShare**: `object`

##### sellOnShare.value

> **value**: `bigint`

#### Defined in

[src/zoramedia.ts:98](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoramedia.ts#L98)

***

### fetchCurrentBidShares()

> **fetchCurrentBidShares**(`tokenId`): `Promise`\<`object`\>

#### Parameters

• **tokenId**: `bigint`

#### Returns

`Promise`\<`object`\>

##### creator

> **creator**: `object`

##### creator.value

> **value**: `bigint`

##### owner

> **owner**: `object`

##### owner.value

> **value**: `bigint`

##### prevOwner

> **prevOwner**: `object`

##### prevOwner.value

> **value**: `bigint`

#### Defined in

[src/zoramedia.ts:84](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoramedia.ts#L84)

***

### fetchIsApprovedForAll()

> **fetchIsApprovedForAll**(`owner`, `operator`): `Promise`\<`boolean`\>

#### Parameters

• **owner**: `string`

• **operator**: `string`

#### Returns

`Promise`\<`boolean`\>

#### Defined in

[src/zoramedia.ts:160](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoramedia.ts#L160)

***

### fetchMediaByIndex()

> **fetchMediaByIndex**(`index`): `Promise`\<`bigint`\>

#### Parameters

• **index**: `bigint`

#### Returns

`Promise`\<`bigint`\>

#### Defined in

[src/zoramedia.ts:152](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoramedia.ts#L152)

***

### fetchMediaOfOwnerByIndex()

> **fetchMediaOfOwnerByIndex**(`owner`, `index`): `Promise`\<`bigint`\>

#### Parameters

• **owner**: `string`

• **index**: `bigint`

#### Returns

`Promise`\<`bigint`\>

#### Defined in

[src/zoramedia.ts:138](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoramedia.ts#L138)

***

### fetchMetadataHash()

> **fetchMetadataHash**(`tokenId`): `Promise`\<`string`\>

#### Parameters

• **tokenId**: `bigint`

#### Returns

`Promise`\<`string`\>

#### Defined in

[src/zoramedia.ts:68](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoramedia.ts#L68)

***

### fetchMetadataURI()

> **fetchMetadataURI**(`tokenId`): `Promise`\<`string`\>

#### Parameters

• **tokenId**: `bigint`

#### Returns

`Promise`\<`string`\>

#### Defined in

[src/zoramedia.ts:76](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoramedia.ts#L76)

***

### fetchMintWithSigNonce()

> **fetchMintWithSigNonce**(`address`): `Promise`\<`bigint`\>

#### Parameters

• **address**: `string`

#### Returns

`Promise`\<`bigint`\>

#### Defined in

[src/zoramedia.ts:124](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoramedia.ts#L124)

***

### fetchOwnerOf()

> **fetchOwnerOf**(`tokenId`): `Promise`\<`string`\>

#### Parameters

• **tokenId**: `bigint`

#### Returns

`Promise`\<`string`\>

#### Defined in

[src/zoramedia.ts:134](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoramedia.ts#L134)

***

### fetchPermitNonce()

> **fetchPermitNonce**(`address`, `tokenId`): `Promise`\<`bigint`\>

#### Parameters

• **address**: `string`

• **tokenId**: `bigint`

#### Returns

`Promise`\<`bigint`\>

#### Defined in

[src/zoramedia.ts:114](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoramedia.ts#L114)

***

### fetchTotalMedia()

> **fetchTotalMedia**(): `Promise`\<`bigint`\>

#### Returns

`Promise`\<`bigint`\>

#### Defined in

[src/zoramedia.ts:148](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoramedia.ts#L148)

***

### isValidAsk()

> **isValidAsk**(`tokenId`, `ask`): `Promise`\<`boolean`\>

#### Parameters

• **tokenId**: `bigint`

• **ask**

• **ask.amount**: `bigint`

• **ask.currency**: \`0x$\{string\}\`

• **ask.sellOnShare**: `bigint`

#### Returns

`Promise`\<`boolean`\>

#### Defined in

[src/zoramedia.ts:192](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoramedia.ts#L192)

***

### isValidBid()

> **isValidBid**(`tokenId`, `bid`): `Promise`\<`boolean`\>

#### Parameters

• **tokenId**: `bigint`

• **bid**

• **bid.amount**: `bigint`

• **bid.bidder**: `string`

• **bid.currency**: `string`

• **bid.recipient**: `string`

• **bid.sellOnShare**: `bigint`

#### Returns

`Promise`\<`boolean`\>

#### Defined in

[src/zoramedia.ts:170](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoramedia.ts#L170)

***

### mint()

> **mint**(`mediaData`, `bidShares`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"mint"`\>\>

#### Parameters

• **mediaData**

• **mediaData.contentHash**: `string`

• **mediaData.metadataHash**: `string`

• **mediaData.metadataURI**: `string`

• **mediaData.tokenURI**: `string`

• **bidShares**

• **bidShares.creator**: `bigint`

• **bidShares.owner**: `bigint`

• **bidShares.prevOwner**: `bigint`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"mint"`\>\>

#### Defined in

[src/zoramedia.ts:291](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoramedia.ts#L291)

***

### removeAsk()

> **removeAsk**(`tokenId`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"removeAsk"`\>\>

#### Parameters

• **tokenId**: `bigint`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"removeAsk"`\>\>

#### Defined in

[src/zoramedia.ts:514](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoramedia.ts#L514)

***

### removeBid()

> **removeBid**(`tokenId`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"removeBid"`\>\>

#### Parameters

• **tokenId**: `bigint`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"removeBid"`\>\>

#### Defined in

[src/zoramedia.ts:552](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoramedia.ts#L552)

***

### revokeApproval()

> **revokeApproval**(`tokenId`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"revokeApproval"`\>\>

#### Parameters

• **tokenId**: `bigint`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"revokeApproval"`\>\>

#### Defined in

[src/zoramedia.ts:674](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoramedia.ts#L674)

***

### safeTransferFrom()

> **safeTransferFrom**(`from`, `to`, `tokenId`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"safeTransferFrom"`\>\>

#### Parameters

• **from**: `string`

• **to**: `string`

• **tokenId**: `bigint`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"safeTransferFrom"`\>\>

#### Defined in

[src/zoramedia.ts:882](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoramedia.ts#L882)

***

### setApprovalForAll()

> **setApprovalForAll**(`operator`, `approved`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setApprovalForAll"`\>\>

#### Parameters

• **operator**: `string`

• **approved**: `boolean`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setApprovalForAll"`\>\>

#### Defined in

[src/zoramedia.ts:794](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoramedia.ts#L794)

***

### setAsk()

> **setAsk**(`tokenId`, `ask`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setAsk"`\>\>

#### Parameters

• **tokenId**: `bigint`

• **ask**

• **ask.amount**: `bigint`

• **ask.currency**: \`0x$\{string\}\`

• **ask.sellOnShare**: `bigint`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setAsk"`\>\>

#### Defined in

[src/zoramedia.ts:399](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoramedia.ts#L399)

***

### setBid()

> **setBid**(`tokenId`, `bid`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setBid"`\>\>

#### Parameters

• **tokenId**: `bigint`

• **bid**

• **bid.amount**: `bigint`

• **bid.bidder**: `string`

• **bid.currency**: `string`

• **bid.recipient**: `string`

• **bid.sellOnShare**

• **bid.sellOnShare.value**: `bigint`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"setBid"`\>\>

#### Defined in

[src/zoramedia.ts:440](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoramedia.ts#L440)

***

### transferFrom()

> **transferFrom**(`from`, `to`, `tokenId`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"transferFrom"`\>\>

#### Parameters

• **from**: `string`

• **to**: `string`

• **tokenId**: `bigint`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"transferFrom"`\>\>

#### Defined in

[src/zoramedia.ts:839](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoramedia.ts#L839)

***

### updateContentURI()

> **updateContentURI**(`tokenId`, `tokenURI`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"updateTokenURI"`\>\>

#### Parameters

• **tokenId**: `bigint`

• **tokenURI**: `string`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"updateTokenURI"`\>\>

#### Defined in

[src/zoramedia.ts:201](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoramedia.ts#L201)

***

### updateMetadataURI()

> **updateMetadataURI**(`tokenId`, `metadataURI`): `Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"updateTokenMetadataURI"`\>\>

#### Parameters

• **tokenId**: `bigint`

• **metadataURI**: `string`

#### Returns

`Promise`\<`ContractWriteReturnType`\<readonly [`object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`, `object`], `"updateTokenMetadataURI"`\>\>

#### Defined in

[src/zoramedia.ts:245](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/zoramedia.ts#L245)
