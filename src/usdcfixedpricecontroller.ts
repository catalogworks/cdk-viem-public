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
  zeroAddress,
} from "viem";

import { USDCFixedPriceControllerContract as USDCFixedPriceControllerABI } from "./abi/usdcfixedpricecontrollerabi.js";
import { BaseContract } from "./basecontract.js";
import type { ContractWriteReturnType } from "./types/contracttypes.js";

export type USDCFixedPriceControllerABIType =
  typeof USDCFixedPriceControllerABI;

type FunctionName = Extract<
  USDCFixedPriceControllerABIType[number],
  { type: "function" }
>["name"];

export class USDCFixedPriceController extends BaseContract<
  AllCatalogContractNames,
  USDCFixedPriceControllerABIType
> {
  constructor(
    signerOrProvider: WalletClient | PublicClient | TestClient,
    chainId: 8453 | 84532 | 1337,
    contractAddress?: `0x${string}`,
  ) {
    super(
      signerOrProvider,
      chainId,
      USDCFixedPriceControllerABI,
      "usdcFixedPriceController",
      addresses,
      contractAddress,
    );
  }

  // VIEW METHODS

  public async getFactoryAddress(): Promise<string> {
    return this.contract.read.factoryContract();
  }

  public async getMintCurrency(): Promise<string> {
    return this.contract.read.getMintCurrency([zeroAddress, 1n]);
  }

  public async getTokenMintConfiguration(
    tokenAddress: `0x${string}`,
    tokenId: bigint,
  ) {
    return this.contract.read.getTokenMintConfiguration([
      tokenAddress,
      tokenId,
    ]);
  }

  public async getAlbumMintConfiguration(
    tokenAddress: `0x${string}`,
    albumId: bigint,
  ) {
    return this.contract.read.getAlbumMintConfiguration([
      tokenAddress,
      albumId,
    ]);
  }

  public async isReferralRewardEnabled(tokenAddress: `0x${string}`) {
    return this.contract.read.isReferralRewardEnabled([tokenAddress]);
  }

  /// WRITE METHODS

  public async setReferralRewardPercentage(
    percentage: bigint,
  ): Promise<
    ContractWriteReturnType<
      USDCFixedPriceControllerABIType,
      "setReferralRewardBPS"
    >
  > {
    try {
      this.ensureNotReadOnly();
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimateGas = await this.contract.estimateGas.setReferralRewardBPS(
        [percentage],
        { account: (this.client as WalletClient).account },
      );

      const simulated = await this.contract.simulate.setReferralRewardBPS(
        [percentage],
        {
          gas: estimateGas,
        },
      );
      return {
        simulation: simulated,
        transaction: await this.contract.write.setReferralRewardBPS(
          [percentage],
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

  public async setProtocolFeePercentage(
    percentage: number,
  ): Promise<
    ContractWriteReturnType<
      USDCFixedPriceControllerABIType,
      "setProtocolFeePercentage"
    >
  > {
    try {
      this.ensureNotReadOnly();
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimateGas =
        await this.contract.estimateGas.setProtocolFeePercentage([percentage], {
          account: (this.client as WalletClient).account,
        });

      const simulated = await this.contract.simulate.setProtocolFeePercentage(
        [percentage],
        {
          gas: estimateGas,
        },
      );
      return {
        simulation: simulated,
        transaction: await this.contract.write.setProtocolFeePercentage(
          [percentage],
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

  public async revokeContract(
    contractAddress: `0x${string}`,
  ): Promise<
    ContractWriteReturnType<USDCFixedPriceControllerABIType, "revokeContract">
  > {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(contractAddress);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimateGas = await this.contract.estimateGas.revokeContract(
        [contractAddress],
        {
          account: (this.client as WalletClient).account,
        },
      );

      const simulated = await this.contract.simulate.revokeContract(
        [contractAddress],
        {
          gas: estimateGas,
        },
      );
      return {
        simulation: simulated,
        transaction: await this.contract.write.revokeContract(
          [contractAddress],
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

  public async setFactoryContract(
    factoryContract: `0x${string}`,
  ): Promise<
    ContractWriteReturnType<
      USDCFixedPriceControllerABIType,
      "setFactoryContract"
    >
  > {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(factoryContract);
    } catch (e) {
      return Promise.reject(e);
    }

    const account = this.getAccount();

    try {
      const estimateGas = await this.contract.estimateGas.setFactoryContract(
        [factoryContract],
        {
          account: (this.client as WalletClient).account,
        },
      );

      const simulated = await this.contract.simulate.setFactoryContract(
        [factoryContract],
        {
          gas: estimateGas,
        },
      );
      return {
        simulation: simulated,
        transaction: await this.contract.write.setFactoryContract(
          [factoryContract],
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
