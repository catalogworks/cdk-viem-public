//reserveAuctionFindersERC20.ts
// Class for Zora V3 Reserve Auction Modules

import { type AllZoraContractNames, zoraAddresses } from "./addresses.js";
import type { AuctionStructOutputFindersERC20 } from "./types.js";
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

import { reserveAuctionFindersERC20Contract } from "./abi/reserveAuctionFindersERC20abi.js";
import { BaseContract } from "./basecontract.js";
import type { ContractWriteReturnType } from "./types/contracttypes.js";

export type ReserveAuctionFindersERC20Abi =
  typeof reserveAuctionFindersERC20Contract;

export class ReserveAuctionFindersERC20 extends BaseContract<
  AllZoraContractNames,
  ReserveAuctionFindersERC20Abi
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
      reserveAuctionFindersERC20Contract,
      "ReserveAuctionFindersErc20",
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
  // @param {BigNumberish} duration - Duration of auction in units
  // @param {BigNumberish} reservePrice - Reserve price of auction in units
  // @param {string} sellerFundsRecipient - Address of funds recipient
  // @param {BigNumberish} startTime - Start time of auction in seconds
  // @param {string} bidCurrency - ERC20 token address
  // @param {BigNumberish} findersFeeBPS - Finders fee in units
  // @returns {Promise<ContractTransaction>}
  public async createAuction(
    tokenContractAddress: string,
    tokenId: bigint,
    duration: bigint,
    reservePrice: bigint,
    sellerFundsRecipient: string,
    startTime: bigint,
    bidCurrency: string,
    findersFeeBPS: bigint,
  ): Promise<
    ContractWriteReturnType<ReserveAuctionFindersERC20Abi, "createAuction">
  > {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(tokenContractAddress);
      validateAndParseAddress(sellerFundsRecipient);
      validateAndParseAddress(bidCurrency);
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
          bidCurrency as `0x${string}`,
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
            bidCurrency as `0x${string}`,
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
    ContractWriteReturnType<ReserveAuctionFindersERC20Abi, "cancelAuction">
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
  // @param {BigNumberish} amount - Amount of bid
  // @param {string} payableAmount - amount (in eth, payable)
  // @returns {Promise<ContractTransaction>}
  public async createBid(
    tokenContractAddress: string,
    tokenId: bigint,
    amount: bigint,
    finderAddress: string,
    payableAmount?: bigint,
  ): Promise<
    ContractWriteReturnType<ReserveAuctionFindersERC20Abi, "createBid">
  > {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(tokenContractAddress);
      validateAndParseAddress(finderAddress);
    } catch (err) {
      return Promise.reject(err);
    }
    const account = this.getAccount();

    if (payableAmount) {
      try {
        const estimatedGas = await this.contract.estimateGas.createBid(
          [
            tokenContractAddress as `0x${string}`,
            tokenId,
            amount,
            finderAddress as `0x${string}`,
          ],
          {
            account: (this.client as WalletClient).account,
            value: payableAmount,
          },
        );
        const simulated = await this.contract.simulate.createBid(
          [
            tokenContractAddress as `0x${string}`,
            tokenId,
            amount,
            finderAddress as `0x${string}`,
          ],
          {
            value: payableAmount,
            gas: estimatedGas,
          },
        );

        return {
          simulation: simulated,
          transaction: await this.contract.write.createBid(
            [
              tokenContractAddress as `0x${string}`,
              tokenId,
              amount,
              finderAddress as `0x${string}`,
            ],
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
          [
            tokenContractAddress as `0x${string}`,
            tokenId,
            amount,
            finderAddress as `0x${string}`,
          ],
          {
            account: (this.client as WalletClient).account,
            value: BigInt(0),
          },
        );
        const simulated = await this.contract.simulate.createBid(
          [
            tokenContractAddress as `0x${string}`,
            tokenId,
            amount,
            finderAddress as `0x${string}`,
          ],
          {
            value: BigInt(0),
            gas: estimatedGas,
          },
        );

        return {
          simulation: simulated,
          transaction: await this.contract.write.createBid(
            [
              tokenContractAddress as `0x${string}`,
              tokenId,
              amount,
              finderAddress as `0x${string}`,
            ],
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
  // @param {BigNumberish} reservePrice - Reserve price of auction in units
  // @returns {Promise<ContractTransaction>}
  public async setAuctionReservePrice(
    tokenContractAddress: string,
    tokenId: bigint,
    reservePrice: bigint,
  ): Promise<
    ContractWriteReturnType<
      ReserveAuctionFindersERC20Abi,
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
    ContractWriteReturnType<ReserveAuctionFindersERC20Abi, "settleAuction">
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
