//aksv11.ts
// Class for Zora Asks V1.1 Module

import type { BaseError, PublicClient, TestClient, WalletClient } from "viem";
import { asksV11Contract as asksV11ABI } from "./abi/asksv11abi.js";
import { type AllZoraContractNames, zoraAddresses } from "./addresses.js";
import { BaseContract } from "./basecontract.js";
import type { AskStructOutput } from "./types.js";
import type { ContractWriteReturnType } from "./types/contracttypes.js";
import { validateAndParseAddress } from "./utils.js";

export type AsksV11AbiType = typeof asksV11ABI;

export class AsksV11 extends BaseContract<
  AllZoraContractNames,
  AsksV11AbiType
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
      asksV11ABI,
      "AsksV1_1",
      zoraAddresses,
      contractAddress,
    );
  }

  // View Methods [Getters]

  // askForNFT
  // @param {string} inputAddress - Address of the token contract
  // @param {BigNumberish} inputTokenId - Token ID
  // @returns {Promise<AskStruct>} - Ask data for the NFT
  public async fetchAskForNFT(
    inputAddress: string,
    tokenId: bigint,
  ): Promise<
    readonly [`0x${string}`, `0x${string}`, `0x${string}`, number, bigint]
  > {
    return this.contract.read.askForNFT([
      inputAddress as `0x${string}`,
      tokenId,
    ]);
  }

  // erc721TransferHelper
  // @returns {string} - Contract address of deployer erc721 transfer helper
  // @note This is here as a helper
  public async fetchERC721TransferHelper(): Promise<string> {
    return this.contract.read.erc721TransferHelper();
  }

  // Write Methods [Transactions]

  // Create Ask
  // @param {string} inputAddress - Address of the token contract
  // @param {BigNumberish} inputTokenId - Token ID
  // @param {BigNumberish} askPrice - Ask price
  // @param {string} askCurrency - Ask currency contract address
  // @param {string} sellerFundsRecipient - Address of the funds recipient
  // @param {BigNumberish} findersFeeBPS - Finders fee BPS
  // @returns {Promise<ContractTransaction>} - Transaction object
  public async createAsk(
    tokenContractAddress: string,
    tokenId: bigint,
    askPrice: bigint,
    askCurrency: string,
    sellerFundsRecipient: string,
    findersFeeBPS: number,
  ): Promise<ContractWriteReturnType<AsksV11AbiType, "createAsk">> {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(tokenContractAddress);
      validateAndParseAddress(sellerFundsRecipient);
      validateAndParseAddress(askCurrency);
    } catch (err) {
      return Promise.reject(err);
    }
    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.createAsk(
        [
          tokenContractAddress as `0x${string}`,
          tokenId,
          askPrice,
          askCurrency as `0x${string}`,
          sellerFundsRecipient as `0x${string}`,
          findersFeeBPS,
        ],
        {
          account: account,
        },
      );
      const simulated = await this.contract.simulate.createAsk(
        [
          tokenContractAddress as `0x${string}`,
          tokenId,
          askPrice,
          askCurrency as `0x${string}`,
          sellerFundsRecipient as `0x${string}`,
          findersFeeBPS,
        ],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.createAsk(
          [
            tokenContractAddress as `0x${string}`,
            tokenId,
            askPrice,
            askCurrency as `0x${string}`,
            sellerFundsRecipient as `0x${string}`,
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

  // setAskPrice
  // @param {string} inputAddress - Address of the token contract
  // @param {BigNumberish} inputTokenId - Token ID
  // @param {BigNumberish} askPrice - Ask price
  // @param {string} askCurrency - Ask currency contract address
  // @returns {Promise<ContractTransaction>} - Transaction object
  public async setAskPrice(
    tokenContractAddress: string,
    tokenId: bigint,
    askPrice: bigint,
    askCurrency: string,
  ): Promise<ContractWriteReturnType<AsksV11AbiType, "setAskPrice">> {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(tokenContractAddress);
      validateAndParseAddress(askCurrency);
    } catch (err) {
      return Promise.reject(err);
    }

    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.setAskPrice(
        [
          tokenContractAddress as `0x${string}`,
          tokenId,
          askPrice,
          askCurrency as `0x${string}`,
        ],
        {
          account: (this.client as WalletClient).account,
        },
      );
      const simulated = await this.contract.simulate.setAskPrice(
        [
          tokenContractAddress as `0x${string}`,
          tokenId,
          askPrice,
          askCurrency as `0x${string}`,
        ],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.setAskPrice(
          [
            tokenContractAddress as `0x${string}`,
            tokenId,
            askPrice,
            askCurrency as `0x${string}`,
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

  // cancelAsk
  // @param {string} inputAddress - Address of the token contract
  // @param {BigNumberish} inputTokenId - Token ID
  // @returns {Promise<ContractTransaction>} - Transaction object
  public async cancelAsk(
    tokenContractAddress: string,
    tokenId: bigint,
  ): Promise<ContractWriteReturnType<AsksV11AbiType, "cancelAsk">> {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(tokenContractAddress);
    } catch (err) {
      return Promise.reject(err);
    }

    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.cancelAsk(
        [tokenContractAddress as `0x${string}`, tokenId],
        {
          account: account,
        },
      );
      const simulated = await this.contract.simulate.cancelAsk(
        [tokenContractAddress as `0x${string}`, tokenId],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.cancelAsk(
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

  // fillAsk
  // @param {string} inputAddress - Address of the token contract
  // @param {BigNumberish} inputTokenId - Token ID
  // @param {string} fillCurrency - Fill currency contract address
  // @param {BigNumberish} fillAmount - Fill amount
  // @param {string} finder - Address of the finder
  // @param {string} amount - optional amount in ETH (payable)
  // @returns {Promise<ContractTransaction>} - Transaction object
  public async fillAsk(
    tokenContractAddress: string,
    tokenId: bigint,
    fillCurrency: string,
    fillAmount: bigint,
    finder: string,
    amount?: bigint,
  ): Promise<ContractWriteReturnType<AsksV11AbiType, "fillAsk">> {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(tokenContractAddress);
      validateAndParseAddress(fillCurrency);
      validateAndParseAddress(finder);
    } catch (err) {
      return Promise.reject(err);
    }
    const account = this.getAccount();

    if (amount) {
      try {
        const estimatedGas = await this.contract.estimateGas.fillAsk(
          [
            tokenContractAddress as `0x${string}`,
            tokenId,
            fillCurrency as `0x${string}`,
            fillAmount,
            finder as `0x${string}`,
          ],
          {
            value: amount,
            account: account,
          },
        );
        const simulated = await this.contract.simulate.fillAsk(
          [
            tokenContractAddress as `0x${string}`,
            tokenId,
            fillCurrency as `0x${string}`,
            fillAmount,
            finder as `0x${string}`,
          ],
          {
            value: amount,
            gas: estimatedGas,
          },
        );

        return {
          simulation: simulated,
          transaction: await this.contract.write.fillAsk(
            [
              tokenContractAddress as `0x${string}`,
              tokenId,
              fillCurrency as `0x${string}`,
              fillAmount,
              finder as `0x${string}`,
            ],
            {
              value: amount,
              account: account,
              gas: estimatedGas,
              chain: this.chain,
            },
          ),
        };
      } catch (err) {
        return Promise.reject(err as BaseError);
      }
    } else {
      try {
        const estimatedGas = await this.contract.estimateGas.fillAsk(
          [
            tokenContractAddress as `0x${string}`,
            tokenId,
            fillCurrency as `0x${string}`,
            fillAmount,
            finder as `0x${string}`,
          ],
          {
            account: account,
            // TS making me put this here
            // @note - caution: ensure this works
            value: BigInt(0),
          },
        );
        const simulated = await this.contract.simulate.fillAsk(
          [
            tokenContractAddress as `0x${string}`,
            tokenId,
            fillCurrency as `0x${string}`,
            fillAmount,
            finder as `0x${string}`,
          ],
          {
            // TS making me put this here
            // @note - caution: ensure this works
            value: BigInt(0),
            gas: estimatedGas,
          },
        );

        return {
          simulation: simulated,
          transaction: await this.contract.write.fillAsk(
            [
              tokenContractAddress as `0x${string}`,
              tokenId,
              fillCurrency as `0x${string}`,
              fillAmount,
              finder as `0x${string}`,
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
}
