import type { CatalogCosigns } from "../catalogcosigns.js";
import type { MethodParameters } from "./basetypes.js";

export type CosignMethodParams = {
  uri: MethodParameters<CatalogCosigns["fetchURI"]>;
  tokenInfo: MethodParameters<CatalogCosigns["fetchTokenInfo"]>;
  tokenInfoByRecord: MethodParameters<CatalogCosigns["fetchTokenInfoByRecord"]>;
  contractName: MethodParameters<CatalogCosigns["fetchContractName"]>;
  contractURI: MethodParameters<CatalogCosigns["fetchContractURI"]>;
  tokenPrice: MethodParameters<CatalogCosigns["fetchTokenPrice"]>;
  platformFee: MethodParameters<CatalogCosigns["fetchPlatformFee"]>;
  platformFeeRecipient: MethodParameters<
    CatalogCosigns["fetchPlatformFeeRecipient"]
  >;
  artistFee: MethodParameters<CatalogCosigns["fetchArtistFee"]>;
  getTokenId: MethodParameters<CatalogCosigns["fetchTokenId"]>;
  getL1Details: MethodParameters<CatalogCosigns["fetchL1Details"]>;
  authPermissions: MethodParameters<CatalogCosigns["fetchAuthPermission"]>;
  owner: MethodParameters<CatalogCosigns["fetchContractOwner"]>;
  referralRewards: MethodParameters<
    CatalogCosigns["fetchReferralFeePercentageForToken"]
  >;
  contractMetadata: MethodParameters<CatalogCosigns["fetchContractMetadata"]>;
  balanceOf: MethodParameters<CatalogCosigns["fetchBalanceOf"]>;
  mintTokenAdmin: MethodParameters<CatalogCosigns["mintTokenAdmin"]>;
  purchaseToken: MethodParameters<CatalogCosigns["purchaseToken"]>;
  purchaseTokenForRecipient: MethodParameters<
    CatalogCosigns["purchaseTokenForRecipient"]
  >;
  setReferralReward: MethodParameters<
    CatalogCosigns["setTokenReferralRewardPercentage"]
  >;
  setupToken: MethodParameters<CatalogCosigns["setupToken"]>;
  updateTokenURI: MethodParameters<CatalogCosigns["updateTokenURI"]>;
  updateTokenArtistPayoutAddress: MethodParameters<
    CatalogCosigns["updateTokenArtistPayoutAddress"]
  >;
  updateContractURI: MethodParameters<CatalogCosigns["updateContractURI"]>;
  setFees: MethodParameters<CatalogCosigns["setFees"]>;
  setPlatformFeeRecipient: MethodParameters<
    CatalogCosigns["setPlatformFeeRecipient"]
  >;
  setAdminPermission: MethodParameters<CatalogCosigns["setAdminPermission"]>;
  setTokenPrice: MethodParameters<CatalogCosigns["setTokenPrice"]>;
  withdraw: MethodParameters<CatalogCosigns["withdrawFunds"]>;
  multicall: MethodParameters<CatalogCosigns["multicall"]>;
};
