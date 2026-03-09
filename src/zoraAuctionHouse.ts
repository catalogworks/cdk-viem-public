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
  zeroAddress,
} from "viem";
import { type AllZoraContractNames, zoraAddresses } from "./addresses.js";
import {
  chainIdToNetwork,
  validateAndParseAddress,
  validateBytes32,
  validateBytes32Array,
  validateURI,
} from "./utils.js";

import { zoraAuctionContract } from "./abi/zoraAuctionHouseabi.js";
import { BaseContract } from "./basecontract.js";
import type { ContractWriteReturnType } from "./types/contracttypes.js";

export type ZoraAuctionAbi = typeof zoraAuctionContract;

export class ZoraAuctionHouse extends BaseContract<
  AllZoraContractNames,
  ZoraAuctionAbi
> {
  constructor(
    signerOrProvider: WalletClient | PublicClient | TestClient,
    chainId: 1 | 5 | 1337,
    contractAddress?: `0x${string}`,
  ) {
    super(
      signerOrProvider,
      chainId,
      zoraAuctionContract,
      "AuctionHouse",
      zoraAddresses,
      contractAddress,
    );
  }

  // View Methods

  public async fetchAuction(auctionId: bigint): Promise<
    readonly [
      bigint, // tokenId
      `0x${string}`, // tokenContract
      boolean, // approved
      bigint, // amount
      bigint, // duration
      bigint, // firstBidTime
      bigint, // reservePrice
      number, // curatorFeePercentages
      `0x${string}`, // tokenOwner
      `0x${string}`, // bidder
      `0x${string}`, // curator
      `0x${string}`, // auctionCurrency
    ]
  > {
    return this.contract.read.auctions([auctionId]);
  }

  // Write Methods
  public async createAuction(
    tokenId: bigint,
    duration: bigint,
    reservePrice: bigint,
    curator: string,
    curatorFeePercentage: number,
    auctionCurrency: string,
    tokenAddress: string,
  ): Promise<ContractWriteReturnType<ZoraAuctionAbi, "createAuction">> {
    try {
      this.ensureNotReadOnly();
    } catch (error) {
      return Promise.reject(error);
    }

    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.createAuction(
        [
          tokenId,
          tokenAddress as `0x${string}`,
          duration,
          reservePrice,
          curator as `0x${string}`,
          curatorFeePercentage,
          auctionCurrency as `0x${string}`,
        ],
        {
          account: (this.client as WalletClient).account,
        },
      );
      const simulated = await this.contract.simulate.createAuction(
        [
          tokenId,
          tokenAddress as `0x${string}`,
          duration,
          reservePrice,
          curator as `0x${string}`,
          curatorFeePercentage,
          auctionCurrency as `0x${string}`,
        ],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.createAuction(
          [
            tokenId,
            tokenAddress as `0x${string}`,
            duration,
            reservePrice,
            curator as `0x${string}`,
            curatorFeePercentage,
            auctionCurrency as `0x${string}`,
          ],
          {
            gas: estimatedGas,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (error) {
      return Promise.reject(error as BaseError);
    }
  }

  public async setAuctionApproval(
    auctionId: bigint,
    approved: boolean,
  ): Promise<ContractWriteReturnType<ZoraAuctionAbi, "setAuctionApproval">> {
    try {
      this.ensureNotReadOnly();
    } catch (error) {
      return Promise.reject(error);
    }
    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.setAuctionApproval(
        [auctionId, approved],
        {
          account: (this.client as WalletClient).account,
        },
      );

      const simulated = await this.contract.simulate.setAuctionApproval(
        [auctionId, approved],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.setAuctionApproval(
          [auctionId, approved],
          {
            gas: estimatedGas,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (error) {
      return Promise.reject(error as BaseError);
    }
  }

  public async setAuctionReservePrice(
    auctionId: bigint,
    reservePrice: bigint,
  ): Promise<
    ContractWriteReturnType<ZoraAuctionAbi, "setAuctionReservePrice">
  > {
    try {
      this.ensureNotReadOnly();
    } catch (error) {
      return Promise.reject(error);
    }

    const account = this.getAccount();

    try {
      const estimatedGas =
        await this.contract.estimateGas.setAuctionReservePrice(
          [auctionId, reservePrice],
          {
            account: (this.client as WalletClient).account,
          },
        );

      const simulated = await this.contract.simulate.setAuctionReservePrice(
        [auctionId, reservePrice],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.setAuctionReservePrice(
          [auctionId, reservePrice],
          {
            gas: estimatedGas,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (error) {
      return Promise.reject(error as BaseError);
    }
  }

  public async createBid(
    auctionId: bigint,
    amount: bigint,
  ): Promise<ContractWriteReturnType<ZoraAuctionAbi, "createBid">> {
    try {
      this.ensureNotReadOnly();
    } catch (error) {
      return Promise.reject(error);
    }
    const account = this.getAccount();

    const res = await this.contract.read.auctions([auctionId]);
    const auctionCurrency = res[11];

    if (auctionCurrency === zeroAddress) {
      try {
        const estimatedGas = await this.contract.estimateGas.createBid(
          [auctionId, amount],
          {
            account: (this.client as WalletClient).account,
            value: amount,
          },
        );
        const simulated = await this.contract.simulate.createBid(
          [auctionId, amount],
          {
            value: amount,
            gas: estimatedGas,
          },
        );

        return {
          simulation: simulated,
          transaction: await this.contract.write.createBid(
            [auctionId, amount],
            {
              value: amount,
              gas: estimatedGas,
              account: account,
              chain: this.chain,
            },
          ),
        };
      } catch (error) {
        return Promise.reject(error as BaseError);
      }
    } else {
      try {
        const estimatedGas = await this.contract.estimateGas.createBid(
          [auctionId, amount],
          {
            account: (this.client as WalletClient).account,
            value: BigInt(0),
          },
        );
        const simulated = await this.contract.simulate.createBid(
          [auctionId, amount],
          {
            value: BigInt(0),
            gas: estimatedGas,
          },
        );

        return {
          simulation: simulated,
          transaction: await this.contract.write.createBid(
            [auctionId, amount],
            {
              value: BigInt(0),
              gas: estimatedGas,
              account: account,
              chain: this.chain,
            },
          ),
        };
      } catch (error) {
        return Promise.reject(error as BaseError);
      }
    }
  }

  public async endAuction(
    auctionId: bigint,
  ): Promise<ContractWriteReturnType<ZoraAuctionAbi, "endAuction">> {
    try {
      this.ensureNotReadOnly();
    } catch (error) {
      return Promise.reject(error);
    }
    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.endAuction(
        [auctionId],
        {
          account: (this.client as WalletClient).account,
        },
      );
      const simulated = await this.contract.simulate.endAuction([auctionId], {
        gas: estimatedGas,
      });

      return {
        simulation: simulated,
        transaction: await this.contract.write.endAuction([auctionId], {
          gas: estimatedGas,
          account: account,
          chain: this.chain,
        }),
      };
    } catch (error) {
      return Promise.reject(error as BaseError);
    }
  }

  public async cancelAuction(
    auctionId: bigint,
  ): Promise<ContractWriteReturnType<ZoraAuctionAbi, "cancelAuction">> {
    try {
      this.ensureNotReadOnly();
    } catch (error) {
      return Promise.reject(error);
    }
    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.cancelAuction(
        [auctionId],
        {
          account: (this.client as WalletClient).account,
        },
      );
      const simulated = await this.contract.simulate.cancelAuction(
        [auctionId],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.cancelAuction([auctionId], {
          gas: estimatedGas,
          account: account,
          chain: this.chain,
        }),
      };
    } catch (error) {
      return Promise.reject(error as BaseError);
    }
  }
}
