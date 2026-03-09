//reserveAuctionListingERC20.ts
// Class for Zora V3 Reserve Auction Modules

import { type AllZoraContractNames, zoraAddresses } from "./addresses.js";
import type { AuctionStructOutputListingERC20 } from "./types.js";
import { chainIdToNetwork, validateAndParseAddress } from "./utils.js";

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

import { reserveAuctionListingERC20Contract } from "./abi/reserveAuctionListingERC20abi.js";
import { BaseContract } from "./basecontract.js";
import type { ContractWriteReturnType } from "./types/contracttypes.js";

export type ReserveAuctionListingERC20Abi =
  typeof reserveAuctionListingERC20Contract;
export class ReserveAuctionListingERC20 extends BaseContract<
  AllZoraContractNames,
  ReserveAuctionListingERC20Abi
> {
  // Constructor
  constructor(
    signerOrProvider: WalletClient | PublicClient | TestClient,
    chainId: 1 | 5 | 1337,
    contractAddress?: `0x${string}`,
  ) {
    super(
      signerOrProvider,
      chainId,
      reserveAuctionListingERC20Contract,
      "ReserveAuctionListingErc20",
      zoraAddresses,
      contractAddress,
    );
  }

  // View Methods [Getters]

  // auctionForNFT
  // @param {string} inputAddress - Address of the token contract
  // @param {BigNumberish} inputTokenId - Token ID
  // @returns {Promise<AuctionStructOutputListingERC20>}
  public async fetchAuctionForNFT(
    inputAddress: string,
    inputTokenId: bigint,
  ): Promise<
    readonly [
      `0x${string}`,
      `0x${string}`,
      bigint,
      bigint,
      `0x${string}`,
      bigint,
      `0x${string}`,
      bigint,
      `0x${string}`,
      bigint,
      number,
    ]
  > {
    return this.contract.read.auctionForNFT([
      inputAddress as `0x${string}`,
      inputTokenId,
    ]);
  }

  // erc721TransferHelper
  // @returns {string} - Contract address of deployed erc721 transfer helper
  // @note This is here as a helper
  public async fetchERC721TransferHelper(): Promise<string> {
    return this.contract.read.erc721TransferHelper();
  }

  // erc20TransferHelper
  // @returns {string} - Contract address of deployed erc20 transfer helper
  // @note This is here as a helper
  public async fetchERC20TransferHelper(): Promise<string> {
    return this.contract.read.erc20TransferHelper();
  }

  // Write Methods [Transactions]

  // createAuction
  // @param {string} tokenContractAddress - Address of the token contract
  // @param {BigNumberish} tokenId - Token ID
  // @param {BigNumberish} duration - Duration of the auction in units
  // @param {BigNumberish} reservePrice - Reserve price of the auction
  // @param {string} sellerFundsRecipient - Address of the funds recipient
  // @param {BigNumberish} startTime - Start time of the auction in units
  // @param {string} bidCurrency - Contract address for ERC20 Token
  // @param {BigNumberish} listingFeeBPS - Listing fee in BPS
  // @param {string} listingFeeRecipient - Address of the listing fee recipient
  // @returns {Promise<ContractTransaction>}
  public async createAuction(
    tokenContractAddress: string,
    tokenId: bigint,
    duration: bigint,
    reservePrice: bigint,
    sellerFundsRecipient: string,
    startTime: bigint,
    bidCurrency: string,
    listingFeeBPS: bigint,
    listingFeeRecipient: string,
  ): Promise<
    ContractWriteReturnType<ReserveAuctionListingERC20Abi, "createAuction">
  > {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(tokenContractAddress);
      validateAndParseAddress(sellerFundsRecipient);
      validateAndParseAddress(bidCurrency);
      validateAndParseAddress(listingFeeRecipient);
    } catch (err) {
      return Promise.reject(err);
    }

    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.createAuction(
        [
          tokenContractAddress as `0x${string}`,
          tokenId,
          duration,
          reservePrice,
          sellerFundsRecipient as `0x${string}`,
          startTime,
          bidCurrency as `0x${string}`,
          listingFeeBPS,
          listingFeeRecipient as `0x${string}`,
        ],
        {
          account: (this.client as WalletClient).account,
        },
      );

      const simulated = await this.contract.simulate.createAuction(
        [
          tokenContractAddress as `0x${string}`,
          tokenId,
          duration,
          reservePrice,
          sellerFundsRecipient as `0x${string}`,
          startTime,
          bidCurrency as `0x${string}`,
          listingFeeBPS,
          listingFeeRecipient as `0x${string}`,
        ],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.createAuction(
          [
            tokenContractAddress as `0x${string}`,
            tokenId,
            duration,
            reservePrice,
            sellerFundsRecipient as `0x${string}`,
            startTime,
            bidCurrency as `0x${string}`,
            listingFeeBPS,
            listingFeeRecipient as `0x${string}`,
          ],
          {
            gas: estimatedGas,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (err) {
      return Promise.reject(err as BaseError);
    }
  }

  // cancelAuction
  // @param {string} tokenContractAddress - Address of the token contract
  // @param {BigNumberish} tokenId - Token ID
  // @returns {Promise<ContractTransaction>}
  public async cancelAuction(
    tokenContractAddress: string,
    tokenId: bigint,
  ): Promise<
    ContractWriteReturnType<ReserveAuctionListingERC20Abi, "cancelAuction">
  > {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(tokenContractAddress);
    } catch (err) {
      return Promise.reject(err);
    }
    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.cancelAuction(
        [tokenContractAddress as `0x${string}`, tokenId],
        {
          account: (this.client as WalletClient).account,
        },
      );
      const simulated = await this.contract.simulate.cancelAuction(
        [tokenContractAddress as `0x${string}`, tokenId],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.cancelAuction(
          [tokenContractAddress as `0x${string}`, tokenId],
          {
            gas: estimatedGas,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (err) {
      return Promise.reject(err as BaseError);
    }
  }

  // createBid
  // @param {string} tokenContractAddress - Address of the token contract
  // @param {BigNumberish} tokenId - Token ID
  // @param {BigNumberish} amount - Bid amount
  // @param {string} payableAmount - amount (in eth, payable)
  // @returns {Promise<ContractTransaction>}
  public async createBid(
    tokenContractAddress: string,
    tokenId: bigint,
    amount: bigint,
    payableAmount?: bigint,
  ): Promise<
    ContractWriteReturnType<ReserveAuctionListingERC20Abi, "createBid">
  > {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(tokenContractAddress);
    } catch (err) {
      return Promise.reject(err);
    }

    const account = this.getAccount();

    if (payableAmount) {
      try {
        const estimatedGas = await this.contract.estimateGas.createBid(
          [tokenContractAddress as `0x${string}`, tokenId, amount],
          {
            account: (this.client as WalletClient).account,
            value: payableAmount,
          },
        );
        const simulated = await this.contract.simulate.createBid(
          [tokenContractAddress as `0x${string}`, tokenId, amount],
          {
            value: payableAmount,
            gas: estimatedGas,
          },
        );

        return {
          simulation: simulated,
          transaction: await this.contract.write.createBid(
            [tokenContractAddress as `0x${string}`, tokenId, amount],
            {
              value: payableAmount,
              gas: estimatedGas,
              account: account,
              chain: this.chain,
            },
          ),
        };
      } catch (err) {
        return Promise.reject(err as BaseError);
      }
    } else {
      try {
        const estimatedGas = await this.contract.estimateGas.createBid(
          [tokenContractAddress as `0x${string}`, tokenId, amount],
          {
            account: (this.client as WalletClient).account,
            value: BigInt(0),
          },
        );
        const simulated = await this.contract.simulate.createBid(
          [tokenContractAddress as `0x${string}`, tokenId, amount],
          {
            value: BigInt(0),
            gas: estimatedGas,
          },
        );

        return {
          simulation: simulated,
          transaction: await this.contract.write.createBid(
            [tokenContractAddress as `0x${string}`, tokenId, amount],
            {
              value: BigInt(0),
              gas: estimatedGas,
              account: account,
              chain: this.chain,
            },
          ),
        };
      } catch (err) {
        return Promise.reject(err as BaseError);
      }
    }
  }

  // setAuctionReservePrice
  // @param {string} tokenContractAddress - Address of the token contract
  // @param {BigNumberish} tokenId - Token ID
  // @param {BigNumberish} reservePrice - Reserve price of the auction
  // @returns {Promise<ContractTransaction>}
  public async setAuctionReservePrice(
    tokenContractAddress: string,
    tokenId: bigint,
    reservePrice: bigint,
  ): Promise<
    ContractWriteReturnType<
      ReserveAuctionListingERC20Abi,
      "setAuctionReservePrice"
    >
  > {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(tokenContractAddress);
    } catch (err) {
      return Promise.reject(err);
    }

    const account = this.getAccount();

    try {
      const estimatedGas =
        await this.contract.estimateGas.setAuctionReservePrice(
          [tokenContractAddress as `0x${string}`, tokenId, reservePrice],
          {
            account: (this.client as WalletClient).account,
          },
        );
      const simulated = await this.contract.simulate.setAuctionReservePrice(
        [tokenContractAddress as `0x${string}`, tokenId, reservePrice],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.setAuctionReservePrice(
          [tokenContractAddress as `0x${string}`, tokenId, reservePrice],
          {
            gas: estimatedGas,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (err) {
      return Promise.reject(err as BaseError);
    }
  }

  // settleAuction
  // @param {string} tokenContractAddress - Address of the token contract
  // @param {BigNumberish} tokenId - Token ID
  // @returns {Promise<ContractTransaction>}
  public async settleAuction(
    tokenContractAddress: string,
    tokenId: bigint,
  ): Promise<
    ContractWriteReturnType<ReserveAuctionListingERC20Abi, "settleAuction">
  > {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(tokenContractAddress);
    } catch (err) {
      return Promise.reject(err);
    }

    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.settleAuction(
        [tokenContractAddress as `0x${string}`, tokenId],
        {
          account: (this.client as WalletClient).account,
        },
      );

      const simulated = await this.contract.simulate.settleAuction(
        [tokenContractAddress as `0x${string}`, tokenId],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.settleAuction(
          [tokenContractAddress as `0x${string}`, tokenId],
          {
            gas: estimatedGas,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (err) {
      return Promise.reject(err as BaseError);
    }
  }
}
