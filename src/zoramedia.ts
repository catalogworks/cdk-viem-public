import {
  chainIdToNetwork,
  validateAndParseAddress,
  validateBytes32,
  validateBytes32Array,
  validateURI,
} from "./utils.js";

import {
  Account,
  Address,
  type BaseError,
  Chain,
  GetContractReturnType,
  type PublicClient,
  type TestClient,
  Transport,
  type WalletClient,
  getContract,
} from "viem";

import { zoraMarketContract } from "./abi/zoraMarketabi.js";
import { zoraMediaContract } from "./abi/zoraMediaabi.js";
import { type AllZoraContractNames, zoraAddresses } from "./addresses.js";
import { BaseContract } from "./basecontract.js";
import type { ContractWriteReturnType } from "./types/contracttypes.js";

export type ZORAAbi = typeof zoraMediaContract;
export type ZORAMarketAbi = typeof zoraMarketContract;

// @notice does not extend BaseContract due to multiple contract configuration, instead uses a composition pattern
export class ZoraMedia {
  public mediaContract: BaseContract<AllZoraContractNames, ZORAAbi>;
  public marketContract: BaseContract<AllZoraContractNames, ZORAMarketAbi>;

  // Constructor
  constructor(
    signerOrProvider: WalletClient | PublicClient | TestClient,
    chainId: 1 | 5 | 1337,
    mediaContract?: `0x${string}`,
    marketContract?: `0x${string}`,
  ) {
    this.mediaContract = new BaseContract(
      signerOrProvider,
      chainId,
      zoraMediaContract,
      "Media",
      zoraAddresses,
      mediaContract,
    );

    this.marketContract = new BaseContract(
      signerOrProvider,
      chainId,
      zoraMarketContract,
      "Market",
      zoraAddresses,
      marketContract,
    );
  }

  // View methods

  public async fetchContentHash(tokenId: bigint): Promise<string> {
    return this.mediaContract.contract.read.tokenContentHashes([tokenId]);
  }

  public async fetchMetadataHash(tokenId: bigint): Promise<string> {
    return this.mediaContract.contract.read.tokenMetadataHashes([tokenId]);
  }

  public async fetchContentURI(tokenId: bigint): Promise<string> {
    return this.mediaContract.contract.read.tokenURI([tokenId]);
  }

  public async fetchMetadataURI(tokenId: bigint): Promise<string> {
    return this.mediaContract.contract.read.tokenMetadataURI([tokenId]);
  }

  public async fetchCreator(tokenId: bigint): Promise<string> {
    return this.mediaContract.contract.read.tokenCreators([tokenId]);
  }

  public async fetchCurrentBidShares(tokenId: bigint): Promise<{
    prevOwner: { value: bigint };
    creator: { value: bigint };
    owner: { value: bigint };
  }> {
    return this.marketContract.contract.read.bidSharesForToken([tokenId]);
  }

  public async fetchCurrentAsk(
    tokenId: bigint,
  ): Promise<{ amount: bigint; currency: `0x${string}` }> {
    return this.marketContract.contract.read.currentAskForToken([tokenId]);
  }

  public async fetchCurrentBidForBidder(
    tokenId: bigint,
    bidder: string,
  ): Promise<{
    amount: bigint;
    currency: `0x${string}`;
    bidder: `0x${string}`;
    recipient: `0x${string}`;
    sellOnShare: { value: bigint };
  }> {
    return this.marketContract.contract.read.bidForTokenBidder([
      tokenId,
      bidder as `0x${string}`,
    ]);
  }

  public async fetchPermitNonce(
    address: string,
    tokenId: bigint,
  ): Promise<bigint> {
    return this.mediaContract.contract.read.permitNonces([
      address as `0x${string}`,
      tokenId,
    ]);
  }

  public async fetchMintWithSigNonce(address: string): Promise<bigint> {
    return this.mediaContract.contract.read.mintWithSigNonces([
      address as `0x${string}`,
    ]);
  }

  public async fetchBalanceOf(owner: string): Promise<bigint> {
    return this.mediaContract.contract.read.balanceOf([owner as `0x${string}`]);
  }

  public async fetchOwnerOf(tokenId: bigint): Promise<string> {
    return this.mediaContract.contract.read.ownerOf([tokenId]);
  }

  public async fetchMediaOfOwnerByIndex(
    owner: string,
    index: bigint,
  ): Promise<bigint> {
    return this.mediaContract.contract.read.tokenOfOwnerByIndex([
      owner as `0x${string}`,
      index,
    ]);
  }

  public async fetchTotalMedia(): Promise<bigint> {
    return this.mediaContract.contract.read.totalSupply();
  }

  public async fetchMediaByIndex(index: bigint): Promise<bigint> {
    return this.mediaContract.contract.read.tokenByIndex([index]);
  }

  public async fetchApproved(tokenId: bigint): Promise<string> {
    return this.mediaContract.contract.read.getApproved([tokenId]);
  }

  public async fetchIsApprovedForAll(
    owner: string,
    operator: string,
  ): Promise<boolean> {
    return this.mediaContract.contract.read.isApprovedForAll([
      owner as `0x${string}`,
      operator as `0x${string}`,
    ]);
  }

  public async isValidBid(
    tokenId: bigint,
    bid: {
      amount: bigint;
      currency: string;
      bidder: string;
      recipient: string;
      sellOnShare: bigint;
    },
  ): Promise<boolean> {
    const isAmountValid = await this.marketContract.contract.read.isValidBid([
      tokenId,
      bid.amount,
    ]);
    const decimal100 = BigInt(100);
    const currentBidShares = await this.fetchCurrentBidShares(tokenId);
    const isSellOnShareValid =
      bid.sellOnShare <= currentBidShares.creator.value - decimal100;

    return isAmountValid && isSellOnShareValid;
  }

  public async isValidAsk(
    tokenId: bigint,
    ask: { amount: bigint; currency: `0x${string}`; sellOnShare: bigint },
  ): Promise<boolean> {
    return this.marketContract.contract.read.isValidBid([tokenId, ask.amount]);
  }

  // Write methods

  public async updateContentURI(
    tokenId: bigint,
    tokenURI: string,
  ): Promise<ContractWriteReturnType<ZORAAbi, "updateTokenURI">> {
    try {
      this.ensureNotReadOnly();
      validateURI(tokenURI);
    } catch (error) {
      return Promise.reject(error);
    }
    const account = this.mediaContract.getAccountPublic();

    try {
      const estimatedGas =
        await this.mediaContract.contract.estimateGas.updateTokenURI(
          [tokenId, tokenURI],
          {
            account: (this.mediaContract.client as WalletClient).account,
          },
        );
      const simulated =
        await this.mediaContract.contract.simulate.updateTokenURI(
          [tokenId, tokenURI],
          {
            gas: estimatedGas,
          },
        );

      return {
        simulation: simulated,
        transaction: await this.mediaContract.contract.write.updateTokenURI(
          [tokenId, tokenURI],
          {
            gas: estimatedGas,
            account: account,
            chain: this.mediaContract.chain,
          },
        ),
      };
    } catch (error) {
      return Promise.reject(error as BaseError);
    }
  }

  public async updateMetadataURI(
    tokenId: bigint,
    metadataURI: string,
  ): Promise<ContractWriteReturnType<ZORAAbi, "updateTokenMetadataURI">> {
    try {
      this.ensureNotReadOnly();
      validateURI(metadataURI);
    } catch (error) {
      return Promise.reject(error);
    }
    const account = this.mediaContract.getAccountPublic();

    try {
      const estimatedGas =
        await this.mediaContract.contract.estimateGas.updateTokenMetadataURI(
          [tokenId, metadataURI],
          {
            account: (this.mediaContract.client as WalletClient).account,
          },
        );

      const simulated =
        await this.mediaContract.contract.simulate.updateTokenMetadataURI(
          [tokenId, metadataURI],
          {
            gas: estimatedGas,
          },
        );

      return {
        simulation: simulated,
        transaction:
          await this.mediaContract.contract.write.updateTokenMetadataURI(
            [tokenId, metadataURI],
            {
              gas: estimatedGas,
              account: account,
              chain: this.mediaContract.chain,
            },
          ),
      };
    } catch (error) {
      return Promise.reject(error as BaseError);
    }
  }

  public async mint(
    mediaData: {
      tokenURI: string;
      metadataURI: string;
      contentHash: string;
      metadataHash: string;
    },
    bidShares: {
      owner: bigint;
      prevOwner: bigint;
      creator: bigint;
    },
  ): Promise<ContractWriteReturnType<ZORAAbi, "mint">> {
    try {
      this.ensureNotReadOnly();
      validateURI(mediaData.tokenURI);
      validateURI(mediaData.metadataURI);
    } catch (error) {
      return Promise.reject(error);
    }

    const account = this.mediaContract.getAccountPublic();

    try {
      const estimatedGas = await this.mediaContract.contract.estimateGas.mint(
        [
          {
            tokenURI: mediaData.tokenURI,
            metadataURI: mediaData.metadataURI,
            contentHash: mediaData.contentHash as `0x${string}`,
            metadataHash: mediaData.metadataHash as `0x${string}`,
          },
          {
            prevOwner: {
              value: bidShares.prevOwner,
            },
            owner: {
              value: bidShares.owner,
            },
            creator: {
              value: bidShares.creator,
            },
          },
        ],
        {
          account: (this.mediaContract.client as WalletClient).account,
        },
      );

      const simulated = await this.mediaContract.contract.simulate.mint(
        [
          {
            tokenURI: mediaData.tokenURI,
            metadataURI: mediaData.metadataURI,
            contentHash: mediaData.contentHash as `0x${string}`,
            metadataHash: mediaData.metadataHash as `0x${string}`,
          },
          {
            prevOwner: {
              value: bidShares.prevOwner,
            },
            owner: {
              value: bidShares.owner,
            },
            creator: {
              value: bidShares.creator,
            },
          },
        ],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.mediaContract.contract.write.mint(
          [
            {
              tokenURI: mediaData.tokenURI,
              metadataURI: mediaData.metadataURI,
              contentHash: mediaData.contentHash as `0x${string}`,
              metadataHash: mediaData.metadataHash as `0x${string}`,
            },
            {
              prevOwner: {
                value: bidShares.prevOwner,
              },
              owner: {
                value: bidShares.owner,
              },
              creator: {
                value: bidShares.creator,
              },
            },
          ],
          {
            gas: estimatedGas,
            account: account,
            chain: this.mediaContract.chain,
          },
        ),
      };
    } catch (error) {
      return Promise.reject(error as BaseError);
    }
  }

  public async setAsk(
    tokenId: bigint,
    ask: { amount: bigint; currency: `0x${string}`; sellOnShare: bigint },
  ): Promise<ContractWriteReturnType<ZORAAbi, "setAsk">> {
    try {
      this.ensureNotReadOnly();
    } catch (error) {
      return Promise.reject(error);
    }
    const account = this.mediaContract.getAccountPublic();

    try {
      const estimatedGas = await this.mediaContract.contract.estimateGas.setAsk(
        [tokenId, ask],
        {
          account: (this.mediaContract.client as WalletClient).account,
        },
      );
      const simulated = await this.mediaContract.contract.simulate.setAsk(
        [tokenId, ask],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.mediaContract.contract.write.setAsk(
          [tokenId, ask],
          {
            gas: estimatedGas,
            account: account,
            chain: this.mediaContract.chain,
          },
        ),
      };
    } catch (error) {
      return Promise.reject(error as BaseError);
    }
  }

  public async setBid(
    tokenId: bigint,
    bid: {
      amount: bigint;
      currency: string;
      bidder: string;
      recipient: string;
      sellOnShare: { value: bigint };
    },
  ): Promise<ContractWriteReturnType<ZORAAbi, "setBid">> {
    try {
      this.ensureNotReadOnly();
    } catch (error) {
      return Promise.reject(error);
    }
    const account = this.mediaContract.getAccountPublic();

    try {
      const estimatedGas = await this.mediaContract.contract.estimateGas.setBid(
        [
          tokenId,
          {
            amount: bid.amount,
            currency: bid.currency as `0x${string}`,
            bidder: bid.bidder as `0x${string}`,
            recipient: bid.recipient as `0x${string}`,
            sellOnShare: bid.sellOnShare,
          },
        ],
        {
          account: (this.mediaContract.client as WalletClient).account,
        },
      );
      const simulated = await this.mediaContract.contract.simulate.setBid(
        [
          tokenId,
          {
            amount: bid.amount,
            currency: bid.currency as `0x${string}`,
            bidder: bid.bidder as `0x${string}`,
            recipient: bid.recipient as `0x${string}`,
            sellOnShare: bid.sellOnShare,
          },
        ],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.mediaContract.contract.write.setBid(
          [
            tokenId,
            {
              amount: bid.amount,
              currency: bid.currency as `0x${string}`,
              bidder: bid.bidder as `0x${string}`,
              recipient: bid.recipient as `0x${string}`,
              sellOnShare: bid.sellOnShare,
            },
          ],
          {
            gas: estimatedGas,
            account: account,
            chain: this.mediaContract.chain,
          },
        ),
      };
    } catch (error) {
      return Promise.reject(error as BaseError);
    }
  }

  public async removeAsk(
    tokenId: bigint,
  ): Promise<ContractWriteReturnType<ZORAAbi, "removeAsk">> {
    try {
      this.ensureNotReadOnly();
    } catch (error) {
      return Promise.reject(error);
    }
    const account = this.mediaContract.getAccountPublic();

    try {
      const estimatedGas =
        await this.mediaContract.contract.estimateGas.removeAsk([tokenId], {
          account: (this.mediaContract.client as WalletClient).account,
        });
      const simulated = await this.mediaContract.contract.simulate.removeAsk(
        [tokenId],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.mediaContract.contract.write.removeAsk(
          [tokenId],
          {
            gas: estimatedGas,
            account: account,
            chain: this.mediaContract.chain,
          },
        ),
      };
    } catch (error) {
      return Promise.reject(error as BaseError);
    }
  }

  public async removeBid(
    tokenId: bigint,
  ): Promise<ContractWriteReturnType<ZORAAbi, "removeBid">> {
    try {
      this.ensureNotReadOnly();
    } catch (error) {
      return Promise.reject(error);
    }

    const account = this.mediaContract.getAccountPublic();

    try {
      const estimatedGas =
        await this.mediaContract.contract.estimateGas.removeBid([tokenId], {
          account: (this.mediaContract.client as WalletClient).account,
        });

      const simulated = await this.mediaContract.contract.simulate.removeBid(
        [tokenId],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.mediaContract.contract.write.removeBid(
          [tokenId],
          {
            gas: estimatedGas,
            account: account,
            chain: this.mediaContract.chain,
          },
        ),
      };
    } catch (error) {
      return Promise.reject(error as BaseError);
    }
  }

  public async acceptBid(
    tokenId: bigint,
    bid: {
      amount: bigint;
      currency: string;
      bidder: string;
      recipient: string;
      sellOnShare: bigint;
    },
  ): Promise<ContractWriteReturnType<ZORAAbi, "acceptBid">> {
    try {
      this.ensureNotReadOnly();
    } catch (error) {
      return Promise.reject(error);
    }

    const account = this.mediaContract.getAccountPublic();

    try {
      const estimatedGas =
        await this.mediaContract.contract.estimateGas.acceptBid(
          [
            tokenId,
            {
              amount: bid.amount,
              currency: bid.currency as `0x${string}`,
              bidder: bid.bidder as `0x${string}`,
              recipient: bid.recipient as `0x${string}`,
              sellOnShare: {
                value: bid.sellOnShare,
              },
            },
          ],
          {
            account: (this.mediaContract.client as WalletClient).account,
          },
        );
      const simulated = await this.mediaContract.contract.simulate.acceptBid(
        [
          tokenId,
          {
            amount: bid.amount,
            currency: bid.currency as `0x${string}`,
            bidder: bid.bidder as `0x${string}`,
            recipient: bid.recipient as `0x${string}`,
            sellOnShare: {
              value: bid.sellOnShare,
            },
          },
        ],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.mediaContract.contract.write.acceptBid(
          [
            tokenId,
            {
              amount: bid.amount,
              currency: bid.currency as `0x${string}`,
              bidder: bid.bidder as `0x${string}`,
              recipient: bid.recipient as `0x${string}`,
              sellOnShare: {
                value: bid.sellOnShare,
              },
            },
          ],
          {
            gas: estimatedGas,
            account: account,
            chain: this.mediaContract.chain,
          },
        ),
      };
    } catch (error) {
      return Promise.reject(error as BaseError);
    }
  }

  public async revokeApproval(
    tokenId: bigint,
  ): Promise<ContractWriteReturnType<ZORAAbi, "revokeApproval">> {
    try {
      this.ensureNotReadOnly();
    } catch (error) {
      return Promise.reject(error);
    }
    const account = this.mediaContract.getAccountPublic();

    try {
      const estimatedGas =
        await this.mediaContract.contract.estimateGas.revokeApproval(
          [tokenId],
          {
            account: (this.mediaContract.client as WalletClient).account,
          },
        );
      const simulated =
        await this.mediaContract.contract.simulate.revokeApproval([tokenId], {
          gas: estimatedGas,
        });

      return {
        simulation: simulated,
        transaction: await this.mediaContract.contract.write.revokeApproval(
          [tokenId],
          {
            gas: estimatedGas,
            account: account,
            chain: this.mediaContract.chain,
          },
        ),
      };
    } catch (error) {
      return Promise.reject(error as BaseError);
    }
  }

  public async burn(
    tokenId: bigint,
  ): Promise<ContractWriteReturnType<ZORAAbi, "burn">> {
    try {
      this.ensureNotReadOnly();
    } catch (error) {
      return Promise.reject(error);
    }

    const account = this.mediaContract.getAccountPublic();

    try {
      const estimatedGas = await this.mediaContract.contract.estimateGas.burn(
        [tokenId],
        {
          account: (this.mediaContract.client as WalletClient).account,
        },
      );
      const simulated = await this.mediaContract.contract.simulate.burn(
        [tokenId],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.mediaContract.contract.write.burn([tokenId], {
          gas: estimatedGas,
          account: account,
          chain: this.mediaContract.chain,
        }),
      };
    } catch (error) {
      return Promise.reject(error as BaseError);
    }
  }

  public async approve(
    to: string,
    tokenId: bigint,
  ): Promise<ContractWriteReturnType<ZORAAbi, "approve">> {
    try {
      this.ensureNotReadOnly();
    } catch (error) {
      return Promise.reject(error);
    }

    const account = this.mediaContract.getAccountPublic();

    try {
      const estimatedGas =
        await this.mediaContract.contract.estimateGas.approve(
          [to as `0x${string}`, tokenId],
          {
            account: (this.mediaContract.client as WalletClient).account,
          },
        );
      const simulated = await this.mediaContract.contract.simulate.approve(
        [to as `0x${string}`, tokenId],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.mediaContract.contract.write.approve(
          [to as `0x${string}`, tokenId],
          {
            gas: estimatedGas,
            account: account,
            chain: this.mediaContract.chain,
          },
        ),
      };
    } catch (error) {
      return Promise.reject(error as BaseError);
    }
  }

  public async setApprovalForAll(
    operator: string,
    approved: boolean,
  ): Promise<ContractWriteReturnType<ZORAAbi, "setApprovalForAll">> {
    try {
      this.ensureNotReadOnly();
    } catch (error) {
      return Promise.reject(error);
    }

    const account = this.mediaContract.getAccountPublic();

    try {
      const estimatedGas =
        await this.mediaContract.contract.estimateGas.setApprovalForAll(
          [operator as `0x${string}`, approved],
          {
            account: (this.mediaContract.client as WalletClient).account,
          },
        );

      const simulated =
        await this.mediaContract.contract.simulate.setApprovalForAll(
          [operator as `0x${string}`, approved],
          {
            gas: estimatedGas,
          },
        );

      return {
        simulation: simulated,
        transaction: await this.mediaContract.contract.write.setApprovalForAll(
          [operator as `0x${string}`, approved],
          {
            gas: estimatedGas,
            account: account,
            chain: this.mediaContract.chain,
          },
        ),
      };
    } catch (error) {
      return Promise.reject(error as BaseError);
    }
  }

  public async transferFrom(
    from: string,
    to: string,
    tokenId: bigint,
  ): Promise<ContractWriteReturnType<ZORAAbi, "transferFrom">> {
    try {
      this.ensureNotReadOnly();
    } catch (error) {
      return Promise.reject(error);
    }
    const account = this.mediaContract.getAccountPublic();

    try {
      const estimatedGas =
        await this.mediaContract.contract.estimateGas.transferFrom(
          [from as `0x${string}`, to as `0x${string}`, tokenId],
          {
            account: (this.mediaContract.client as WalletClient).account,
          },
        );
      const simulated = await this.mediaContract.contract.simulate.transferFrom(
        [from as `0x${string}`, to as `0x${string}`, tokenId],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.mediaContract.contract.write.transferFrom(
          [from as `0x${string}`, to as `0x${string}`, tokenId],
          {
            gas: estimatedGas,
            account: account,
            chain: this.mediaContract.chain,
          },
        ),
      };
    } catch (error) {
      return Promise.reject(error as BaseError);
    }
  }

  public async safeTransferFrom(
    from: string,
    to: string,
    tokenId: bigint,
  ): Promise<ContractWriteReturnType<ZORAAbi, "safeTransferFrom">> {
    try {
      this.ensureNotReadOnly();
    } catch (error) {
      return Promise.reject(error);
    }

    const account = this.mediaContract.getAccountPublic();

    try {
      const simulated =
        await this.mediaContract.contract.simulate.safeTransferFrom(
          [from as `0x${string}`, to as `0x${string}`, tokenId],
          {},
        );

      return {
        simulation: simulated,
        transaction: await this.mediaContract.contract.write.safeTransferFrom(
          [from as `0x${string}`, to as `0x${string}`, tokenId],
          {
            account: account,
            chain: this.mediaContract.chain,
          },
        ),
      };
    } catch (error) {
      return Promise.reject(error as BaseError);
    }
  }

  // Private methods
  // Throws an error if called on read-only instance
  // @returns {void}
  private ensureNotReadOnly() {
    if (this.mediaContract.readOnly || this.marketContract.readOnly) {
      throw new Error("ensureReadOnly: Cannot modify read-only instance");
    }
  }
}
