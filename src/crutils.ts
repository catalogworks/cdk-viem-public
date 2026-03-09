// CATALOG RELEASE UTILITIES

import {
  type EncodeFunctionDataParameters,
  encodeAbiParameters,
  encodeFunctionData,
  encodePacked,
  keccak256,
} from "viem";
import type { Abi, SignTypedDataParameters } from "viem";
import { catalogReleaseContract as CatalogReleaseABI } from "./abi/catalogreleaseabi.js";
import { catalogReleaseFactoryContract as CatalogReleaseFactoryABI } from "./abi/catalogreleasefactoryabi.js";
import type {
  WriteableFunctionNames,
  WriteableFunctionArgsFor,
} from "./types/contracttypes.js";

import type {
  CRMethodParams,
  CRFactoryMethodParams,
} from "./types/crutiltypes.js";

/**
 * getCR1155SigningTypes
 * @returns CR1155SigningTypes - Viem compatible object for SignTypedData types.
 */
export const getCR1155SigningTypes = () => {
  const types = {
    CR1155MintTokenAdminConfig: [
      { name: "recipient", type: "address" },
      { name: "tokenId", type: "uint256" },
      { name: "amount", type: "uint256" },
      { name: "data", type: "bytes" },
      { name: "nonce", type: "uint256" },
    ],
    CR1155ReferralRewardConfig: [
      { name: "enableReferralRewards", type: "bool" },
      { name: "nonce", type: "uint256" },
    ],
    CR1155UpdateMintConfig: [
      { name: "pricePerToken", type: "uint96" },
      { name: "fundsRecipient", type: "address" },
      { name: "tokenId", type: "uint256" },
      { name: "nonce", type: "uint256" },
    ],
    CR1155TokenConfig: [
      { name: "artist", type: "address" },
      { name: "artistPayoutAddress", type: "address" },
      { name: "contentHash", type: "bytes32" },
      { name: "uri", type: "string" },
      { name: "tokenPrice", type: "uint256" },
      { name: "nonce", type: "uint256" },
    ],
    CR1155SetupConfig: [
      { name: "artist", type: "address" },
      { name: "operator", type: "address" },
      { name: "contractURI", type: "string" },
      { name: "name", type: "string" },
      { name: "nonce", type: "uint256" },
    ],
    CR1155UpdateTokenURIConfig: [
      { name: "tokenId", type: "uint256" },
      { name: "uri", type: "string" },
      { name: "nonce", type: "uint256" },
    ],
    CR1155AlbumConfig: [
      { name: "albumPrice", type: "uint96" },
      { name: "fundsRecipient", type: "address" },
      { name: "tokenIds", type: "uint256[]" },
      { name: "nonce", type: "uint256" },
    ],
    CR1155UpdatePayoutAddressConfig: [
      { name: "newPayoutAddress", type: "address" },
      { name: "isAlbum", type: "bool" },
      { name: "id", type: "uint256" },
      { name: "nonce", type: "uint256" },
    ],
  } as const;
  return types;
};

/**
 * getCR1155SigningDomain
 * @param verifyingContract input CR1155 contract address
 * @param chainId input chainId
 * @returns Viem SignTypedData compatible domain object for CR1155 signing types
 */
export const getCR1155SigningDomain = (
  verifyingContract: `0x${string}`,
  chainId: number,
) => {
  const domain = {
    name: "CRDelegator",
    version: "1",
    chainId: chainId,
    verifyingContract: verifyingContract,
  } as const;
  return domain;
};

type CR1155SigningTypes = ReturnType<typeof getCR1155SigningTypes>;
type CR1155MessageTypes = keyof CR1155SigningTypes;

type TypeMapping = {
  address: `0x${string}`;
  uint256: bigint;
  uint96: bigint;
  bool: boolean;
  bytes: `0x${string}`;
  bytes32: `0x${string}`;
  string: string;
  "uint256[]": bigint[];
};

type MapType<T extends { type: string; name: string }> = T extends {
  type: infer K extends keyof TypeMapping;
}
  ? TypeMapping[K]
  : never;

type GenerateMessageType<
  T extends ReadonlyArray<{ type: string; name: string }>,
> = {
  [K in T[number] as K["name"]]: MapType<K>;
};

type CR1155MessageTypeMap = {
  [K in CR1155MessageTypes]: GenerateMessageType<CR1155SigningTypes[K]>;
};

type CR1155MessageType = {
  [K in CR1155MessageTypes]: {
    type: K;
    message: CR1155MessageTypeMap[K];
  };
}[CR1155MessageTypes];

/**
 * Utility function to get viem compatible SignTypedData parameters with type-safe message data
 * @param verifyingContract input CR1155 contract address
 * @param signingAccount input signing account address
 * @param chainId input chainId
 * @param messageData input message data
 * @returns Viem SignTypedData compatible parameters
 */
export function getCR1155SignTypedDataParameters(
  verifyingContract: `0x${string}`,
  signingAccount: `0x${string}`,
  chainId: number,
  messageData: CR1155MessageType,
): SignTypedDataParameters {
  const domain = getCR1155SigningDomain(verifyingContract, chainId);
  const types = getCR1155SigningTypes();

  return {
    account: signingAccount,
    domain,
    types,
    primaryType: messageData.type,
    message: messageData.message,
  };
}

/**
 * Utility function to get an abi.encoded message data struct for CR1155 signature based functions
 * @param messageData input message data object
 * @returns abi encoded message data struct
 */
export function getEncodedCR1155MessageData(
  messageData: CR1155MessageType,
): `0x${string}` {
  const types = getCR1155SigningTypes();
  const messageType = types[messageData.type];

  // Create the params for the struct
  const params = [
    {
      type: "tuple",
      components: messageType.map(({ name, type }) => ({ name, type })),
    },
  ];

  // Pass the message as a single object in an array
  const values = [messageData.message];

  return encodeAbiParameters(params, values);
}

/**
 * Utility function to get viem compatible SignTypedData parameters with type-safe message data and encoded data
 * @param verifyingContract input CR1155 contract address
 * @param signingAccount input signing account address
 * @param chainId input chainId
 * @param messageData input message data
 * @returns Viem SignTypedData compatible parameters and encoded data
 */
export function getCR1155SignTypedDataParametersAndEncodedData(
  verifyingContract: `0x${string}`,
  signingAccount: `0x${string}`,
  chainId: number,
  messageData: CR1155MessageType,
) {
  const signTypedDataParams = getCR1155SignTypedDataParameters(
    verifyingContract,
    signingAccount,
    chainId,
    messageData,
  );
  const encodedData = getEncodedCR1155MessageData(messageData);
  return { signTypedDataParams, encodedData };
}

/**
 * Utility function to get a deterministic album id for a given set of tokenIds and tokenContract
 * @param tokenContract input token contract address
 * @param tokenIds input tokenIds
 * @returns deterministic album id
 */
export function getCR1155DeterministicAlbumId(
  tokenContract: `0x${string}`,
  tokenIds: bigint[],
): bigint {
  const encodedData = encodePacked(
    ["address", "uint256[]"],
    [tokenContract, tokenIds],
  );
  const hashed = keccak256(encodedData);
  return BigInt(hashed);
}

type CatalogReleaseABIType = typeof CatalogReleaseABI;
type CatalogReleaseFactoryABIType = typeof CatalogReleaseFactoryABI;

type ExtractAbiFunctionNames<TAbi extends Abi> = Extract<
  TAbi[number],
  { type: "function" }
>["name"];

type CRFunctionName = ExtractAbiFunctionNames<CatalogReleaseABIType>;

export type CatalogReleaseWriteFunctionArgs<
  TFunctionName extends WriteableFunctionNames<CatalogReleaseABIType>,
> = WriteableFunctionArgsFor<CatalogReleaseABIType, TFunctionName>;

export type CatalogReleaseFactoryWriteFunctionArgs<
  TFunctionName extends WriteableFunctionNames<CatalogReleaseFactoryABIType>,
> = WriteableFunctionArgsFor<CatalogReleaseFactoryABIType, TFunctionName>;

export type CatalogReleaseWriteFunctionNames =
  WriteableFunctionNames<CatalogReleaseABIType>;

export type CatalogReleaseFactoryWriteFunctionNames =
  WriteableFunctionNames<CatalogReleaseFactoryABIType>;

type ExcludedCRFunctions =
  | "acceptOwnership"
  | "initialize"
  | "renounceOwnership"
  | "safeBatchTransferFrom"
  | "setApprovalForAll"
  | "transferOwnership"
  | "upgradeToAndCall";

type ExcludedCRFactoryFunctions =
  | "initialize"
  | "renounceOwnership"
  | "transferOwnership"
  | "upgradeToAndCall";

const crFunctionNameMapping = {
  lzPurchaseTokenWithValue: "lazyPurchaseTokenWithValue",
  mintTokenAdmin: ["mintTokenAdmin", "mintTokenAdminWithSignature"],
  purchaseTokenWithValue: "purchaseTokenWithValue",
  purchaseAlbumWithValue: "purchaseAlbumWithValue",
  setReferralReward: ["setReferralReward", "setReferralRewardWithSignature"],
  setTokenMintConfiguration: [
    "setTokenMintConfiguration",
    "setTokenMintConfigurationWithSignature",
  ],
  setAlbumMintConfiguration: [
    "setAlbumMintConfiguration",
    "setAlbumMintConfigurationWithSignature",
  ],
  setupToken: "setupToken",
  updateTokenURI: ["updateTokenURI", "updateTokenURIWithSignature"],
  updatePayoutAddressForTokenOrAlbum: [
    "updateTokenArtistPayoutAddress",
    "updateTokenArtistPayoutAddressWithSignature",
    "updateAlbumArtistPayoutAddress",
    "updateAlbumArtistPayoutAddressWithSignature",
  ],
  updateContractURI: "updateContractURI",
  withdraw: "withdrawFundsFromContract",
  safeTransferFrom: "safeTransferFrom",
  setContractAuthScope: "setContractAuthScope",
  setTokenAuthScope: "setTokenAuthScope",
  removeContractAuthScope: "removeContractAuthScope",
  removeTokenAuthScope: "removeTokenAuthScope",
  removeSingleContractAuthScope: "removeSingleContractAuthScope",
  removeSingleTokenAuthScope: "removeSingleTokenAuthScope",
  multicall: "multicall",
} as const;

const crFactoryFunctionNameMapping = {
  deployReleaseContractWithCalls: "deployCR1155WithCalls",
  deployReleaseContractWithCallsDeterministic: [
    "deployCR1155WithCallsDeterministic",
    "deployCR1155WithCallsDeterministicSignature",
  ],
} as const;

type CRFunctionNameMapping = typeof crFunctionNameMapping;
type CRFactoryFunctionNameMapping = typeof crFactoryFunctionNameMapping;

type IncludedCRFunctionNames = Exclude<
  keyof CRFunctionNameMapping,
  ExcludedCRFunctions
>;
type IncludedCRFactoryFunctionNames = Exclude<
  keyof CRFactoryFunctionNameMapping,
  ExcludedCRFactoryFunctions
>;

type CRWriteMethodParamsMap = {
  [K in IncludedCRFunctionNames]: CRFunctionNameMapping[K] extends keyof CRMethodParams
    ? CRMethodParams[CRFunctionNameMapping[K]]
    : CRFunctionNameMapping[K] extends readonly (keyof CRMethodParams)[]
      ? CRMethodParams[CRFunctionNameMapping[K][number]]
      : never;
};

type CRFactoryWriteMethodParamsMap = {
  [K in IncludedCRFactoryFunctionNames]: CRFactoryFunctionNameMapping[K] extends keyof CRFactoryMethodParams
    ? CRFactoryMethodParams[CRFactoryFunctionNameMapping[K]]
    : CRFactoryFunctionNameMapping[K] extends readonly (keyof CRFactoryMethodParams)[]
      ? CRFactoryMethodParams[CRFactoryFunctionNameMapping[K][number]]
      : never;
};

/**
 * Utility function to get an abi.encoded function call for a given function name and inputs, can be used as input calldata for multicall or factory deployment/initialization
 * @param inputFunctionName input function name
 * @param inputs input function arguments
 * @returns abi encoded function call
 */
export function getCR1155EncodedFunctionCall(
  inputFunctionName: CRFunctionName,
  inputs: EncodeFunctionDataParameters<
    CatalogReleaseABIType,
    typeof inputFunctionName
  >["args"],
): `0x${string}` {
  return encodeFunctionData({
    abi: CatalogReleaseABI,
    functionName: inputFunctionName,
    args: inputs,
  });
}

/**
 * Utility function to get formatted type safe function input data for engine calls
 * @param functionName input function name (CR functions)
 * @param args input function arguments (caution: must populate optional arguments)
 * @returns formatted function data object
 */
export function getCR1155FunctionDataForEngine<
  TFunctionName extends keyof CRWriteMethodParamsMap,
>(functionName: TFunctionName, args: CRWriteMethodParamsMap[TFunctionName]) {
  return {
    functionName,
    args: Array.isArray(args) ? args : Object.values(args),
    abi: CatalogReleaseABI,
  } as const;
}

/**
 * Utility function to get formatted type safe function input data for engine calls
 * @param functionName input function name (CR factory functions)
 * @param args input function arguments (caution: must populate optional arguments)
 * @returns formatted function data object
 */
export function getCRFactoryFunctionDataForEngine<
  TFunctionName extends keyof CRFactoryWriteMethodParamsMap,
>(
  functionName: TFunctionName,
  args: CRFactoryWriteMethodParamsMap[TFunctionName],
) {
  return {
    functionName,
    args: Array.isArray(args) ? args : Object.values(args),
    abi: CatalogReleaseFactoryABI,
  } as const;
}
