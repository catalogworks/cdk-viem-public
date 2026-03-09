// CATALOG COSIGN UTILITIES

import {
  type EncodeFunctionDataParameters,
  encodeAbiParameters,
  encodeFunctionData,
  encodePacked,
  keccak256,
} from "viem";
import type { Abi, SignTypedDataParameters } from "viem";
import { catalogCosignsContract as CatalogCosignABI } from "./abi/catalogcosignsabi";
import type {
  WriteableFunctionNames,
  WriteableFunctionArgsFor,
} from "./types/contracttypes.js";

import type { CosignMethodParams } from "./types/cosignutiltypes.js";

type CosignABIType = typeof CatalogCosignABI;

type ExtractAbiFunctionNames<TAbi extends Abi> = Extract<
  TAbi[number],
  { type: "function" }
>["name"];

type CosignFunctionName = ExtractAbiFunctionNames<CosignABIType>;

export type CosignWriteFunctionArgs<
  TFunctionName extends WriteableFunctionNames<CosignABIType>,
> = WriteableFunctionArgsFor<CosignABIType, TFunctionName>;

export type CosignWriteFunctionNames = WriteableFunctionNames<CosignABIType>;

const cosignFunctionNameMapping = {
  uri: "fetchURI",
  tokenInfo: "fetchTokenInfo",
  tokenInfoByRecord: "fetchTokenInfoByRecord",
  contractName: "fetchContractName",
  contractURI: "fetchContractURI",
  tokenPrice: "fetchTokenPrice",
  platformFee: "fetchPlatformFee",
  platformFeeRecipient: "fetchPlatformFeeRecipient",
  artistFee: "fetchArtistFee",
  getTokenId: "fetchTokenId",
  getL1Details: "fetchL1Details",
  authPermissions: "fetchAuthPermission",
  owner: "fetchContractOwner",
  referralRewards: "fetchReferralFeePercentageForToken",
  contractMetadata: "fetchContractMetadata",
  balanceOf: "fetchBalanceOf",
  mintTokenAdmin: "mintTokenAdmin",
  purchaseToken: "purchaseToken",
  purchaseTokenForRecipient: "purchaseTokenForRecipient",
  setReferralReward: "setTokenReferralRewardPercentage",
  setupToken: "setupToken",
  updateTokenURI: "updateTokenURI",
  updateTokenArtistPayoutAddress: "updateTokenArtistPayoutAddress",
  updateContractURI: "updateContractURI",
  setFees: "setFees",
  setPlatformFeeRecipient: "setPlatformFeeRecipient",
  setAdminPermission: "setAdminPermission",
  setTokenPrice: "setTokenPrice",
  withdraw: "withdrawFunds",
  multicall: "multicall",
} as const;

type CosignFunctionNameMapping = typeof cosignFunctionNameMapping;

type IncludedCosignFunctionNames = keyof CosignFunctionNameMapping;

type CosignWriteMethodParamsMap = {
  [K in IncludedCosignFunctionNames]: CosignFunctionNameMapping[K] extends keyof CosignMethodParams
    ? CosignMethodParams[CosignFunctionNameMapping[K]]
    : CosignFunctionNameMapping[K] extends readonly (keyof CosignMethodParams)[]
      ? CosignMethodParams[CosignFunctionNameMapping[K][number]]
      : never;
};

/**
 * Utility function to get the encoded function call for a cosign contract function
 * @param inputFunctionName input function name
 * @param inputs input function arguments
 * @returns abi encoded function call
 */
export function getCosignEncodedFunctionCall(
  inputFunctionName: CosignFunctionName,
  inputs: EncodeFunctionDataParameters<
    CosignABIType,
    typeof inputFunctionName
  >["args"],
): `0x${string}` {
  return encodeFunctionData({
    abi: CatalogCosignABI,
    functionName: inputFunctionName,
    args: inputs,
  });
}

/**
 * Utility function to get formatted type safe function input data for engine calls
 * @param functionName input function name (Cosign Functions)
 * @param args input function arguments
 * @returns formatted function data object
 */
export function getCosignFunctionDataForEngine<
  TFunctionName extends keyof CosignWriteMethodParamsMap,
>(
  functionName: TFunctionName,
  args: CosignWriteMethodParamsMap[TFunctionName],
) {
  return {
    functionName,
    args: Array.isArray(args) ? args : Object.values(args),
    abi: CatalogCosignABI,
  } as const;
}
