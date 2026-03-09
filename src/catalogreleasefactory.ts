import { type AllCatalogContractNames, addresses } from "./addresses.js";
import {
  validateAndParseAddress,
  validateBytes,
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
  zeroAddress,
} from "viem";

import { catalogReleaseFactoryContract as CatalogReleaseFactoryABI } from "./abi/catalogreleasefactoryabi.js";
import { BaseContract } from "./basecontract.js";
import type { ContractWriteReturnType } from "./types/contracttypes.js";

export type CatalogReleaseFactoryABIType = typeof CatalogReleaseFactoryABI;

type FunctionName = Extract<
  CatalogReleaseFactoryABIType[number],
  { type: "function" }
>["name"];

export class CatalogReleaseFactory extends BaseContract<
  AllCatalogContractNames,
  CatalogReleaseFactoryABIType
> {
  constructor(
    signerOrProvider: WalletClient | PublicClient | TestClient,
    chainId: 8453 | 84532 | 1337,
    contractAddress?: `0x${string}`,
  ) {
    super(
      signerOrProvider,
      chainId,
      CatalogReleaseFactoryABI,
      "catalogReleaseFactory",
      addresses,
      contractAddress,
    );
  }

  // VIEW METHODS

  /**
   * Get the address of the CR1155 implementation contract
   * @returns CR1155 implementation contract address
   */
  public async getCR1155ImplementationAddress(): Promise<string> {
    return this.contract.read.cr1155Implementation();
  }

  /**
   * Get the address of the USDC Fixed Price Controller contract
   * @returns USDC Fixed Price Controller contract address
   */
  public async getUSDCFixedPriceControllerAddress(): Promise<string> {
    return this.contract.read.usdcFixedPriceController();
  }

  /**
   * Get the address of the owner of the contract
   * @returns owner address
   */
  public async getOwner(): Promise<string> {
    return this.contract.read.owner();
  }

  /**
   * Get the deterministic deployment address of a CR1155 contract
   * @param artistAddress Artist address
   * @param operatorAddress Operator address
   * @param contractURI URI of the contract
   * @param contractName Name of the contract
   * @param signerAddress Signer address
   * @returns Deterministic deployment address of the CR1155 contract
   */
  public async getDeterministicTokenContractAddress(
    artistAddress: `0x${string}`,
    operatorAddress: `0x${string}`,
    contractURI: string,
    contractName: string,
    signerAddress: `0x${string}`,
  ): Promise<`0x${string}`> {
    return this.contract.read.getDeterministicCRAddress(
      [
        signerAddress,
        artistAddress,
        operatorAddress,
        contractURI,
        contractName,
      ],
      {
        account: signerAddress,
      },
    );
  }

  // WRITE METHODS

  /**
   * Deploy non-deterministic CR1155 contract
   * @param artistAddress Artist address
   * @param operatorAddress Operator address (contract owner)
   * @param contractURI URI of the contract
   * @param contractName Name of the contract
   * @param calls array of calls to be made during deployment (see getCR1155EncodedFunctionCall)
   * @returns transaction object
   */
  public async deployCR1155WithCalls(
    artistAddress: `0x${string}`,
    operatorAddress: `0x${string}`,
    contractURI: string,
    contractName: string,
    calls: `0x${string}`[],
  ): Promise<
    ContractWriteReturnType<
      CatalogReleaseFactoryABIType,
      "deployReleaseContractWithCalls"
    >
  > {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(artistAddress);
      validateAndParseAddress(operatorAddress);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimateGas =
        await this.contract.estimateGas.deployReleaseContractWithCalls(
          [artistAddress, operatorAddress, contractURI, contractName, calls],
          {
            account: (this.client as WalletClient).account,
          },
        );

      const simulated =
        await this.contract.simulate.deployReleaseContractWithCalls(
          [artistAddress, operatorAddress, contractURI, contractName, calls],
          {
            gas: estimateGas,
          },
        );

      return {
        simulation: simulated,
        transaction: await this.contract.write.deployReleaseContractWithCalls(
          [artistAddress, operatorAddress, contractURI, contractName, calls],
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
   * Deploy a CR1155 contract with calls from the signer address
   * @param artistAddress Artist address
   * @param operatorAddress Operator address (contract owner)
   * @param contractURI URI of the contract
   * @param contractName Name of the contract
   * @param calls array of calls to be made during deployment (see getCR1155EncodedFunctionCall)
   * @returns transaction object
   */
  public async deployCR1155WithCallsDeterministic(
    artistAddress: `0x${string}`,
    operatorAddress: `0x${string}`,
    contractURI: string,
    contractName: string,
    calls: `0x${string}`[],
  ): Promise<
    ContractWriteReturnType<
      CatalogReleaseFactoryABIType,
      "deployReleaseContractWithCallsDeterministic"
    >
  > {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(artistAddress);
      validateAndParseAddress(operatorAddress);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimateGas =
        await this.contract.estimateGas.deployReleaseContractWithCallsDeterministic(
          [artistAddress, operatorAddress, contractURI, contractName, calls],
          {
            account: (this.client as WalletClient).account,
          },
        );

      const simulated =
        await this.contract.simulate.deployReleaseContractWithCallsDeterministic(
          [artistAddress, operatorAddress, contractURI, contractName, calls],
          {
            gas: estimateGas,
          },
        );

      return {
        simulation: simulated,
        transaction:
          await this.contract.write.deployReleaseContractWithCallsDeterministic(
            [artistAddress, operatorAddress, contractURI, contractName, calls],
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

  /// SIGNATURE BASED OPERATION
  /**
   * Deploy a CR1155 contract with calls and a signature, emits CreatorAttribution for the artist
   * @param artistAddress Artist address - must be the signer address of the signature/signed typed data
   * @param operatorAddress Operator address - contract owner
   * @param contractURI URI of the contract
   * @param contractName Name of the contract
   * @param data encoded CR1155SetupConfig struct
   * @param signature signature of the data
   * @param calls array of calls to be made during deployment (see getCR1155EncodedFunctionCall)
   * @returns transaction object
   */
  public async deployCR1155WithCallsDeterministicSignature(
    artistAddress: `0x${string}`,
    operatorAddress: `0x${string}`,
    contractURI: string | `ar://${string}`,
    contractName: string,
    data: `0x${string}`,
    signature: `0x${string}`,
    calls: `0x${string}`[],
  ): Promise<
    ContractWriteReturnType<
      CatalogReleaseFactoryABIType,
      "deployReleaseContractWithCallsDeterministic"
    >
  > {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(artistAddress);
      validateAndParseAddress(operatorAddress);
      validateBytes(data);
      validateBytes(signature);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimateGas =
        await this.contract.estimateGas.deployReleaseContractWithCallsDeterministic(
          [
            artistAddress,
            operatorAddress,
            contractURI,
            contractName,
            data,
            signature,
            calls,
          ],
          {
            account: account,
          },
        );

      const simulated =
        await this.contract.simulate.deployReleaseContractWithCallsDeterministic(
          [
            artistAddress,
            operatorAddress,
            contractURI,
            contractName,
            data,
            signature,
            calls,
          ],
          {
            gas: estimateGas,
          },
        );

      return {
        simulation: simulated,
        transaction:
          await this.contract.write.deployReleaseContractWithCallsDeterministic(
            [
              artistAddress,
              operatorAddress,
              contractURI,
              contractName,
              data,
              signature,
              calls,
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
}
