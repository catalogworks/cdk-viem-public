[**@catalogworks/cdk-viem**](../../README.md) • **Docs**

***

[@catalogworks/cdk-viem](../../modules.md) / [crutils](../README.md) / getCR1155EncodedFunctionCall

# Function: getCR1155EncodedFunctionCall()

> **getCR1155EncodedFunctionCall**(`inputFunctionName`, `inputs`): \`0x$\{string\}\`

Utility function to get an abi.encoded function call for a given function name and inputs, can be used as input calldata for multicall or factory deployment/initialization

## Parameters

• **inputFunctionName**: `"name"` \| `"multicall"` \| `"owner"` \| `"implementation"` \| `"balanceOf"` \| `"initialize"` \| `"isApprovedForAll"` \| `"proxiableUUID"` \| `"renounceOwnership"` \| `"royaltyInfo"` \| `"safeTransferFrom"` \| `"setApprovalForAll"` \| `"supportsInterface"` \| `"transferOwnership"` \| `"upgradeToAndCall"` \| `"tokenPrice"` \| `"CONTRACT_BASE_ID"` \| `"UPGRADE_INTERFACE_VERSION"` \| `"acceptOwnership"` \| `"balanceOfBatch"` \| `"contractMetadata"` \| `"contractURI"` \| `"mintTokenAdmin"` \| `"pendingOwner"` \| `"safeBatchTransferFrom"` \| `"setReferralReward"` \| `"uri"` \| `"setupToken"` \| `"tokenInfo"` \| `"updateContractURI"` \| `"updateTokenURI"` \| `"withdraw"` \| `"AUTH_SCOPE_ARTIST"` \| `"AUTH_SCOPE_MANAGER"` \| `"AUTH_SCOPE_OWNER"` \| `"MINT_CONTROLLER_CONTRACT"` \| `"albumMintConfiguration"` \| `"albumPrice"` \| `"contractPermissions"` \| `"eip712Domain"` \| `"getDomainSeparator"` \| `"hasContractAuthScope"` \| `"hasTokenAuthScope"` \| `"lzPurchaseTokenWithValue"` \| `"purchaseAlbumWithValue"` \| `"purchaseTokenWithValue"` \| `"referralReward"` \| `"removeContractAuthScope"` \| `"removeSingleContractAuthScope"` \| `"removeSingleTokenAuthScope"` \| `"removeTokenAuthScope"` \| `"setAlbumMintConfiguration"` \| `"setContractAuthScope"` \| `"setTokenAuthScope"` \| `"setTokenMintConfiguration"` \| `"tokenCount"` \| `"tokenMintConfiguration"` \| `"tokenPermissions"` \| `"updatePayoutAddressForTokenOrAlbum"`

input function name

• **inputs**: `undefined` \| readonly [] \| readonly [\`0x$\{string\}\`, `bigint`] \| readonly [\`0x$\{string\}\`] \| readonly [\`0x$\{string\}\`, `bigint`, `bigint`, \`0x$\{string\}\`] \| readonly [`bigint`] \| readonly [`string`] \| readonly [`bigint`, `bigint`] \| readonly [\`0x$\{string\}\`, `boolean`] \| readonly [`bigint`, \`0x$\{string\}\`] \| readonly [`bigint`, `string`] \| readonly [\`0x$\{string\}\`, \`0x$\{string\}\`] \| readonly [`boolean`] \| readonly [\`0x$\{string\}\`, \`0x$\{string\}\`, `bigint`, `bigint`, \`0x$\{string\}\`] \| readonly [readonly \`0x$\{string\}\`[], readonly `bigint`[]] \| readonly [`bigint`, \`0x$\{string\}\`, `bigint`] \| readonly [\`0x$\{string\}\`, \`0x$\{string\}\`, `string`, `string`, readonly \`0x$\{string\}\`[]] \| readonly [\`0x$\{string\}\`, \`0x$\{string\}\`, readonly \`0x$\{string\}\`[]] \| readonly [\`0x$\{string\}\`, \`0x$\{string\}\`, \`0x$\{string\}\`, `bigint`, `bigint`, \`0x$\{string\}\`, \`0x$\{string\}\`] \| readonly [\`0x$\{string\}\`, \`0x$\{string\}\`, \`0x$\{string\}\`] \| readonly [readonly \`0x$\{string\}\`[]] \| readonly [\`0x$\{string\}\`, `bigint`, `bigint`, \`0x$\{string\}\`, \`0x$\{string\}\`] \| readonly [\`0x$\{string\}\`, `bigint`, `bigint`, `bigint`, \`0x$\{string\}\`, \`0x$\{string\}\`] \| readonly [\`0x$\{string\}\`, \`0x$\{string\}\`, readonly `bigint`[], readonly `bigint`[], \`0x$\{string\}\`] \| readonly [`object`] \| readonly [`bigint`, `object`] \| readonly [`object`] \| readonly [`bigint`, \`0x$\{string\}\`, `boolean`]

input function arguments

## Returns

\`0x$\{string\}\`

abi encoded function call

## Defined in

[src/crutils.ts:236](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/crutils.ts#L236)
