import {
  type BaseError,
  type EncodeFunctionDataParameters,
  type PublicClient,
  type TestClient,
  type WalletClient,
  zeroAddress,
} from "viem";

import { encodeAbiParameters, encodeFunctionData } from "viem/utils";
import { type AllCatalogContractNames, addresses } from "./addresses.js";
import {
  validateAndParseAddress,
  validateBytes32,
  validateBytes32Array,
  validateURI,
  validateUSDCAmount,
} from "./utils.js";

import { catalogReleaseContract as CatalogReleaseABI } from "./abi/catalogreleaseabi.js";
import { BaseContract } from "./basecontract.js";
import {
  CATALOG_RELEASE_AUTH_SCOPE_VALUES,
  type CatalogReleaseAuthScope,
} from "./types.js";

import type {
  ContractWriteReturnType,
  WriteableFunctionNames,
} from "./types/contracttypes.js";

import { getCR1155SigningDomain, getCR1155SigningTypes } from "./crutils.js";

export type CatalogReleaseABIType = typeof CatalogReleaseABI;

type FunctionName = Extract<
  CatalogReleaseABIType[number],
  { type: "function" }
>["name"];

export type CatalogReleaseWriteFunctionNames =
  WriteableFunctionNames<CatalogReleaseABIType>;

export class CatalogRelease extends BaseContract<
  AllCatalogContractNames,
  CatalogReleaseABIType
> {
  constructor(
    signerOrProvider: WalletClient | PublicClient | TestClient,
    chainId: 8453 | 84532 | 1337,
    contractAddress: `0x${string}`,
  ) {
    super(
      signerOrProvider,
      chainId,
      CatalogReleaseABI,
      "catalogRelease",
      addresses,
      contractAddress,
    );
  }

  // VIEW METHODS

  /**
   * Get the uri for a given tokenId
   * @param tokenId input tokenId
   * @returns URI string
   */
  public async tokenURI(tokenId: bigint): Promise<string> {
    return this.contract.read.uri([tokenId]);
  }

  /**
   * Get the token info struct for a given tokenId
   * @param tokenId
   * @returns token info struct
   */
  public async tokenInfo(tokenId: bigint) {
    return this.contract.read.tokenInfo([tokenId]);
  }

  /**
   * Get the name of the contract
   * @returns string of the contract name
   */
  public async contractName(): Promise<string> {
    return this.contract.read.name();
  }

  /**
   * Get the URI of the contract (metadata)
   * @returns string of the contract URI (metadata url)
   */
  public async contractURI(): Promise<string> {
    return this.contract.read.contractURI();
  }

  /**
   * Get the (USDC) token price for a given tokenId (in 1e6 decimals)
   * @param tokenId input tokenId
   * @returns token price of the tokenId (in 1e6 decimals, USDC)
   */
  public async tokenPrice(tokenId: bigint): Promise<bigint> {
    return this.contract.read.tokenPrice([tokenId]);
  }

  /**
   * Get the (USDC) price of a given albumId (in 1e6 decimals)
   * @param albumId input albumId
   * @returns the price of the album (in 1e6 decimals, USDC)
   */
  public async albumPrice(albumId: bigint): Promise<bigint> {
    return this.contract.read.albumPrice([albumId]);
  }

  /**
   * Get the referral reward status of the contract
   * @returns boolean value indicating if referral rewards are enabled or not
   */
  public async referralReward(): Promise<boolean> {
    return this.contract.read.referralReward();
  }

  /**
   * Get the sales configuration for a given tokenId
   * @param tokenId input tokenId
   * @returns mint configuration struct
   */
  public async tokenMintConfiguration(tokenId: bigint) {
    return this.contract.read.tokenMintConfiguration([tokenId]);
  }

  /**
   * Get the sales configuration for a given albumId
   * @param albumId input albumId
   * @returns album mint configuration struct
   */
  public async albumMintConfiguration(albumId: bigint) {
    return this.contract.read.albumMintConfiguration([albumId]);
  }

  /**
   * Get the royalty info for a given tokenId and sale price (ERC-2981)
   * @param tokenId
   * @param salePrice
   * @returns royalty address and amount
   */
  public async royaltyInfo(tokenId: bigint, salePrice: bigint) {
    return this.contract.read.royaltyInfo([tokenId, salePrice]);
  }

  /**
   * Get the proxied implementation address of the contract
   * @returns proxied implementation address
   */
  public async implementationAddress(): Promise<string> {
    return this.contract.read.implementation();
  }

  /**
   * Get the owner address of the contract
   * @returns owner address
   */
  public async owner(): Promise<string> {
    return this.contract.read.owner();
  }

  /**
   * Get the contract permission scope for a given user address
   * @param userAddress input user address
   * @returns contract permission scope
   */
  public async getContractPermissionScope(userAddress: `0x${string}`) {
    return this.contract.read.contractPermissions([userAddress]);
  }

  /**
   * Get the token permission scope for a given user address and tokenId
   * @param userAddress input user address
   * @param tokenId input tokenId
   * @returns token permission scope
   */
  public async getTokenPermissionScope(
    userAddress: `0x${string}`,
    tokenId: bigint,
  ) {
    return this.contract.read.tokenPermissions([tokenId, userAddress]);
  }

  /**
   * Check if an address has a given contract permission scope
   * @param userAddress input user address
   * @param scope input auth scope
   * @returns boolean indicating if the user has the given scope
   */
  public async hasContractAuthScope(
    userAddress: `0x${string}`,
    scope: CatalogReleaseAuthScope,
  ) {
    const authScopeValue = this.getAuthScopeValue(scope);
    return this.contract.read.hasContractAuthScope([
      userAddress,
      authScopeValue,
    ]);
  }

  /**
   * Get the EIP712 domain separator for the contract
   * @returns EIP712 domain separator
   */
  public async getDomainSeparator() {
    return this.contract.read.getDomainSeparator();
  }

  /**
   * Get the mint controller contract address
   * @returns mint controller contract address
   */
  public async getMintControllerContract() {
    return this.contract.read.MINT_CONTROLLER_CONTRACT();
  }

  /**
   * Get the EIP712 domain for the contract
   * @returns string of the EIP712 domain
   */
  public async getEIP712Domain() {
    return this.contract.read.eip712Domain();
  }

  /**
   * Get the current tokenId count for the contract
   * @returns bigint of the current tokenId count
   */
  public async getTokenCount() {
    return this.contract.read.tokenCount();
  }

  /**
   * Get the ERC1155 balance of a given user address and tokenId
   * @param userAddress input user address
   * @param tokenId input tokenId
   * @returns bigint of the user's balance
   */
  public async balanceOf(userAddress: `0x${string}`, tokenId: bigint) {
    return this.contract.read.balanceOf([userAddress, tokenId]);
  }

  /**
   * Fetch the encoded function call for a given function name and inputs
   * @param inputFunctionName function name
   * @param inputs abi inputs for the function
   * @returns Promise encoded function call
   */
  public async fetchEncodedFunctionCall(
    inputFunctionName: FunctionName,
    inputs: EncodeFunctionDataParameters<
      CatalogReleaseABIType,
      typeof inputFunctionName
    >["args"],
  ): Promise<`0x${string}`> {
    try {
      const encodedCall = encodeFunctionData({
        abi: this.contract.abi,
        functionName: inputFunctionName,
        args: inputs,
      });

      return encodedCall;
    } catch (e) {
      return Promise.reject(e);
    }
  }

  // WRITE METHODS

  // MARK: - mintTokenAdmin

  /**
   * Mint a token without payment from a privileged admin account
   * @param recipientAddress token recipient address
   * @param tokenId token id to mint
   * @param amount amount of tokens to mint
   * @param additionalCalldata optional additional calldata for the mint
   * @returns Promise transaction object
   */
  public async mintTokenAdmin(
    recipientAddress: `0x${string}`,
    tokenId: bigint,
    amount: bigint,
    additionalCalldata?: `0x${string}`,
  ): Promise<ContractWriteReturnType<CatalogReleaseABIType, "mintTokenAdmin">> {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(recipientAddress);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimateGas = await this.contract.estimateGas.mintTokenAdmin(
        [
          recipientAddress,
          tokenId,
          amount,
          additionalCalldata ? additionalCalldata : "0x",
        ],
        {
          account: (this.client as WalletClient).account,
        },
      );

      const simulated = await this.contract.simulate.mintTokenAdmin(
        [
          recipientAddress,
          tokenId,
          amount,
          additionalCalldata ? additionalCalldata : "0x",
        ],
        {
          gas: estimateGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.mintTokenAdmin(
          [
            recipientAddress,
            tokenId,
            amount,
            additionalCalldata ? additionalCalldata : "0x",
          ],
          {
            gas: estimateGas,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (error) {
      return Promise.reject(error as BaseError);
    }
  }

  // MARK - mintTokenAdminWithSignature

  /**
   * Sign typed data for signature based mintTokenAdmin
   * @param recipientAddress the recipient address of the token
   * @param tokenId the token id to mint
   * @param amount the amount of tokens to mint
   * @param nonce the nonce for the signature
   * @param additionalCalldata optional additional calldata for the mint
   * @returns Promise signature and encoded struct
   */
  public async signForMintTokenAdmin(
    recipientAddress: `0x${string}`,
    tokenId: bigint,
    amount: bigint,
    nonce: bigint,
    additionalCalldata?: `0x${string}`,
  ) {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(recipientAddress);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    if (!account || !account.signTypedData) {
      return Promise.reject(new Error("Account not found"));
    }

    const types = this.getSigningTypes();

    const signature = await account.signTypedData({
      domain: this.getCurrentDomain(),
      types: types,
      primaryType: "CR1155MintTokenAdminConfig",
      message: {
        recipient: recipientAddress,
        tokenId: tokenId,
        amount: amount,
        data: additionalCalldata ? additionalCalldata : "0x",
        nonce: nonce,
      },
    });

    const abiEncoded = encodeAbiParameters(types.CR1155MintTokenAdminConfig, [
      recipientAddress,
      tokenId,
      amount,
      additionalCalldata ? additionalCalldata : "0x",
      nonce,
    ]);

    return {
      signature: signature,
      encodedStruct: abiEncoded,
    };
  }

  /**
   * Mint a given token with a signature from a privileged admin account
   * @param encodedStruct the encoded data struct for the signature
   * @param signature the signature for the encoded data struct
   * @param signerAddress the signer address for the signature
   * @returns Promise transaction object
   */
  public async mintTokenAdminWithSignature(
    encodedStruct: `0x${string}`,
    signature: `0x${string}`,
    signerAddress: `0x${string}`,
  ): Promise<ContractWriteReturnType<CatalogReleaseABIType, "mintTokenAdmin">> {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(signerAddress);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimateGas = await this.contract.estimateGas.mintTokenAdmin(
        [encodedStruct, signature, signerAddress],
        {
          account: (this.client as WalletClient).account,
        },
      );

      const simulated = await this.contract.simulate.mintTokenAdmin(
        [encodedStruct, signature, signerAddress],
        {
          gas: estimateGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.mintTokenAdmin(
          [encodedStruct, signature, signerAddress],
          {
            gas: estimateGas,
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
   * Purchase a token with a given tokenId, amount and value
   * @param recipientAddress the recipient address of the token
   * @param tokenId the token id to purchase
   * @param amount the amount of tokens to purchase
   * @param value the monetary value to purchase the token (must be greater than or equal to the token price)
   * @param referral0 optional referral address 1
   * @param referral1 optional referral address 2
   * @returns Promise transaction object
   */
  public async purchaseTokenWithValue(
    recipientAddress: `0x${string}`,
    tokenId: bigint,
    amount: bigint,
    value: bigint,
    referral0?: `0x${string}`,
    referral1?: `0x${string}`,
  ): Promise<
    ContractWriteReturnType<CatalogReleaseABIType, "purchaseTokenWithValue">
  > {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(recipientAddress);
      validateUSDCAmount(value);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    const ref0 = referral0 ? referral0 : zeroAddress;
    const ref1 = referral1 ? referral1 : zeroAddress;

    try {
      const estimateGas =
        await this.contract.estimateGas.purchaseTokenWithValue(
          [recipientAddress, tokenId, amount, value, ref0, ref1],
          {
            account: (this.client as WalletClient).account,
          },
        );

      const simulated = await this.contract.simulate.purchaseTokenWithValue(
        [recipientAddress, tokenId, amount, value, ref0, ref1],
        {
          gas: estimateGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.purchaseTokenWithValue(
          [recipientAddress, tokenId, amount, value, ref0, ref1],
          {
            gas: estimateGas,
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
   * Purchase an album with a given albumId and value (must be greater than or equal to the album price)
   * @param recipientAddress the recipient address of the album
   * @param albumId the album id to purchase
   * @param value the monetary value to purchase the album (must be greater than or equal to the album price)
   * @param referral0 optional referral address 1
   * @param referral1 optional referral address 2
   * @returns Promise transaction object
   */
  public async purchaseAlbumWithValue(
    recipientAddress: `0x${string}`,
    albumId: bigint,
    value: bigint,
    referral0?: `0x${string}`,
    referral1?: `0x${string}`,
  ): Promise<
    ContractWriteReturnType<CatalogReleaseABIType, "purchaseAlbumWithValue">
  > {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(recipientAddress);
      validateUSDCAmount(value);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    const ref0 = referral0 ? referral0 : zeroAddress;
    const ref1 = referral1 ? referral1 : zeroAddress;

    try {
      const estimateGas =
        await this.contract.estimateGas.purchaseAlbumWithValue(
          [recipientAddress, albumId, value, ref0, ref1],
          {
            account: (this.client as WalletClient).account,
          },
        );

      const simulated = await this.contract.simulate.purchaseAlbumWithValue(
        [recipientAddress, albumId, value, ref0, ref1],
        {
          gas: estimateGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.purchaseAlbumWithValue(
          [recipientAddress, albumId, value, ref0, ref1],
          {
            gas: estimateGas,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (e) {
      return Promise.reject(e as BaseError);
    }
  }

  // MARK: - setReferralReward

  /**
   * Enable or disable referral rewards for the contract
   * @param reward boolean value to enable or disable referral rewards
   * @returns Promise transaction object
   */
  public async setReferralReward(
    reward: boolean,
  ): Promise<
    ContractWriteReturnType<CatalogReleaseABIType, "setReferralReward">
  > {
    try {
      this.ensureNotReadOnly();
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimateGas = await this.contract.estimateGas.setReferralReward(
        [reward],
        {
          account: (this.client as WalletClient).account,
        },
      );

      const simulated = await this.contract.simulate.setReferralReward(
        [reward],
        {
          gas: estimateGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.setReferralReward([reward], {
          gas: estimateGas,
          account: account,
          chain: this.chain,
        }),
      };
    } catch (e) {
      return Promise.reject(e as BaseError);
    }
  }

  /**
   * Sign typed data for signature based setReferralReward
   * @param rewardEnabled boolean value to enable or disable referral rewards
   * @param nonce the nonce for the signature
   * @returns Promise signature and encoded struct
   */
  public async signForSetReferralReward(rewardEnabled: boolean, nonce: bigint) {
    try {
      this.ensureNotReadOnly();
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    if (!account || !account.signTypedData) {
      return Promise.reject(new Error("Account not found"));
    }

    const types = this.getSigningTypes();

    const signature = await account.signTypedData({
      domain: this.getCurrentDomain(),
      types: types,
      primaryType: "CR1155ReferralRewardConfig",
      message: {
        enableReferralRewards: rewardEnabled,
        nonce: nonce,
      },
    });

    const abiEncoded = encodeAbiParameters(types.CR1155ReferralRewardConfig, [
      rewardEnabled,
      nonce,
    ]);

    return {
      signature: signature,
      encodedStruct: abiEncoded,
    };
  }

  /**
   * Set referral rewards with a signature from a privileged admin account
   * @param encodedStruct the encoded data struct for the signature
   * @param signature the signature for the encoded data struct
   * @param signerAddress the signer address for the signature
   * @returns Promise transaction object
   */
  public async setReferralRewardWithSignature(
    encodedStruct: `0x${string}`,
    signature: `0x${string}`,
    signerAddress: `0x${string}`,
  ): Promise<
    ContractWriteReturnType<CatalogReleaseABIType, "setReferralReward">
  > {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(signerAddress);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimateGas = await this.contract.estimateGas.setReferralReward(
        [encodedStruct, signature, signerAddress],
        {
          account: (this.client as WalletClient).account,
        },
      );

      const simulated = await this.contract.simulate.setReferralReward(
        [encodedStruct, signature, signerAddress],
        {
          gas: estimateGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.setReferralReward(
          [encodedStruct, signature, signerAddress],
          {
            gas: estimateGas,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (e) {
      return Promise.reject(e as BaseError);
    }
  }

  // MARK: - setTokenMintConfiguration

  /**
   * Set the mint configuration for a given tokenId
   * @param tokenId input tokenId
   * @param mintConfig input mint configuration struct
   * @returns Promise transaction object
   */
  public async setTokenMintConfiguration(
    tokenId: bigint,
    mintConfig: { pricePerToken: bigint; fundsRecipient: `0x${string}` },
  ): Promise<
    ContractWriteReturnType<CatalogReleaseABIType, "setTokenMintConfiguration">
  > {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(mintConfig.fundsRecipient);
      validateUSDCAmount(mintConfig.pricePerToken);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimateGas =
        await this.contract.estimateGas.setTokenMintConfiguration(
          [
            tokenId,
            {
              pricePerToken: mintConfig.pricePerToken,
              fundsRecipient: mintConfig.fundsRecipient,
            },
          ],
          {
            account: (this.client as WalletClient).account,
          },
        );

      const simulated = await this.contract.simulate.setTokenMintConfiguration(
        [
          tokenId,
          {
            pricePerToken: mintConfig.pricePerToken,
            fundsRecipient: mintConfig.fundsRecipient,
          },
        ],
        {
          gas: estimateGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.setTokenMintConfiguration(
          [
            tokenId,
            {
              pricePerToken: mintConfig.pricePerToken,
              fundsRecipient: mintConfig.fundsRecipient,
            },
          ],
          {
            gas: estimateGas,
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
   * Sign typed data for signature based setTokenMintConfiguration
   * @param tokenId input tokenId
   * @param mintConfig input mint configuration struct
   * @param nonce the nonce for the signature
   * @returns Promise signature and encoded struct
   */
  public async signForSetTokenMintConfiguration(
    tokenId: bigint,
    mintConfig: { pricePerToken: bigint; fundsRecipient: `0x${string}` },
    nonce: bigint,
  ) {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(mintConfig.fundsRecipient);
      validateUSDCAmount(mintConfig.pricePerToken);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    if (!account || !account.signTypedData) {
      return Promise.reject(new Error("Account not found"));
    }

    const types = this.getSigningTypes();

    const signature = await account.signTypedData({
      domain: this.getCurrentDomain(),
      types: types,
      primaryType: "CR1155UpdateMintConfig",
      message: {
        pricePerToken: mintConfig.pricePerToken,
        fundsRecipient: mintConfig.fundsRecipient,
        tokenId: tokenId,
        nonce: nonce,
      },
    });

    const abiEncoded = encodeAbiParameters(types.CR1155UpdateMintConfig, [
      mintConfig.pricePerToken,
      mintConfig.fundsRecipient,
      tokenId,
      nonce,
    ]);

    return {
      signature: signature,
      encodedStruct: abiEncoded,
    };
  }

  /**
   * Set the mint configuration for a given tokenId with a signature from a privileged admin account
   * @param encodedStruct the encoded data struct for the signature
   * @param signature the signature for the encoded data struct
   * @param signerAddress the signer address for the signature
   * @returns Promise transaction object
   */
  public async setTokenMintConfigurationWithSignature(
    encodedStruct: `0x${string}`,
    signature: `0x${string}`,
    signerAddress: `0x${string}`,
  ): Promise<
    ContractWriteReturnType<CatalogReleaseABIType, "setTokenMintConfiguration">
  > {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(signerAddress);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimateGas =
        await this.contract.estimateGas.setTokenMintConfiguration(
          [encodedStruct, signature, signerAddress],
          {
            account: (this.client as WalletClient).account,
          },
        );

      const simulated = await this.contract.simulate.setTokenMintConfiguration(
        [encodedStruct, signature, signerAddress],
        {
          gas: estimateGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.setTokenMintConfiguration(
          [encodedStruct, signature, signerAddress],
          {
            gas: estimateGas,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (e) {
      return Promise.reject(e as BaseError);
    }
  }

  // MARK: - setAlbumMintConfiguration

  /**
   * Set the mint configuration for a given albumId
   * @param albumPrice input album price (1e6)
   * @param fundsRecipient the sales fund recipient address
   * @param tokenIds array of tokenIds in the album
   * @returns Promise transaction object
   */
  public async setAlbumMintConfiguration(
    albumPrice: bigint,
    fundsRecipient: `0x${string}`,
    tokenIds: Array<bigint>,
  ): Promise<
    ContractWriteReturnType<CatalogReleaseABIType, "setAlbumMintConfiguration">
  > {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(fundsRecipient);
      validateUSDCAmount(albumPrice);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimateGas =
        await this.contract.estimateGas.setAlbumMintConfiguration(
          [{ albumPrice, fundsRecipient, tokenIds }],
          {
            account: (this.client as WalletClient).account,
          },
        );

      const simulated = await this.contract.simulate.setAlbumMintConfiguration(
        [{ albumPrice, fundsRecipient, tokenIds }],
        {
          gas: estimateGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.setAlbumMintConfiguration(
          [{ albumPrice, fundsRecipient, tokenIds }],
          {
            gas: estimateGas,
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
   * Sign typed data for signature based setAlbumMintConfiguration
   * @param albumPrice input album price (1e6)
   * @param fundsRecipient the sales fund recipient address
   * @param tokenIds array of tokenIds in the album
   * @param nonce the nonce for the signature
   * @returns Promise signature and encoded struct
   */
  public async signForSetAlbumMintConfiguration(
    albumPrice: bigint,
    fundsRecipient: `0x${string}`,
    tokenIds: Array<bigint>,
    nonce: bigint,
  ) {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(fundsRecipient);
      validateUSDCAmount(albumPrice);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    if (!account || !account.signTypedData) {
      return Promise.reject(new Error("Account not found"));
    }

    const types = this.getSigningTypes();

    const signature = await account.signTypedData({
      domain: this.getCurrentDomain(),
      types: types,
      primaryType: "CR1155AlbumConfig",
      message: {
        albumPrice: albumPrice,
        fundsRecipient: fundsRecipient,
        tokenIds: tokenIds,
        nonce: nonce,
      },
    });

    const abiEncoded = encodeAbiParameters(types.CR1155AlbumConfig, [
      albumPrice,
      fundsRecipient,
      tokenIds,
      nonce,
    ]);

    return {
      signature: signature,
      encodedStruct: abiEncoded,
    };
  }

  /**
   * Set the mint configuration for a given albumId with a signature from a privileged admin account
   * @param encodedStruct the encoded data struct for the signature
   * @param signature the signature for the encoded data struct
   * @param signerAddress the signer address for the signature
   * @returns Promise transaction object
   */
  public async setAlbumMintConfigurationWithSignature(
    encodedStruct: `0x${string}`,
    signature: `0x${string}`,
    signerAddress: `0x${string}`,
  ): Promise<
    ContractWriteReturnType<CatalogReleaseABIType, "setAlbumMintConfiguration">
  > {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(signerAddress);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimateGas =
        await this.contract.estimateGas.setAlbumMintConfiguration(
          [encodedStruct, signature, signerAddress],
          {
            account: (this.client as WalletClient).account,
          },
        );

      const simulated = await this.contract.simulate.setAlbumMintConfiguration(
        [encodedStruct, signature, signerAddress],
        {
          gas: estimateGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.setAlbumMintConfiguration(
          [encodedStruct, signature, signerAddress],
          {
            gas: estimateGas,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (e) {
      return Promise.reject(e as BaseError);
    }
  }

  // MARK: - setupToken

  /**
   * Setup a new token with the given configuration
   * @param inputTokenConfig input token configuration struct
   * @returns Promise transaction object
   */
  public async setupToken(inputTokenConfig: {
    artistAddress: `0x${string}`;
    artistPayoutAddress: `0x${string}`;
    contentHash: `0x${string}`;
    uri: string | `ar://${string}`;
    tokenPrice: bigint;
  }): Promise<ContractWriteReturnType<CatalogReleaseABIType, "setupToken">> {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(inputTokenConfig.artistAddress);
      validateAndParseAddress(inputTokenConfig.artistPayoutAddress);
      validateURI(inputTokenConfig.uri);
      validateBytes32(inputTokenConfig.contentHash);
      validateUSDCAmount(inputTokenConfig.tokenPrice);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimateGas = await this.contract.estimateGas.setupToken(
        [
          {
            artist: inputTokenConfig.artistAddress,
            artistPayoutAddress: inputTokenConfig.artistPayoutAddress,
            contentHash: inputTokenConfig.contentHash,
            uri: inputTokenConfig.uri,
            tokenPrice: inputTokenConfig.tokenPrice,
          },
        ],
        {
          account: (this.client as WalletClient).account,
        },
      );

      const simulated = await this.contract.simulate.setupToken(
        [
          {
            artist: inputTokenConfig.artistAddress,
            artistPayoutAddress: inputTokenConfig.artistPayoutAddress,
            contentHash: inputTokenConfig.contentHash,
            uri: inputTokenConfig.uri,
            tokenPrice: inputTokenConfig.tokenPrice,
          },
        ],
        {
          gas: estimateGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.setupToken(
          [
            {
              artist: inputTokenConfig.artistAddress,
              artistPayoutAddress: inputTokenConfig.artistPayoutAddress,
              contentHash: inputTokenConfig.contentHash,
              uri: inputTokenConfig.uri,
              tokenPrice: inputTokenConfig.tokenPrice,
            },
          ],
          {
            gas: estimateGas,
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
   * Sign typed data for signature based setupToken
   * @param inputTokenConfig input token configuration struct
   * @param nonce the nonce for the signature
   * @returns Promise signature and encoded struct
   */
  public async signForSetupToken(
    inputTokenConfig: {
      artistAddress: `0x${string}`;
      artistPayoutAddress: `0x${string}`;
      contentHash: `0x${string}`;
      uri: string | `ar://${string}`;
      tokenPrice: bigint;
    },
    nonce: bigint,
  ) {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(inputTokenConfig.artistAddress);
      validateAndParseAddress(inputTokenConfig.artistPayoutAddress);
      validateURI(inputTokenConfig.uri);
      validateBytes32(inputTokenConfig.contentHash);
      validateUSDCAmount(inputTokenConfig.tokenPrice);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    if (!account || !account.signTypedData) {
      return Promise.reject(new Error("Account not found"));
    }

    const types = this.getSigningTypes();

    const signature = await account.signTypedData({
      domain: this.getCurrentDomain(),
      types: types,
      primaryType: "CR1155TokenConfig",
      message: {
        artist: inputTokenConfig.artistAddress,
        artistPayoutAddress: inputTokenConfig.artistPayoutAddress,
        contentHash: inputTokenConfig.contentHash,
        uri: inputTokenConfig.uri,
        tokenPrice: inputTokenConfig.tokenPrice,
        nonce: nonce,
      },
    });

    const abiEncoded = encodeAbiParameters(types.CR1155TokenConfig, [
      inputTokenConfig.artistAddress,
      inputTokenConfig.artistPayoutAddress,
      inputTokenConfig.contentHash,
      inputTokenConfig.uri,
      inputTokenConfig.tokenPrice,
      nonce,
    ]);

    return {
      signature: signature,
      encodedStruct: abiEncoded,
    };
  }

  // MARK: - updateTokenURI

  /**
   * Update the token URI for a given tokenId
   * @param tokenId input tokenId
   * @param uri input uri
   * @returns Promise transaction object
   */
  public async updateTokenURI(
    tokenId: bigint,
    uri: string | `ar://${string}`,
  ): Promise<ContractWriteReturnType<CatalogReleaseABIType, "updateTokenURI">> {
    try {
      this.ensureNotReadOnly();
      validateURI(uri);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimateGas = await this.contract.estimateGas.updateTokenURI(
        [tokenId, uri],
        {
          account: (this.client as WalletClient).account,
        },
      );

      const simulated = await this.contract.simulate.updateTokenURI(
        [tokenId, uri],
        {
          gas: estimateGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.updateTokenURI([tokenId, uri], {
          gas: estimateGas,
          account: account,
          chain: this.chain,
        }),
      };
    } catch (e) {
      return Promise.reject(e as BaseError);
    }
  }

  /**
   * Sign typed data for signature based updateTokenURI
   * @param tokenId input tokenId
   * @param uri input uri
   * @param nonce the nonce for the signature
   * @returns Promise signature and encoded struct
   */
  public async signForUpdateTokenURI(
    tokenId: bigint,
    uri: string,
    nonce: bigint,
  ) {
    try {
      this.ensureNotReadOnly();
      validateURI(uri);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    if (!account || !account.signTypedData) {
      return Promise.reject(new Error("Account not found"));
    }

    const types = this.getSigningTypes();

    const signature = await account.signTypedData({
      domain: this.getCurrentDomain(),
      types: types,
      primaryType: "CR1155UpdateTokenURIConfig",
      message: {
        tokenId: tokenId,
        uri: uri,
        nonce: nonce,
      },
    });

    const abiEncoded = encodeAbiParameters(types.CR1155UpdateTokenURIConfig, [
      tokenId,
      uri,
      nonce,
    ]);

    return {
      signature: signature,
      encodedStruct: abiEncoded,
    };
  }

  /**
   * Update the token URI for a given tokenId with a signature from a privileged admin account
   * @param encodedStruct the encoded data struct for the signature
   * @param signature the signature for the encoded data struct
   * @param signerAddress the signer address for the signature
   * @returns Promise transaction object
   */
  public async updateTokenURIWithSignature(
    encodedStruct: `0x${string}`,
    signature: `0x${string}`,
    signerAddress: `0x${string}`,
  ): Promise<ContractWriteReturnType<CatalogReleaseABIType, "updateTokenURI">> {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(signerAddress);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimateGas = await this.contract.estimateGas.updateTokenURI(
        [encodedStruct, signature, signerAddress],
        {
          account: (this.client as WalletClient).account,
        },
      );

      const simulated = await this.contract.simulate.updateTokenURI(
        [encodedStruct, signature, signerAddress],
        {
          gas: estimateGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.updateTokenURI(
          [encodedStruct, signature, signerAddress],
          {
            gas: estimateGas,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (e) {
      return Promise.reject(e as BaseError);
    }
  }

  // MARK: - updateTokenArtistPayoutAddress

  /**
   * Update the token artist payout address for a given tokenId
   * @param tokenId input tokenId
   * @param newPayoutAddress input new payout address
   * @returns Promise transaction object
   */
  public async updateTokenArtistPayoutAddress(
    tokenId: bigint,
    newPayoutAddress: `0x${string}`,
  ): Promise<
    ContractWriteReturnType<
      CatalogReleaseABIType,
      "updatePayoutAddressForTokenOrAlbum"
    >
  > {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(newPayoutAddress);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimateGas =
        await this.contract.estimateGas.updatePayoutAddressForTokenOrAlbum(
          [tokenId, newPayoutAddress, false],
          {
            account: (this.client as WalletClient).account,
          },
        );

      const simulated =
        await this.contract.simulate.updatePayoutAddressForTokenOrAlbum(
          [tokenId, newPayoutAddress, false],
          {
            gas: estimateGas,
          },
        );

      return {
        simulation: simulated,
        transaction:
          await this.contract.write.updatePayoutAddressForTokenOrAlbum(
            [tokenId, newPayoutAddress, false],
            {
              gas: estimateGas,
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
   * Sign typed data for signature based updateTokenArtistPayoutAddress
   * @param tokenId the token id to update
   * @param newPayoutAddress the new payout address
   * @param nonce the nonce for the signature
   * @returns Promise signature and encoded struct
   */
  public async signForUpdateTokenArtistPayoutAddress(
    tokenId: bigint,
    newPayoutAddress: `0x${string}`,
    nonce: bigint,
  ) {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(newPayoutAddress);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    if (!account || !account.signTypedData) {
      return Promise.reject(new Error("Account not found"));
    }

    const types = this.getSigningTypes();

    const signature = await account.signTypedData({
      domain: this.getCurrentDomain(),
      types: types,
      primaryType: "CR1155UpdatePayoutAddressConfig",
      message: {
        newPayoutAddress: newPayoutAddress,
        isAlbum: false,
        id: tokenId,
        nonce: nonce,
      },
    });

    const abiEncoded = encodeAbiParameters(
      types.CR1155UpdatePayoutAddressConfig,
      [newPayoutAddress, false, tokenId, nonce],
    );

    return {
      signature: signature,
      encodedStruct: abiEncoded,
    };
  }

  /**
   * Update the token artist payout address for a given tokenId with a signature from a privileged admin account
   * @param encodedStruct the encoded data struct for the signature
   * @param signature the signature for the encoded data struct
   * @param signerAddress the signer address for the signature
   * @returns Promise transaction object
   */
  public async updateTokenArtistPayoutAddressWithSignature(
    encodedStruct: `0x${string}`,
    signature: `0x${string}`,
    signerAddress: `0x${string}`,
  ): Promise<
    ContractWriteReturnType<
      CatalogReleaseABIType,
      "updatePayoutAddressForTokenOrAlbum"
    >
  > {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(signerAddress);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimateGas =
        await this.contract.estimateGas.updatePayoutAddressForTokenOrAlbum(
          [encodedStruct, signature, signerAddress],
          {
            account: (this.client as WalletClient).account,
          },
        );

      const simulated =
        await this.contract.simulate.updatePayoutAddressForTokenOrAlbum(
          [encodedStruct, signature, signerAddress],
          {
            gas: estimateGas,
          },
        );

      return {
        simulation: simulated,
        transaction:
          await this.contract.write.updatePayoutAddressForTokenOrAlbum(
            [encodedStruct, signature, signerAddress],
            {
              gas: estimateGas,
              account: account,
              chain: this.chain,
            },
          ),
      };
    } catch (e) {
      return Promise.reject(e as BaseError);
    }
  }

  // MARK: - updateAlbumArtistPayoutAddress

  /**
   * Update the album artist payout address for a given albumId
   * @param albumId input albumId
   * @param newPayoutAddress input new payout address
   * @returns Promise transaction object
   */
  public async updateAlbumArtistPayoutAddress(
    albumId: bigint,
    newPayoutAddress: `0x${string}`,
  ): Promise<
    ContractWriteReturnType<
      CatalogReleaseABIType,
      "updatePayoutAddressForTokenOrAlbum"
    >
  > {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(newPayoutAddress);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimateGas =
        await this.contract.estimateGas.updatePayoutAddressForTokenOrAlbum(
          [albumId, newPayoutAddress, true],
          {
            account: (this.client as WalletClient).account,
          },
        );

      const simulated =
        await this.contract.simulate.updatePayoutAddressForTokenOrAlbum(
          [albumId, newPayoutAddress, true],
          {
            gas: estimateGas,
          },
        );

      return {
        simulation: simulated,
        transaction:
          await this.contract.write.updatePayoutAddressForTokenOrAlbum(
            [albumId, newPayoutAddress, true],
            {
              gas: estimateGas,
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
   * Sign typed data for signature based updateAlbumArtistPayoutAddress
   * @param albumId the album id to update
   * @param newPayoutAddress the new payout address
   * @param nonce the nonce for the signature
   * @returns Promise signature and encoded struct
   */
  public async signForUpdateAlbumArtistPayoutAddress(
    albumId: bigint,
    newPayoutAddress: `0x${string}`,
    nonce: bigint,
  ) {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(newPayoutAddress);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    if (!account || !account.signTypedData) {
      return Promise.reject(new Error("Account not found"));
    }

    const types = this.getSigningTypes();

    const signature = await account.signTypedData({
      domain: this.getCurrentDomain(),
      types: types,
      primaryType: "CR1155UpdatePayoutAddressConfig",
      message: {
        newPayoutAddress: newPayoutAddress,
        isAlbum: true,
        id: albumId,
        nonce: nonce,
      },
    });

    const abiEncoded = encodeAbiParameters(
      types.CR1155UpdatePayoutAddressConfig,
      [newPayoutAddress, true, albumId, nonce],
    );

    return {
      signature: signature,
      encodedStruct: abiEncoded,
    };
  }

  /**
   * Update the album artist payout address for a given albumId with a signature from a privileged admin account
   * @param encodedStruct the encoded data struct for the signature
   * @param signature the signature for the encoded data struct
   * @param signerAddress the signer address for the signature
   * @returns Promise transaction object
   */
  public async updateAlbumArtistPayoutAddressWithSignature(
    encodedStruct: `0x${string}`,
    signature: `0x${string}`,
    signerAddress: `0x${string}`,
  ): Promise<
    ContractWriteReturnType<
      CatalogReleaseABIType,
      "updatePayoutAddressForTokenOrAlbum"
    >
  > {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(signerAddress);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimateGas =
        await this.contract.estimateGas.updatePayoutAddressForTokenOrAlbum(
          [encodedStruct, signature, signerAddress],
          {
            account: (this.client as WalletClient).account,
          },
        );

      const simulated =
        await this.contract.simulate.updatePayoutAddressForTokenOrAlbum(
          [encodedStruct, signature, signerAddress],
          {
            gas: estimateGas,
          },
        );

      return {
        simulation: simulated,
        transaction:
          await this.contract.write.updatePayoutAddressForTokenOrAlbum(
            [encodedStruct, signature, signerAddress],
            {
              gas: estimateGas,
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
   * Update the contract URI
   * @param uri input uri
   * @returns Promise transaction object
   */
  public async updateContractURI(
    uri: string | `ar://${string}`,
  ): Promise<
    ContractWriteReturnType<CatalogReleaseABIType, "updateContractURI">
  > {
    try {
      this.ensureNotReadOnly();
      validateURI(uri);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimateGas = await this.contract.estimateGas.updateContractURI(
        [uri],
        {
          account: (this.client as WalletClient).account,
        },
      );

      const simulated = await this.contract.simulate.updateContractURI([uri], {
        gas: estimateGas,
      });

      return {
        simulation: simulated,
        transaction: await this.contract.write.updateContractURI([uri], {
          gas: estimateGas,
          account: account,
          chain: this.chain,
        }),
      };
    } catch (e) {
      return Promise.reject(e as BaseError);
    }
  }

  /**
   * Lazy purchase a token with signed token setup data and input amount + value
   * @param encodedStruct the encoded data struct for the signature
   * @param signature the signature for the encoded data struct
   * @param recipientAddress the recipient address for the token
   * @param amount the amount of tokens to mint
   * @param value the value of the purchase (1e6)
   * @param referral0 optional referral address 0
   * @param referral1 optional referral address 1
   * @returns Promise transaction object
   */
  public async lazyPurchaseTokenWithValue(
    encodedStruct: `0x${string}`,
    signature: `0x${string}`,
    recipientAddress: `0x${string}`,
    amount: bigint,
    value: bigint,
    referral0?: `0x${string}`,
    referral1?: `0x${string}`,
  ): Promise<
    ContractWriteReturnType<CatalogReleaseABIType, "lzPurchaseTokenWithValue">
  > {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(recipientAddress);
      validateUSDCAmount(value);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    const ref0 = referral0 ? referral0 : zeroAddress;
    const ref1 = referral1 ? referral1 : zeroAddress;

    try {
      const estimateGas =
        await this.contract.estimateGas.lzPurchaseTokenWithValue(
          [
            encodedStruct,
            signature,
            recipientAddress,
            amount,
            value,
            ref0,
            ref1,
          ],
          {
            account: (this.client as WalletClient).account,
          },
        );

      const simulated = await this.contract.simulate.lzPurchaseTokenWithValue(
        [encodedStruct, signature, recipientAddress, amount, value, ref0, ref1],
        {
          gas: estimateGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.lzPurchaseTokenWithValue(
          [
            encodedStruct,
            signature,
            recipientAddress,
            amount,
            value,
            ref0,
            ref1,
          ],
          {
            gas: estimateGas,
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
   * Withdraw funds mistakenly sent to the contract
   * @param recipientAddress the recipient address for the funds
   * @param tokenAddress optional token address to withdraw (ERC20)
   * @returns Promise transaction object
   */
  public async withdrawFundsFromContract(
    recipientAddress: `0x${string}`,
    tokenAddress?: `0x${string}`,
  ): Promise<ContractWriteReturnType<CatalogReleaseABIType, "withdraw">> {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(recipientAddress);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    const inputTokenAddress = tokenAddress ? tokenAddress : zeroAddress;

    try {
      const estimateGas = await this.contract.estimateGas.withdraw(
        [recipientAddress, inputTokenAddress],
        {
          account: (this.client as WalletClient).account,
        },
      );

      const simulated = await this.contract.simulate.withdraw(
        [recipientAddress, inputTokenAddress],
        {
          gas: estimateGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.withdraw(
          [recipientAddress, inputTokenAddress],
          {
            gas: estimateGas,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (e) {
      return Promise.reject(e as BaseError);
    }
  }

  // MARK: - ERC1155 Write Ops

  /**
   * ERC1155 safeTransferFrom
   * @param from the adddress to transfer from
   * @param to the address to transfer to
   * @param tokenId the token id to transfer
   * @param amount the amount to transfer
   * @param additionalCalldata optional additional calldata for the transfer
   * @returns Promise transaction object
   */
  public async safeTransferFrom(
    from: `0x${string}`,
    to: `0x${string}`,
    tokenId: bigint,
    amount: bigint,
    additionalCalldata?: `0x${string}`,
  ): Promise<
    ContractWriteReturnType<CatalogReleaseABIType, "safeTransferFrom">
  > {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(from);
      validateAndParseAddress(to);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimateGas = await this.contract.estimateGas.safeTransferFrom(
        [
          from,
          to,
          tokenId,
          amount,
          additionalCalldata ? additionalCalldata : "0x",
        ],
        {
          account: (this.client as WalletClient).account,
        },
      );

      const simulated = await this.contract.simulate.safeTransferFrom(
        [
          from,
          to,
          tokenId,
          amount,
          additionalCalldata ? additionalCalldata : "0x",
        ],
        {
          gas: estimateGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.safeTransferFrom(
          [
            from,
            to,
            tokenId,
            amount,
            additionalCalldata ? additionalCalldata : "0x",
          ],
          {
            gas: estimateGas,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (error) {
      return Promise.reject(error as BaseError);
    }
  }

  /**
   * Set the contract auth scope for a given user
   * @param permittedUser the user to set the scope for
   * @param scope the auth scope to set
   * @returns Promise transaction object
   */
  public async setContractAuthScope(
    permittedUser: `0x${string}`,
    scope: CatalogReleaseAuthScope,
  ): Promise<
    ContractWriteReturnType<CatalogReleaseABIType, "setContractAuthScope">
  > {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(permittedUser);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimateGas = await this.contract.estimateGas.setContractAuthScope(
        [permittedUser, this.getAuthScopeValue(scope)],
        {
          account: (this.client as WalletClient).account,
        },
      );

      const simulated = await this.contract.simulate.setContractAuthScope(
        [permittedUser, this.getAuthScopeValue(scope)],
        {
          gas: estimateGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.setContractAuthScope(
          [permittedUser, this.getAuthScopeValue(scope)],
          {
            gas: estimateGas,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (error) {
      return Promise.reject(error as BaseError);
    }
  }

  /**
   * Set the token auth scope for a given tokenId and user
   * @param tokenId the token id to set the scope for
   * @param permittedUser the user to set the scope for
   * @param scope the auth scope to set
   * @returns Promise transaction object
   */
  public async setTokenAuthScope(
    tokenId: bigint,
    permittedUser: `0x${string}`,
    scope: CatalogReleaseAuthScope,
  ): Promise<
    ContractWriteReturnType<CatalogReleaseABIType, "setTokenAuthScope">
  > {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(permittedUser);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimateGas = await this.contract.estimateGas.setTokenAuthScope(
        [tokenId, permittedUser, this.getAuthScopeValue(scope)],
        {
          account: (this.client as WalletClient).account,
        },
      );

      const simulated = await this.contract.simulate.setTokenAuthScope(
        [tokenId, permittedUser, this.getAuthScopeValue(scope)],
        {
          gas: estimateGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.setTokenAuthScope(
          [tokenId, permittedUser, this.getAuthScopeValue(scope)],
          {
            gas: estimateGas,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (error) {
      return Promise.reject(error as BaseError);
    }
  }

  /**
   * Removes all contract level auth scopes for a given user
   * @param permittedUser the user to remove the scopes for
   * @returns Promise transaction object
   */
  public async removeContractAuthScope(
    permittedUser: `0x${string}`,
  ): Promise<
    ContractWriteReturnType<CatalogReleaseABIType, "removeContractAuthScope">
  > {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(permittedUser);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimateGas =
        await this.contract.estimateGas.removeContractAuthScope(
          [permittedUser],
          {
            account: (this.client as WalletClient).account,
          },
        );

      const simulated = await this.contract.simulate.removeContractAuthScope(
        [permittedUser],
        {
          gas: estimateGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.removeContractAuthScope(
          [permittedUser],
          {
            gas: estimateGas,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (error) {
      return Promise.reject(error as BaseError);
    }
  }

  /**
   * Removes all token level auth scopes for a given user and tokenId
   * @param tokenId the token id to remove the scopes for
   * @param permittedUser the user to remove the scopes for
   * @returns Promise transaction object
   */
  public async removeTokenAuthScope(
    tokenId: bigint,
    permittedUser: `0x${string}`,
  ): Promise<
    ContractWriteReturnType<CatalogReleaseABIType, "removeTokenAuthScope">
  > {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(permittedUser);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimateGas = await this.contract.estimateGas.removeTokenAuthScope(
        [tokenId, permittedUser],
        {
          account: (this.client as WalletClient).account,
        },
      );

      const simulated = await this.contract.simulate.removeTokenAuthScope(
        [tokenId, permittedUser],
        {
          gas: estimateGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.removeTokenAuthScope(
          [tokenId, permittedUser],
          {
            gas: estimateGas,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (error) {
      return Promise.reject(error as BaseError);
    }
  }

  /**
   * Removes a single contract level auth scope for a given user
   * @param permittedUser the user to remove the scope for
   * @param scope the auth scope to remove
   * @returns Promise transaction object
   */
  public async removeSingleContractAuthScope(
    permittedUser: `0x${string}`,
    scope: CatalogReleaseAuthScope,
  ): Promise<
    ContractWriteReturnType<
      CatalogReleaseABIType,
      "removeSingleContractAuthScope"
    >
  > {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(permittedUser);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimateGas =
        await this.contract.estimateGas.removeSingleContractAuthScope(
          [permittedUser, this.getAuthScopeValue(scope)],
          {
            account: (this.client as WalletClient).account,
          },
        );

      const simulated =
        await this.contract.simulate.removeSingleContractAuthScope(
          [permittedUser, this.getAuthScopeValue(scope)],
          {
            gas: estimateGas,
          },
        );

      return {
        simulation: simulated,
        transaction: await this.contract.write.removeSingleContractAuthScope(
          [permittedUser, this.getAuthScopeValue(scope)],
          {
            gas: estimateGas,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (error) {
      return Promise.reject(error as BaseError);
    }
  }

  /**
   * Removes a single token level auth scope for a given user and tokenId
   * @param tokenId the token id to remove the scope for
   * @param permittedUser the user to remove the scope for
   * @param scope the auth scope to remove
   * @returns Promise transaction object
   */
  public async removeSingleTokenAuthScope(
    tokenId: bigint,
    permittedUser: `0x${string}`,
    scope: CatalogReleaseAuthScope,
  ): Promise<
    ContractWriteReturnType<CatalogReleaseABIType, "removeSingleTokenAuthScope">
  > {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(permittedUser);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimateGas =
        await this.contract.estimateGas.removeSingleTokenAuthScope(
          [tokenId, permittedUser, this.getAuthScopeValue(scope)],
          {
            account: (this.client as WalletClient).account,
          },
        );

      const simulated = await this.contract.simulate.removeSingleTokenAuthScope(
        [tokenId, permittedUser, this.getAuthScopeValue(scope)],
        {
          gas: estimateGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.removeSingleTokenAuthScope(
          [tokenId, permittedUser, this.getAuthScopeValue(scope)],
          {
            gas: estimateGas,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (error) {
      return Promise.reject(error as BaseError);
    }
  }

  /**
   * Multicall method for batched contract calls
   * @param calls array of calldata
   * @returns Promise transaction object
   */
  public async multicall(
    calls: `0x${string}`[],
  ): Promise<ContractWriteReturnType<CatalogReleaseABIType, "multicall">> {
    try {
      this.ensureNotReadOnly();
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimateGas = await this.contract.estimateGas.multicall([calls], {
        account: (this.client as WalletClient).account,
      });

      const simulated = await this.contract.simulate.multicall([calls], {
        gas: estimateGas,
      });

      return {
        simulation: simulated,
        transaction: await this.contract.write.multicall([calls], {
          gas: estimateGas,
          account: account,
          chain: this.chain,
        }),
      };
    } catch (error) {
      return Promise.reject(error as BaseError);
    }
  }

  // PRIVATE METHODS
  private getAuthScopeValue(scope: CatalogReleaseAuthScope) {
    return CATALOG_RELEASE_AUTH_SCOPE_VALUES[scope];
  }

  private getCurrentDomain() {
    return getCR1155SigningDomain(
      this.contractAddress as `0x${string}`,
      this.chain.id,
    );
  }

  private getSigningTypes() {
    return getCR1155SigningTypes();
  }
}
