//reserveAuctionFindersETH.ts
// Class for Zora V3 Reserve Auction Modules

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
import { type AllZoraContractNames, zoraAddresses } from "./addresses.js";
import type { AuctionStructOutputFindersETH } from "./types.js";
import { chainIdToNetwork, validateAndParseAddress } from "./utils.js";

import { reserveAuctionFindersETHContract } from "./abi/reserveAuctionFindersETHabi.js";
import { BaseContract } from "./basecontract.js";
import type { ContractWriteReturnType } from "./types/contracttypes.js";

export type ReserveAuctionFindersETHAbi =
  typeof reserveAuctionFindersETHContract;
export class ReserveAuctionFindersETH extends BaseContract<
  AllZoraContractNames,
  ReserveAuctionFindersETHAbi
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
      reserveAuctionFindersETHContract,
      "ReserveAuctionFindersEth",
      zoraAddresses,
      contractAddress,
    );
  }

  // View Methods [Getters]

  // auctionForNFT
  // @param {string} inputAddress - Address of the token contract
  // @param {BigNumberish} inputTokenId - Token ID
  public async fetchAuctionForNFT(
    inputAddress: string,
    inputTokenId: bigint,
  ): Promise<
    readonly [
      `0x${string}`,
      bigint,
      `0x${string}`,
      bigint,
      `0x${string}`,
      number,
      number,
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
  // @returns {string} - Contract address of deployer erc721 transfer helper
  // @note This is here as a helper
  public async fetchERC721TransferHelper(): Promise<string> {
    return this.contract.read.erc721TransferHelper();
  }

  // Write Methods [Transactions]

  // createAuction
  // @param {string} tokenContractAddress - Address of the token contract
  // @param {BigNumberish} tokenId - Token ID
  // @param {BigNumberish} duration - Auction duration (unspecified units in natspec)
  // @param {BigNumberish} reservePrice - Auction reserve price
  // @param {string} sellerFundsRecipient - Address of the funds recipient
  // @param {BigNumberish} startTime - Auction start time
  // @param {BigNumberish} findersFeeBPS - Auction finders fee BPS
  // @returns {Promise<ContractTransaction>}
  public async createAuction(
    tokenContractAddress: string,
    tokenId: bigint,
    duration: bigint,
    reservePrice: bigint,
    sellerFundsRecipient: string,
    startTime: bigint,
    findersFeeBPS: bigint,
  ): Promise<
    ContractWriteReturnType<ReserveAuctionFindersETHAbi, "createAuction">
  > {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(tokenContractAddress);
      validateAndParseAddress(sellerFundsRecipient);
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
          findersFeeBPS,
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
          findersFeeBPS,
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
            findersFeeBPS,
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
    ContractWriteReturnType<ReserveAuctionFindersETHAbi, "cancelAuction">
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
  // @param {string} amount - Amount of ETH to send (payable function)
  // @param {string} tokenContractAddress - Address of the token contract
  // @param {BigNumberish} tokenId - Token ID
  // @returns {Promise<ContractTransaction>}
  public async createBid(
    amount: bigint,
    tokenContractAddress: string,
    tokenId: bigint,
    finderAddress: string,
  ): Promise<
    ContractWriteReturnType<ReserveAuctionFindersETHAbi, "createBid">
  > {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(tokenContractAddress);
      validateAndParseAddress(finderAddress);
    } catch (err) {
      return Promise.reject(err);
    }
    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.createBid(
        [
          tokenContractAddress as `0x${string}`,
          tokenId,
          finderAddress as `0x${string}`,
        ],
        {
          account: (this.client as WalletClient).account,
          value: amount,
        },
      );
      const simulated = await this.contract.simulate.createBid(
        [
          tokenContractAddress as `0x${string}`,
          tokenId,
          finderAddress as `0x${string}`,
        ],
        {
          value: amount,
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.createBid(
          [
            tokenContractAddress as `0x${string}`,
            tokenId,
            finderAddress as `0x${string}`,
          ],
          {
            value: amount,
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

  // setAuctionReservePrice
  // @param {string} tokenContractAddress - Address of the token contract
  // @param {BigNumberish} tokenId - Token ID
  // @param {BigNumberish} reservePrice - Auction reserve price
  // @returns {Promise<ContractTransaction>}
  public async setAuctionReservePrice(
    tokenContractAddress: string,
    tokenId: bigint,
    reservePrice: bigint,
  ): Promise<
    ContractWriteReturnType<
      ReserveAuctionFindersETHAbi,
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
    ContractWriteReturnType<ReserveAuctionFindersETHAbi, "settleAuction">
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
