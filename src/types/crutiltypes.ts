import type { CatalogReleaseFactory } from "../catalogreleasefactory.js";
import type { CatalogRelease } from "../catalogrelease.js";
import type { MethodParameters } from "./basetypes.js";

export type CRFactoryMethodParams = {
  getDeterministicTokenContractAddress: MethodParameters<
    CatalogReleaseFactory["getDeterministicTokenContractAddress"]
  >;
  deployCR1155WithCalls: MethodParameters<
    CatalogReleaseFactory["deployCR1155WithCalls"]
  >;
  deployCR1155WithCallsDeterministic: MethodParameters<
    CatalogReleaseFactory["deployCR1155WithCallsDeterministic"]
  >;
  deployCR1155WithCallsDeterministicSignature: MethodParameters<
    CatalogReleaseFactory["deployCR1155WithCallsDeterministicSignature"]
  >;
};

export type CRMethodParams = {
  tokenURI: MethodParameters<CatalogRelease["tokenURI"]>;
  tokenInfo: MethodParameters<CatalogRelease["tokenInfo"]>;
  tokenPrice: MethodParameters<CatalogRelease["tokenPrice"]>;
  albumPrice: MethodParameters<CatalogRelease["albumPrice"]>;
  tokenMintConfiguration: MethodParameters<
    CatalogRelease["tokenMintConfiguration"]
  >;
  albumMintConfiguration: MethodParameters<
    CatalogRelease["albumMintConfiguration"]
  >;
  royaltyInfo: MethodParameters<CatalogRelease["royaltyInfo"]>;
  getContractPermissionScope: MethodParameters<
    CatalogRelease["getContractPermissionScope"]
  >;
  getTokenPermissionScope: MethodParameters<
    CatalogRelease["getTokenPermissionScope"]
  >;
  hasContractAuthScope: MethodParameters<
    CatalogRelease["hasContractAuthScope"]
  >;
  balanceOf: MethodParameters<CatalogRelease["balanceOf"]>;
  mintTokenAdmin: MethodParameters<CatalogRelease["mintTokenAdmin"]>;
  mintTokenAdminWithSignature: MethodParameters<
    CatalogRelease["mintTokenAdminWithSignature"]
  >;
  purchaseTokenWithValue: MethodParameters<
    CatalogRelease["purchaseTokenWithValue"]
  >;
  purchaseAlbumWithValue: MethodParameters<
    CatalogRelease["purchaseAlbumWithValue"]
  >;
  setReferralReward: MethodParameters<CatalogRelease["setReferralReward"]>;
  setReferralRewardWithSignature: MethodParameters<
    CatalogRelease["setReferralRewardWithSignature"]
  >;
  setTokenMintConfiguration: MethodParameters<
    CatalogRelease["setTokenMintConfiguration"]
  >;
  setTokenMintConfigurationWithSignature: MethodParameters<
    CatalogRelease["setTokenMintConfigurationWithSignature"]
  >;
  setAlbumMintConfiguration: MethodParameters<
    CatalogRelease["setAlbumMintConfiguration"]
  >;
  setAlbumMintConfigurationWithSignature: MethodParameters<
    CatalogRelease["setAlbumMintConfigurationWithSignature"]
  >;
  setupToken: MethodParameters<CatalogRelease["setupToken"]>;
  updateTokenURI: MethodParameters<CatalogRelease["updateTokenURI"]>;
  updateTokenURIWithSignature: MethodParameters<
    CatalogRelease["updateTokenURIWithSignature"]
  >;
  updateTokenArtistPayoutAddress: MethodParameters<
    CatalogRelease["updateTokenArtistPayoutAddress"]
  >;
  updateTokenArtistPayoutAddressWithSignature: MethodParameters<
    CatalogRelease["updateTokenArtistPayoutAddressWithSignature"]
  >;
  updateAlbumArtistPayoutAddress: MethodParameters<
    CatalogRelease["updateAlbumArtistPayoutAddress"]
  >;
  updateAlbumArtistPayoutAddressWithSignature: MethodParameters<
    CatalogRelease["updateAlbumArtistPayoutAddressWithSignature"]
  >;
  updateContractURI: MethodParameters<CatalogRelease["updateContractURI"]>;
  lazyPurchaseTokenWithValue: MethodParameters<
    CatalogRelease["lazyPurchaseTokenWithValue"]
  >;
  withdrawFundsFromContract: MethodParameters<
    CatalogRelease["withdrawFundsFromContract"]
  >;
  safeTransferFrom: MethodParameters<CatalogRelease["safeTransferFrom"]>;
  setContractAuthScope: MethodParameters<
    CatalogRelease["setContractAuthScope"]
  >;
  setTokenAuthScope: MethodParameters<CatalogRelease["setTokenAuthScope"]>;
  removeContractAuthScope: MethodParameters<
    CatalogRelease["removeContractAuthScope"]
  >;
  removeTokenAuthScope: MethodParameters<
    CatalogRelease["removeTokenAuthScope"]
  >;
  removeSingleContractAuthScope: MethodParameters<
    CatalogRelease["removeSingleContractAuthScope"]
  >;
  removeSingleTokenAuthScope: MethodParameters<
    CatalogRelease["removeSingleTokenAuthScope"]
  >;
  multicall: MethodParameters<CatalogRelease["multicall"]>;
};
