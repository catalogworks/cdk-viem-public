// types.ts
// Data types to suppot Catalog Contracts

import type { Catalog20210202 } from "./schemas/types/catalog/20210202.d.ts";
import type { Catalog20220000 } from "./schemas/types/catalog/20220000.d.ts";
import type { Catalog20220222 } from "./schemas/types/catalog/20220222.d.ts";
import type { Mnft20220222 } from "./schemas/types/mnft/20220222.d.ts";

// Catalog cNFT Data Type
// @param {string} metadataURI - URI of IPFS hash
// @param {string} contentURI - URI of IPFS hash
// @param {string} creator - Ethereum address of creator
// @param {string} royaltyPayout - Ethereum address of royalty payout
// @param {number} royaltyBPS - bigint of royalty BPS
export type TokenData = {
  metadataURI: string;
  creator: `0x${string}`;
  royaltyPayout: `0x${string}`;
  royaltyBPS: number;
};

// Catalog cNFT Calldata Data Type
// @param {string} contentURI - URI of IPFS hash
// @param {BytesLike} contentHash - SHA256 hash of content
export type ContentData = {
  contentURI: string;
  contentHash: `0x${string}`;
};

// Catalog cNFT Input Proof Type
// @param {BytesLike[]} proof - Bytes32[] merkle proof
export type Proof = { proof: `0x${string}`[] };

// Catalog cNFT Royalty Info Type
// @param {string} receiver - Ethereum address of receiver
// @param {number} royaltyAmount - bigint of amount
export type RoyaltyInfo = {
  receiver: string;
  royaltyAmount: number;
};

// Metadata
export type MetadataLike =
  | Catalog20210202
  | Catalog20220000
  | Mnft20220222
  | Catalog20220222;

// Export schema typing
export type { Catalog20210202 };
export type { Catalog20220000 };
export type { Mnft20220222 };
export type { Catalog20220222 };

// Zora V3 Ask Type
export type Ask = {
  sellerAddress: string;
  sellerFundsRecipient: string;
  askCurrency: string;
  findersFeeBPS: number;
  askPrice: number;
};

// Ask Input Data Type
export type AskData = {
  tokenContract: string;
  tokenId: bigint;
  askPrice: bigint;
  askCurrency: string;
  sellerFundsRecipient: string;
  findersFeeBPS: number;
};

// Ask Return Data Type
export type AskStructOutput = [string, string, string, number, bigint] & {
  seller: string;
  sellerFundsRecipient: string;
  askCurrency: string;
  findersFeeBps: number;
  askPrice: bigint;
};

// Zora V3 Offer Type
export type Offer = {
  makerAddress: string;
  currency: string;
  findersFeeBPS: number;
  amount: number;
};

// Offer Input Data Type
export type OfferData = {
  tokenContract: string;
  tokenId: number;
  currency: string;
  amount: number;
  findersFeeBPS: number;
};
// Offer Return Data Type
export type OfferStructOutput = [string, string, number, bigint] & {
  maker: string;
  currency: string;
  findersFeeBps: number;
  amount: bigint;
};

export type AuctionInputDataETH = {
  tokenContractAddress: string;
  tokenId: number;
  duration: number;
  reservePrice: number;
  sellerFundsRecipient: string;
  startTime: number;
};

export type AuctionInputDataFindersETH = {
  tokenContractAddress: string;
  tokenId: number;
  duration: number;
  reservePrice: number;
  sellerFundsRecipient: string;
  startTime: number;
  findersFeeBPS: number;
};

export type AuctionInputDataListingETH = {
  tokenContractAddress: string;
  tokenId: number;
  duration: number;
  reservePrice: number;
  sellerFundsRecipient: string;
  startTime: number;
  listingFeeBPS: number;
  listingFeeRecipient: string;
};

export type AuctionInputDataERC20 = {
  tokenContractAddress: string;
  tokenId: number;
  duration: number;
  reservePrice: number;
  sellerFundsRecipient: string;
  startTime: number;
  bidCurrency: string;
};

export type AuctionInputDataFindersERC20 = {
  tokenContractAddress: string;
  tokenId: number;
  duration: number;
  reservePrice: number;
  sellerFundsRecipient: string;
  startTime: number;
  bidCurrency: string;
  findersFeeBPS: number;
};

export type AuctionInputDataListingERC20 = {
  tokenContractAddress: string;
  tokenId: number;
  duration: number;
  reservePrice: number;
  sellerFundsRecipient: string;
  startTime: number;
  bidCurrency: string;
  listingFeeBPS: number;
  listingFeeRecipient: string;
};

export type AuctionStructETH = {
  seller: string;
  reservePrice: number;
  sellerFundsRecipient: string;
  highestBid: number;
  highestBidder: string;
  duration: number;
  startTime: number;
  firstBidTime: number;
};

export type AuctionStructOutputETH = [
  string,
  bigint,
  string,
  bigint,
  string,
  number,
  number,
  number,
] & {
  seller: string;
  reservePrice: bigint;
  sellerFundsRecipient: string;
  highestBid: bigint;
  highestBidder: string;
  duration: number;
  startTime: number;
  firstBidTime: number;
};

export type AuctionStructERC20 = {
  seller: string;
  reservePrice: number;
  sellerFundsRecipient: string;
  highestBid: number;
  highestBidder: string;
  duration: number;
  startTime: number;
  currency: string;
  firstBidTime: number;
};
export type AuctionStructOutputERC20 = [
  string,
  string,
  bigint,
  bigint,
  string,
  number,
  number,
  string,
  bigint,
] & {
  seller: string;
  sellerFundsRecipient: string;
  reservePrice: bigint;
  highestBid: bigint;
  highestBidder: string;
  duration: number;
  startTime: number;
  currency: string;
  firstBidTime: bigint;
};

export type AuctionStructFindersETH = {
  seller: string;
  reservePrice: number;
  sellerFundsRecipient: string;
  highestBid: number;
  highestBidder: string;
  duration: number;
  startTime: number;
  finder: string;
  firstBidTime: number;
  findersFeeBps: number;
};
export type AuctionStructOutputFindersETH = [
  string,
  bigint,
  string,
  bigint,
  string,
  number,
  number,
  string,
  bigint,
  number,
] & {
  seller: string;
  reservePrice: bigint;
  sellerFundsRecipient: string;
  highestBid: bigint;
  highestBidder: string;
  duration: number;
  startTime: number;
  finder: string;
  firstBidTime: bigint;
  findersFeeBps: number;
};

export type AuctionStructFindersERC20 = {
  seller: string;
  reservePrice: number;
  sellerFundsRecipient: string;
  highestBid: number;
  highestBidder: string;
  startTime: number;
  currency: string;
  firstBidTime: number;
  finder: string;
  duration: number;
  findersFeeBps: number;
};
export type AuctionStructOutputFindersERC20 = [
  string,
  string,
  bigint,
  bigint,
  string,
  bigint,
  string,
  bigint,
  string,
  bigint,
  number,
] & {
  seller: string;
  sellerFundsRecipient: string;
  reservePrice: bigint;
  highestBid: bigint;
  highestBidder: string;
  startTime: bigint;
  currency: string;
  firstBidTime: bigint;
  finder: string;
  duration: bigint;
  findersFeeBps: number;
};

export type AuctionStructListingETH = {
  seller: string;
  reservePrice: number;
  sellerFundsRecipient: string;
  highestBid: number;
  highestBidder: string;
  duration: number;
  startTime: number;
  listingFeeRecipient: string;
  firstBidTime: number;
  listingFeeBps: number;
};

export type AuctionStructOutputListingETH = [
  string,
  bigint,
  string,
  bigint,
  string,
  number,
  number,
  string,
  bigint,
  number,
] & {
  seller: string;
  reservePrice: bigint;
  sellerFundsRecipient: string;
  highestBid: bigint;
  highestBidder: string;
  duration: number;
  startTime: number;
  listingFeeRecipient: string;
  firstBidTime: bigint;
  listingFeeBps: number;
};

export type AuctionStructListingERC20 = {
  seller: string;
  reservePrice: number;
  sellerFundsRecipient: string;
  highestBid: number;
  highestBidder: string;
  startTime: number;
  currency: string;
  firstBidTime: number;
  listingFeeRecipient: string;
  duration: number;
  listingFeeBps: number;
};

export type AuctionStructOutputListingERC20 = [
  string,
  string,
  bigint,
  bigint,
  string,
  bigint,
  string,
  bigint,
  string,
  bigint,
  number,
] & {
  seller: string;
  sellerFundsRecipient: string;
  reservePrice: bigint;
  highestBid: bigint;
  highestBidder: string;
  startTime: bigint;
  currency: string;
  firstBidTime: bigint;
  listingFeeRecipient: string;
  duration: bigint;
  listingFeeBps: number;
};

export type CosignTokenInfoOutput = {
  artist: `0x${string}`;
  artistPayoutAddress: `0x${string}`;
  contentHash: `0x${string}`;
  uri: {
    arweaveURI: `0x${string}`;
    normal: string;
  };
};

export enum CatalogReleaseAuthScope {
  OWNER = "OWNER",
  ARTIST = "ARTIST",
  MANAGER = "MANAGER",
}

export const CATALOG_RELEASE_AUTH_SCOPE_VALUES = {
  [CatalogReleaseAuthScope.OWNER]: 1n << 0n, // 1n
  [CatalogReleaseAuthScope.ARTIST]: 1n << 1n, // 2n
  [CatalogReleaseAuthScope.MANAGER]: 1n << 2n, // 4n
} as const;

export type CatalogReleaseAuthScopeValue =
  (typeof CATALOG_RELEASE_AUTH_SCOPE_VALUES)[CatalogReleaseAuthScope];
