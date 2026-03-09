// catalogcosigns.ts
// Class for CatalogCosigns shared contract

import { type AllCatalogContractNames, addresses } from "./addresses.js";
import {
  validateAndParseAddress,
  validateBytes32,
  validateBytes32Array,
  validateURI,
} from "./utils.js";

import {
  type BaseError,
  type PublicClient,
  type TestClient,
  type WalletClient,
  encodeFunctionData,
} from "viem";

import { catalogCosignsContract as CatalogCosignsABI } from "./abi/catalogcosignsabi.js";
import { BaseContract } from "./basecontract.js";
import type { CosignTokenInfoOutput } from "./types.js";
import type {
  ContractWriteReturnType,
  WriteableFunctionNames,
} from "./types/contracttypes.js";

export type CatalogCosignsABIType = typeof CatalogCosignsABI;
type FunctionName = Extract<
  CatalogCosignsABIType[number],
  { type: "function" }
>["name"];

export type CatalogCosignsWriteFunctionNames =
  WriteableFunctionNames<CatalogCosignsABIType>;

export class CatalogCosigns extends BaseContract<
  AllCatalogContractNames,
  CatalogCosignsABIType
> {
  constructor(
    signerOrProvider: WalletClient | PublicClient | TestClient,
    chainId: 8453 | 84532 | 1337,
    contractAddress?: `0x${string}`,
  ) {
    super(
      signerOrProvider,
      chainId,
      CatalogCosignsABI,
      "cosigns",
      addresses,
      contractAddress,
    );
  }

  // VIEW METHODS

  /**
   * Fetches the URI for a given token ID.
   * @param tokenId - The ID of the token.
   * @returns A promise that resolves to the URI of the token.
   */
  public async fetchURI(tokenId: bigint): Promise<string> {
    return this.contract.read.uri([tokenId]);
  }

  /**
   * Fetches information for a given token ID.
   * @param tokenId - The ID of the token.
   * @returns A promise that resolves to an object containing the token's information.
   */
  public async fetchTokenInfo(tokenId: bigint): Promise<CosignTokenInfoOutput> {
    return this.contract.read.tokenInfo([tokenId]);
  }

  /**
   * Fetches information for a given token by its record.
   * @param L1ContractAddress - The L1 contract address of the token.
   * @param L1TokenId - The L1 token ID of the token.
   * @returns A promise that resolves to an object containing the token's information.
   */
  public async fetchTokenInfoByRecord(
    L1ContractAddress: `0x${string}`,
    L1TokenId: bigint,
  ): Promise<CosignTokenInfoOutput> {
    return this.contract.read.tokenInfoByRecord([L1TokenId, L1ContractAddress]);
  }

  /**
   * Fetches the name of the contract.
   * @returns A promise that resolves to the name of the contract.
   */
  public async fetchContractName(): Promise<string> {
    return this.contract.read.contractName();
  }

  /**
   * Fetches the URI of the contract.
   * @returns A promise that resolves to the metadata URI of the contract.
   */
  public async fetchContractURI(): Promise<string> {
    return this.contract.read.contractURI();
  }

  /**
   * Fetches the price of the token.
   * @returns A promise that resolves to the price of the token.
   */
  public async fetchTokenPrice(): Promise<bigint> {
    return this.contract.read.tokenPrice();
  }

  /**
   * Fetches the platform fee.
   * @returns A promise that resolves to the platform fee.
   */
  public async fetchPlatformFee(): Promise<bigint> {
    return this.contract.read.platformFee();
  }

  /**
   * Fetches the recipient of the platform fee.
   * @returns A promise that resolves to the address of the platform fee recipient.
   */
  public async fetchPlatformFeeRecipient(): Promise<string> {
    return this.contract.read.platformFeeRecipient();
  }

  /**
   * Fetches the artist fee.
   * @returns A promise that resolves to the artist fee.
   */
  public async fetchArtistFee(): Promise<bigint> {
    return this.contract.read.artistFee();
  }

  /**
   * Fetches the token ID for a given token contract and token ID.
   * @param tokenContract - The contract of the token.
   * @param tokenId - The ID of the token.
   * @returns A promise that resolves to the token ID.
   */
  public async fetchTokenId(
    tokenContract: `0x${string}`,
    tokenId: bigint,
  ): Promise<bigint> {
    return this.contract.read.getTokenId([tokenContract, tokenId]);
  }

  /**
   * Fetches the L1 details for a given token ID.
   * @param tokenId - The ID of the token.
   * @returns A promise that resolves to the L1 details of the token (contractAddress, tokenId).
   */
  public async fetchL1Details(
    tokenId: bigint,
  ): Promise<readonly [`0x${string}`, bigint]> {
    return this.contract.read.getL1Details([tokenId]);
  }

  /**
   * Fetches the authorization permission for a given address.
   * @param inputAddress - The address to check for authorization permission.
   * @returns A promise that resolves to the authorization permission of the address.
   */
  public async fetchAuthPermission(
    inputAddress: `0x${string}`,
  ): Promise<bigint> {
    return this.contract.read.authPermissions([inputAddress]);
  }

  /**
   * Fetches the owner of the contract.
   * @returns A promise that resolves to the address of the contract owner.
   */
  public async fetchContractOwner(): Promise<string> {
    return this.contract.read.owner();
  }

  /**
   * Fetches the referral fee percentage for a given token ID.
   * @param tokenId - The ID of the token.
   * @returns A promise that resolves to the referral fee percentage of the token.
   */
  public async fetchReferralFeePercentageForToken(
    tokenId: bigint,
  ): Promise<bigint> {
    return this.contract.read.referralRewards([tokenId]);
  }

  /**
   * Fetches the metadata of the contract.
   * @returns A promise that resolves to the metadata of the contract.
   */
  public async fetchContractMetadata(): Promise<string> {
    return this.contract.read.contractMetadata();
  }

  // use to build multicalls
  /**
   * Fetches the encoded function call for a given function name and inputs.
   * @param inputFunctionName - The name of the function.
   * @param inputs - The inputs for the function.
   * @returns A promise that resolves to the encoded function call.
   */
  public async fetchEncodedFunctionCall(
    inputFunctionName: FunctionName,
    // biome-ignore lint/suspicious/noExplicitAny: type is inferred at encodeFunctionData call
    inputs: any[],
  ): Promise<`0x${string}`> {
    try {
      const encodedCall = encodeFunctionData({
        abi: this.contract.abi,
        functionName: inputFunctionName,
        // biome-ignore lint/suspicious/noExplicitAny: see above
        args: inputs as any,
      });

      return encodedCall;
    } catch (e) {
      return Promise.reject(e);
    }
  }

  /**
   * Fetches the balance of a given account for a given token ID.
   * @param account - The address of the account.
   * @param tokenId - The ID of the token.
   * @returns A promise that resolves to the balance of the account for the token.
   */
  public async fetchBalanceOf(
    account: `0x${string}`,
    tokenId: bigint,
  ): Promise<bigint> {
    return this.contract.read.balanceOf([account, tokenId]);
  }

  /**
   * Fetches the balances of an input array of accounts for an input array of token IDs.
   * @param accounts - The addresses of the accounts.
   * @param tokenIds - The IDs of the tokens.
   * @returns A promise that resolves to an array of balances for the accounts.
   */
  public async fetchBalanceOfBatch(
    accounts: `0x${string}`[],
    tokenIds: bigint[],
  ): Promise<readonly bigint[]> {
    return this.contract.read.balanceOfBatch([accounts, tokenIds]);
  }

  // WRITE METHODS

  /**
   * Mints a token as an admin.
   * @param artistAddress - The address of the artist to mint to.
   * @param tokenId - The ID of the token.
   * @param amount - The amount of tokens to mint.
   * @returns A promise that resolves when the token has been minted.
   */
  public async mintTokenAdmin(
    artistAddress: `0x${string}`,
    tokenId: bigint,
    amount: bigint,
  ): Promise<ContractWriteReturnType<CatalogCosignsABIType, "mintTokenAdmin">> {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(artistAddress);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.mintTokenAdmin(
        [artistAddress, tokenId, amount, `0x${"00".repeat(32)}`],
        {
          account: (this.client as WalletClient).account,
        },
      );

      const simulated = await this.contract.simulate.mintTokenAdmin(
        [artistAddress, tokenId, amount, `0x${"00".repeat(32)}`],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.mintTokenAdmin(
          [artistAddress, tokenId, amount, `0x${"00".repeat(32)}`],
          {
            gas: estimatedGas,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (e) {
      return Promise.reject(e as BaseError);
    }
  }

  /**
   * Purchases a token.
   * @param value - The amount of ETH to send as the tx value.
   * @param tokenId - The ID of the token.
   * @param amount - The amount of tokens to purchase.
   * @param referrer0 - The address of the referrer.
   * @param referrer1 - The address of the secondary referrer.
   * @returns A promise that resolves when the token has been purchased.
   */
  public async purchaseToken(
    value: bigint,
    tokenId: bigint,
    amount: bigint,
    referrer0: `0x${string}`,
    referrer1: `0x${string}`,
  ): Promise<ContractWriteReturnType<CatalogCosignsABIType, "purchaseToken">> {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(referrer0);
      validateAndParseAddress(referrer1);
    } catch (e) {
      return Promise.reject(e);
    }
    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.purchaseToken(
        [tokenId, amount, referrer0, referrer1],
        {
          value: value,
          account: (this.client as WalletClient).account,
        },
      );

      const simulated = await this.contract.simulate.purchaseToken(
        [tokenId, amount, referrer0, referrer1],
        {
          value: value,

          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.purchaseToken(
          [tokenId, amount, referrer0, referrer1],
          {
            value: value,
            gas: estimatedGas,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (e) {
      return Promise.reject(e as BaseError);
    }
  }

  /**
   * Purchases a token for an input recipient.
   * @param value - The amount of ETH to send as the tx value.
   * @param tokenId - The ID of the token.
   * @param amount - The amount of tokens to purchase.
   * @param recipient - The address of the recipient.
   * @param referrer0 - The address of the referrer.
   * @param referrer1 - The address of the secondary referrer.
   * @returns A promise that resolves when the token has been purchased.
   */
  public async purchaseTokenForRecipient(
    value: bigint,
    tokenId: bigint,
    amount: bigint,
    recipient: `0x${string}`,
    referrer0: `0x${string}`,
    referrer1: `0x${string}`,
  ): Promise<
    ContractWriteReturnType<CatalogCosignsABIType, "purchaseTokenForRecipient">
  > {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(referrer0);
      validateAndParseAddress(referrer1);
    } catch (e) {
      return Promise.reject(e);
    }
    const account = this.getAccount();

    try {
      const estimatedGas =
        await this.contract.estimateGas.purchaseTokenForRecipient(
          [tokenId, amount, recipient, referrer0, referrer1],
          {
            value: value,
            account: (this.client as WalletClient).account,
          },
        );

      const simulated = await this.contract.simulate.purchaseTokenForRecipient(
        [tokenId, amount, recipient, referrer0, referrer1],
        {
          value: value,

          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.purchaseTokenForRecipient(
          [tokenId, amount, recipient, referrer0, referrer1],
          {
            value: value,
            gas: estimatedGas,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (e) {
      return Promise.reject(e as BaseError);
    }
  }

  /**
   * Sets the referral reward percentage for a given token.
   * @param tokenId - The ID of the token.
   * @param percentage - The percentage of the referral reward.
   * @returns A promise that resolves when the referral reward percentage has been set.
   */
  public async setTokenReferralRewardPercentage(
    tokenId: bigint,
    percentage: bigint,
  ): Promise<
    ContractWriteReturnType<CatalogCosignsABIType, "setReferralReward">
  > {
    try {
      this.ensureNotReadOnly();
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.setReferralReward(
        [tokenId, percentage],
        {
          account: (this.client as WalletClient).account,
        },
      );

      const simulated = await this.contract.simulate.setReferralReward(
        [tokenId, percentage],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.setReferralReward(
          [tokenId, percentage],
          {
            gas: estimatedGas,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (e) {
      return Promise.reject(e as BaseError);
    }
  }

  /**
   * Initiates storage for a cosign token.
   * @param inputTokenData - The data for the token.
   * @param referralRewardPercentage  - The referral reward percentage for the token.
   * @returns A promise that resolves when the token has been set up.
   */
  public async setupToken(
    inputTokenData: {
      artist: `0x${string}`;
      artistPayoutAddress: `0x${string}`;
      contentHash: `0x${string}`;
      uri: string;
      l1ContractAddress: `0x${string}`;
      l1TokenId: bigint;
    },
    referralRewardPercentage: bigint,
  ): Promise<ContractWriteReturnType<CatalogCosignsABIType, "setupToken">> {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(inputTokenData.artist);
      validateAndParseAddress(inputTokenData.artistPayoutAddress);
      validateBytes32(inputTokenData.contentHash);
      validateURI(inputTokenData.uri);
      validateAndParseAddress(inputTokenData.l1ContractAddress);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.setupToken(
        [
          {
            artist: inputTokenData.artist,
            artistPayoutAddress: inputTokenData.artistPayoutAddress,
            contentHash: inputTokenData.contentHash,
            uri: inputTokenData.uri,
            L1ContractAddress: inputTokenData.l1ContractAddress,
            L1TokenId: inputTokenData.l1TokenId,
          },
          referralRewardPercentage,
        ],
        {
          account: (this.client as WalletClient).account,
        },
      );

      const simulated = await this.contract.simulate.setupToken(
        [
          {
            artist: inputTokenData.artist,
            artistPayoutAddress: inputTokenData.artistPayoutAddress,
            contentHash: inputTokenData.contentHash,
            uri: inputTokenData.uri,
            L1ContractAddress: inputTokenData.l1ContractAddress,
            L1TokenId: inputTokenData.l1TokenId,
          },
          referralRewardPercentage,
        ],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.setupToken(
          [
            {
              artist: inputTokenData.artist,
              artistPayoutAddress: inputTokenData.artistPayoutAddress,
              contentHash: inputTokenData.contentHash,
              uri: inputTokenData.uri,
              L1ContractAddress: inputTokenData.l1ContractAddress,
              L1TokenId: inputTokenData.l1TokenId,
            },
            referralRewardPercentage,
          ],
          {
            gas: estimatedGas,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (e) {
      return Promise.reject(e as BaseError);
    }
  }

  /**
   * Updates the URI for a given token.
   * @param tokenId  - The ID of the token.
   * @param newURI - The new URI for the token.
   * @returns A promise that resolves when the token URI has been updated.
   */
  public async updateTokenURI(
    tokenId: bigint,
    newURI: string,
  ): Promise<ContractWriteReturnType<CatalogCosignsABIType, "updateTokenURI">> {
    try {
      this.ensureNotReadOnly();
      validateURI(newURI);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.updateTokenURI(
        [tokenId, newURI],
        {
          account: (this.client as WalletClient).account,
        },
      );

      const simulated = await this.contract.simulate.updateTokenURI(
        [tokenId, newURI],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.updateTokenURI(
          [tokenId, newURI],
          {
            gas: estimatedGas,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (e) {
      return Promise.reject(e as BaseError);
    }
  }

  /**
   *  Updates the artist payout address for a given token.
   * @param tokenId  - The ID of the token.
   * @param newArtistPayoutAddress  - The new artist payout address for the token.
   * @returns  A promise that resolves when the token artist payout address has been updated.
   */
  public async updateTokenArtistPayoutAddress(
    tokenId: bigint,
    newArtistPayoutAddress: `0x${string}`,
  ): Promise<
    ContractWriteReturnType<
      CatalogCosignsABIType,
      "updateTokenArtistPayoutAddress"
    >
  > {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(newArtistPayoutAddress);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimatedGas =
        await this.contract.estimateGas.updateTokenArtistPayoutAddress(
          [tokenId, newArtistPayoutAddress],
          {
            account: (this.client as WalletClient).account,
          },
        );

      const simulated =
        await this.contract.simulate.updateTokenArtistPayoutAddress(
          [tokenId, newArtistPayoutAddress],
          {
            gas: estimatedGas,
          },
        );

      return {
        simulation: simulated,
        transaction: await this.contract.write.updateTokenArtistPayoutAddress(
          [tokenId, newArtistPayoutAddress],
          {
            gas: estimatedGas,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (e) {
      return Promise.reject(e as BaseError);
    }
  }

  /**
   * Updates the contract metadata URI
   * @param newURI  - The new URI for the contract.
   * @returns  A promise that resolves when the contract URI has been updated.
   */
  public async updateContractURI(
    newURI: string,
  ): Promise<
    ContractWriteReturnType<CatalogCosignsABIType, "updateContractURI">
  > {
    try {
      this.ensureNotReadOnly();
      validateURI(newURI);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.updateContractURI(
        [newURI],
        {
          account: (this.client as WalletClient).account,
        },
      );

      const simulated = await this.contract.simulate.updateContractURI(
        [newURI],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.updateContractURI([newURI], {
          gas: estimatedGas,
          account: account,
          chain: this.chain,
        }),
      };
    } catch (e) {
      return Promise.reject(e as BaseError);
    }
  }

  /**
   * Updates the contract fee split percentages.
   * @param artistFee  - The new artist fee.
   * @param platformFee - The new platform fee.
   * @returns A promise that resolves when the contract fee split percentages have been updated.
   */
  public async setFees(
    artistFee: bigint,
    platformFee: bigint,
  ): Promise<ContractWriteReturnType<CatalogCosignsABIType, "setFees">> {
    try {
      this.ensureNotReadOnly();
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.setFees(
        [artistFee, platformFee],
        {
          account: (this.client as WalletClient).account,
        },
      );

      const simulated = await this.contract.simulate.setFees(
        [artistFee, platformFee],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.setFees(
          [artistFee, platformFee],
          {
            gas: estimatedGas,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (e) {
      return Promise.reject(e as BaseError);
    }
  }

  /**
   * Updates the platform fee recipient address.
   * @param newPlatformFeeRecipient  - The new platform fee recipient address.
   * @returns A promise that resolves when the platform fee recipient has been updated.
   */
  public async setPlatformFeeRecipient(
    newPlatformFeeRecipient: `0x${string}`,
  ): Promise<
    ContractWriteReturnType<CatalogCosignsABIType, "setPlatformFeeRecipient">
  > {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(newPlatformFeeRecipient);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimatedGas =
        await this.contract.estimateGas.setPlatformFeeRecipient(
          [newPlatformFeeRecipient],
          {
            account: (this.client as WalletClient).account,
          },
        );

      const simulated = await this.contract.simulate.setPlatformFeeRecipient(
        [newPlatformFeeRecipient],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.setPlatformFeeRecipient(
          [newPlatformFeeRecipient],
          {
            gas: estimatedGas,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (e) {
      return Promise.reject(e as BaseError);
    }
  }

  /**
   * Sets the auth permission for a given address.
   * @param inputAddress  - The address to set the permission for.
   * @param permission - The permission to set.
   * @returns A promise that resolves when the auth permission has been set.
   */
  public async setAdminPermission(
    inputAddress: `0x${string}`,
    permission: bigint,
  ): Promise<
    ContractWriteReturnType<CatalogCosignsABIType, "setAdminPermission">
  > {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(inputAddress);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.setAdminPermission(
        [inputAddress, permission],
        {
          account: (this.client as WalletClient).account,
        },
      );

      const simulated = await this.contract.simulate.setAdminPermission(
        [inputAddress, permission],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.setAdminPermission(
          [inputAddress, permission],
          {
            gas: estimatedGas,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (e) {
      return Promise.reject(e as BaseError);
    }
  }

  /**
   * Sets the purchase price for cosign tokens.
   * @param newPrice  - The new price of the token.
   * @returns A promise that resolves when the token price has been set.
   */
  public async setTokenPrice(
    newPrice: bigint,
  ): Promise<ContractWriteReturnType<CatalogCosignsABIType, "setTokenPrice">> {
    try {
      this.ensureNotReadOnly();
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.setTokenPrice(
        [newPrice],
        {
          account: (this.client as WalletClient).account,
        },
      );

      const simulated = await this.contract.simulate.setTokenPrice([newPrice], {
        gas: estimatedGas,
      });

      return {
        simulation: simulated,
        transaction: await this.contract.write.setTokenPrice([newPrice], {
          gas: estimatedGas,
          account: account,
          chain: this.chain,
        }),
      };
    } catch (e) {
      return Promise.reject(e as BaseError);
    }
  }

  /**
   * Withdraws funds from the contract.
   * @returns A promise that resolves when the funds have been withdrawn.
   */
  public async withdrawFunds(): Promise<
    ContractWriteReturnType<CatalogCosignsABIType, "withdraw">
  > {
    try {
      this.ensureNotReadOnly();
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.withdraw({
        account: (this.client as WalletClient).account,
      });

      const simulated = await this.contract.simulate.withdraw({
        gas: estimatedGas,
      });

      return {
        simulation: simulated,
        transaction: await this.contract.write.withdraw({
          gas: estimatedGas,
          account: account,
          chain: this.chain,
        }),
      };
    } catch (e) {
      return Promise.reject(e as BaseError);
    }
  }

  /**
   * Executes a multicall.
   * @param encodedCalls  - The encoded calls to make.
   * @returns A promise that resolves when the multicall has been executed.
   */
  public async multicall(
    encodedCalls: `0x${string}`[],
  ): Promise<ContractWriteReturnType<CatalogCosignsABIType, "multicall">> {
    try {
      this.ensureNotReadOnly();
      validateBytes32Array(encodedCalls);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.multicall(
        [encodedCalls],
        {
          account: (this.client as WalletClient).account,
        },
      );

      const simulated = await this.contract.simulate.multicall([encodedCalls], {
        gas: estimatedGas,
      });

      return {
        simulation: simulated,
        transaction: await this.contract.write.multicall([encodedCalls], {
          gas: estimatedGas,
          account: account,
          chain: this.chain,
        }),
      };
    } catch (e) {
      return Promise.reject(e as BaseError);
    }
  }

  // METHOD ALIASES
  public cosignToken = this.purchaseToken;
  public withdraw = this.withdrawFunds;
  public setupCosignToken = this.setupToken;
}
