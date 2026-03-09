// offersv1.ts
// Class for Zora V3 Offers Module (V1)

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
import type { OfferStructOutput } from "./types.js";
import { chainIdToNetwork, validateAndParseAddress } from "./utils.js";

import { offersV1Contract } from "./abi/offersv1abi.js";
import { BaseContract } from "./basecontract.js";
import type { ContractWriteReturnType } from "./types/contracttypes.js";

export type OffersV1Abi = typeof offersV1Contract;

export class OffersV1 extends BaseContract<AllZoraContractNames, OffersV1Abi> {
  // constructor
  constructor(
    signerOrProvider: WalletClient | PublicClient | TestClient,
    chainId: 1 | 5 | 1337,
    contractAddress?: `0x${string}`,
  ) {
    super(
      signerOrProvider,
      chainId,
      offersV1Contract,
      "OffersV1",
      zoraAddresses,
      contractAddress,
    );
  }

  // View Methods [Getters]

  // fetchOffers
  // @param {string} inputAddress - Address of the token contract
  // @param {BigNumberish} inputTokenId - Token ID
  // @param {BigNumberish} inputOfferId - Offer ID
  // @returns {Promise<OfferStruct>} - Offer data for the NFT
  public async fetchOffers(
    inputAddress: string,
    inputTokenId: bigint,
    inputOfferId: bigint,
  ): Promise<readonly [`0x${string}`, `0x${string}`, number, bigint]> {
    return this.contract.read.offers([
      inputAddress as `0x${string}`,
      inputTokenId,
      inputOfferId,
    ]);
  }

  // fetchOffersForNFT
  // @param {string} inputAddress - Address of the token contract
  // @param {BigNumberish} inputTokenId - Token ID
  // @param {BigNumberish} length - Length of the array (?) unclear why from reading documentation
  // @returns {Promise<BigNumberish>} - Offer IDs for the NFT
  public async fetchOffersForNFT(
    inputAddress: string,
    tokenId: bigint,
    length: bigint,
  ): Promise<bigint> {
    return this.contract.read.offersForNFT([
      inputAddress as `0x${string}`,
      tokenId,
      length,
    ]);
  }

  // Write Methods [Transactions]

  // createOffer
  // @param {string} tokenContractAddress - Address of the token contract
  // @param {BigNumberish} tokenId - Token ID
  // @param {string} offerCurrency - Address of the ERC20/ETH contract
  // @param {BigNumberish} offerAmount - Amount of the offer
  // @param {BigNumberish} findersFeeBPS - Finders fee in BPS
  // @param {string} amount - optional payable amount in ETH
  // @returns {Promise<ContractTransaction>} - Contract transaction object
  public async createOffer(
    tokenContractAddress: string,
    tokenId: bigint,
    offerCurrency: string,
    offerAmount: bigint,
    findersFeeBPS: number,
    amount?: bigint,
  ): Promise<ContractWriteReturnType<OffersV1Abi, "createOffer">> {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(tokenContractAddress);
      validateAndParseAddress(offerCurrency);
    } catch (err) {
      return Promise.reject(err);
    }

    const account = this.getAccount();

    if (amount) {
      try {
        const simulated = await this.contract.simulate.createOffer(
          [
            tokenContractAddress as `0x${string}`,
            tokenId,
            offerCurrency as `0x${string}`,
            offerAmount,
            findersFeeBPS,
          ],
          {
            value: amount,
          },
        );

        return {
          simulation: simulated,
          transaction: await this.contract.write.createOffer(
            [
              tokenContractAddress as `0x${string}`,
              tokenId,
              offerCurrency as `0x${string}`,
              offerAmount,
              findersFeeBPS,
            ],
            {
              value: amount,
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
        const simulated = await this.contract.simulate.createOffer(
          [
            tokenContractAddress as `0x${string}`,
            tokenId,
            offerCurrency as `0x${string}`,
            offerAmount,
            findersFeeBPS,
          ],
          {
            value: BigInt(0),
          },
        );

        return {
          simulation: simulated,
          transaction: await this.contract.write.createOffer(
            [
              tokenContractAddress as `0x${string}`,
              tokenId,
              offerCurrency as `0x${string}`,
              offerAmount,
              findersFeeBPS,
            ],
            {
              value: BigInt(0),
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

  // setOfferAmount
  // @param {string} tokenContractAddress - Address of the token contract
  // @param {BigNumberish} tokenId - Token ID
  // @param {BigNumberish} offerId - Offer ID
  // @param {string} offerCurrency - Address of the ERC20/ETH contract
  // @param {BigNumberish} offerAmount - Amount of the offer
  // @param {string} amount - optional payable amount in ETH
  // @returns {Promise<ContractTransaction>} - Contract transaction object
  public async setOfferAmount(
    tokenContractAddress: string,
    tokenId: bigint,
    offerId: bigint,
    offerCurrency: string,
    offerAmount: bigint,
    amount?: bigint,
  ): Promise<ContractWriteReturnType<OffersV1Abi, "setOfferAmount">> {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(tokenContractAddress);
      validateAndParseAddress(offerCurrency);
    } catch (err) {
      return Promise.reject(err);
    }
    const account = this.getAccount();

    if (amount) {
      try {
        const simulated = await this.contract.simulate.setOfferAmount(
          [
            tokenContractAddress as `0x${string}`,
            tokenId,
            offerId,
            offerCurrency as `0x${string}`,
            offerAmount,
          ],
          {
            value: amount,
          },
        );

        return {
          simulation: simulated,
          transaction: await this.contract.write.setOfferAmount(
            [
              tokenContractAddress as `0x${string}`,
              tokenId,
              offerId,
              offerCurrency as `0x${string}`,
              offerAmount,
            ],
            {
              value: amount,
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
        const simulated = await this.contract.simulate.setOfferAmount(
          [
            tokenContractAddress as `0x${string}`,
            tokenId,
            offerId,
            offerCurrency as `0x${string}`,
            offerAmount,
          ],
          {
            value: BigInt(0),
          },
        );

        return {
          simulation: simulated,
          transaction: await this.contract.write.setOfferAmount(
            [
              tokenContractAddress as `0x${string}`,
              tokenId,
              offerId,
              offerCurrency as `0x${string}`,
              offerAmount,
            ],
            {
              value: BigInt(0),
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

  // cancelOffer
  // @param {string} tokenContractAddress - Address of the token contract
  // @param {BigNumberish} tokenId - Token ID
  // @param {BigNumberish} offerId - Offer ID
  // @returns {Promise<ContractTransaction>} - Contract transaction object
  public async cancelOffer(
    tokenContractAddress: string,
    tokenId: bigint,
    offerId: bigint,
  ): Promise<ContractWriteReturnType<OffersV1Abi, "cancelOffer">> {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(tokenContractAddress);
    } catch (err) {
      return Promise.reject(err);
    }
    const account = this.getAccount();

    try {
      const simulated = await this.contract.simulate.cancelOffer(
        [tokenContractAddress as `0x${string}`, tokenId, offerId],
        {},
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.cancelOffer(
          [tokenContractAddress as `0x${string}`, tokenId, offerId],
          {
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (err) {
      return Promise.reject(err as BaseError);
    }
  }

  // fillOffer
  // @param {string} tokenContractAddress - Address of the token contract
  // @param {BigNumberish} tokenId - Token ID
  // @param {BigNumberish} offerId - Offer ID
  // @param {string} offerCurrency - Address of the ERC20/ETH contract
  // @param {BigNumberish} offerAmount - Amount of the offer
  // @param {string} finderAddress - Address of the finder
  // @returns {Promise<ContractTransaction>} - Contract transaction object
  public async fillOffer(
    tokenContractAddress: string,
    tokenId: bigint,
    offerId: bigint,
    offerCurrency: string,
    offerAmount: bigint,
    finderAddress: string,
  ): Promise<ContractWriteReturnType<OffersV1Abi, "fillOffer">> {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(tokenContractAddress);
      validateAndParseAddress(offerCurrency);
      validateAndParseAddress(finderAddress);
    } catch (err) {
      return Promise.reject(err);
    }

    const account = this.getAccount();

    try {
      const simulated = await this.contract.simulate.fillOffer(
        [
          tokenContractAddress as `0x${string}`,
          tokenId,
          offerId,
          offerCurrency as `0x${string}`,
          offerAmount,
          finderAddress as `0x${string}`,
        ],
        {},
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.fillOffer(
          [
            tokenContractAddress as `0x${string}`,
            tokenId,
            offerId,
            offerCurrency as `0x${string}`,
            offerAmount,
            finderAddress as `0x${string}`,
          ],
          {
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
