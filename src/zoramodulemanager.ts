// zoramodule.ts
// Class for Zora V3 Module Manager

import { type AllZoraContractNames, zoraAddresses } from "./addresses.js";
import {
  chainIdToNetwork,
  validateAndParseAddress,
  validateAndParseAddresses,
} from "./utils.js";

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

import { zoraModuleManagerContract } from "./abi/zoraModuleManagerabi.js";
import { BaseContract } from "./basecontract.js";
import type { ContractWriteReturnType } from "./types/contracttypes.js";

export type ZoraModuleManagerAbi = typeof zoraModuleManagerContract;
export class ZoraModuleManager extends BaseContract<
  AllZoraContractNames,
  ZoraModuleManagerAbi
> {
  // Constructor
  // @param {Signer | Provider} signerOrProvider Signer or Provider to use for contract calls
  // @param {number} chainId Chain ID of the network to use
  // @param {string} contractAddress deployed Address of the Zora Module Manager
  // @returns {Promise<ZoraModuleManager>} A new ZoraModuleManager instance
  constructor(
    signerOrProvider: WalletClient | PublicClient | TestClient,
    chainId: 1 | 5 | 1337,
    contractAddress?: `0x${string}`,
  ) {
    super(
      signerOrProvider,
      chainId,
      zoraModuleManagerContract,
      "ZoraModuleManager",
      zoraAddresses,
      contractAddress,
    );
  }

  // View Methods [Getters]

  // IsModuleApproved
  // @param {string} userAddress Address of the user
  // @param {string} moduleAddress Address of the module
  // @returns {Promise<boolean>} True if the user has approved the module
  public async fetchIsModuleApproved(
    userAddress: string,
    moduleAddress: string,
  ): Promise<boolean> {
    return this.contract.read.isModuleApproved([
      userAddress as `0x${string}`,
      moduleAddress as `0x${string}`,
    ]);
  }
  // userApproval
  // @param {string} userAddress Address of the user
  // @param {string} moduleAddress Address of the module
  // @returns {Promise<boolean>} True if the user has approved the module
  public async fetchUserApproval(
    userAddress: string,
    moduleAddress: string,
  ): Promise<boolean> {
    return this.contract.read.userApprovals([
      userAddress as `0x${string}`,
      moduleAddress as `0x${string}`,
    ]);
  }

  // Write Methods [Transactions]

  // setApprovalForModule
  // @param {string} moduleAddress Address of the module to approve
  // @param {boolean} approved True if the user should be approved
  // @returns {Promise<ContractTransaction>} Transaction object
  public async setApprovalForModule(
    moduleAddress: string,
    approved: boolean,
  ): Promise<
    ContractWriteReturnType<ZoraModuleManagerAbi, "setApprovalForModule">
  > {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(moduleAddress);
    } catch (err) {
      return Promise.reject(err);
    }
    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.setApprovalForModule(
        [moduleAddress as `0x${string}`, approved],
        {
          account: (this.client as WalletClient).account,
        },
      );

      const simulated = await this.contract.simulate.setApprovalForModule(
        [moduleAddress as `0x${string}`, approved],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.setApprovalForModule(
          [moduleAddress as `0x${string}`, approved],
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

  // setBatchApprovalForModules
  // @param {string[]} moduleAddresses Array of module addresses to approve
  // @param {boolean} approved True if the user should be approved
  // @returns {Promise<ContractTransaction>} Transaction object
  public async setBatchApprovalForModules(
    moduleAddresses: string[],
    approved: boolean,
  ): Promise<
    ContractWriteReturnType<ZoraModuleManagerAbi, "setBatchApprovalForModules">
  > {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddresses(moduleAddresses);
    } catch (err) {
      return Promise.reject(err);
    }
    const account = this.getAccount();

    try {
      const estimatedGas =
        await this.contract.estimateGas.setBatchApprovalForModules(
          [moduleAddresses as `0x${string}`[], approved],
          {
            account: (this.client as WalletClient).account,
          },
        );
      const simulated = await this.contract.simulate.setBatchApprovalForModules(
        [moduleAddresses as `0x${string}`[], approved],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.setBatchApprovalForModules(
          [moduleAddresses as `0x${string}`[], approved],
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

  // setApprovalForModuleBySig
  // @param {string} moduleAddress Address of the module to approve
  // @param {string} userAddress Address of the user
  // @param {boolean} approved True if the user should be approved
  // @param {BigNumberish} deadline Time in seconds before the transaction is invalid
  // @param {BigNumberish} v EC signature parameter
  // @param {BytesLike} r EC signature parameter
  // @param {BytesLike} s EC signature parameter
  // @returns {Promise<ContractTransaction>} Transaction object
  public async setApprovalForModuleBySig(
    moduleAddress: string,
    userAddress: string,
    approved: boolean,
    deadline: bigint,
    v: number,
    r: string,
    s: string,
  ): Promise<
    ContractWriteReturnType<ZoraModuleManagerAbi, "setApprovalForModuleBySig">
  > {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(moduleAddress);
      validateAndParseAddress(userAddress);
    } catch (err) {
      return Promise.reject(err);
    }
    const account = this.getAccount();

    try {
      const estimatedGas =
        await this.contract.estimateGas.setApprovalForModuleBySig(
          [
            moduleAddress as `0x${string}`,
            userAddress as `0x${string}`,
            approved,
            deadline,
            v,
            r as `0x${string}`,
            s as `0x${string}`,
          ],
          {
            account: (this.client as WalletClient).account,
          },
        );

      const simulated = await this.contract.simulate.setApprovalForModuleBySig(
        [
          moduleAddress as `0x${string}`,
          userAddress as `0x${string}`,
          approved,
          deadline,
          v,
          r as `0x${string}`,
          s as `0x${string}`,
        ],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.setApprovalForModuleBySig(
          [
            moduleAddress as `0x${string}`,
            userAddress as `0x${string}`,
            approved,
            deadline,
            v,
            r as `0x${string}`,
            s as `0x${string}`,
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

  // registerModule
  // @note used for testing purposes only
  // @param {string} moduleAddress Address of the module to register
  // @returns {Promise<ContractTransaction>} Transaction object
  public async registerModule(
    moduleAddress: string,
  ): Promise<ContractWriteReturnType<ZoraModuleManagerAbi, "registerModule">> {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(moduleAddress);
    } catch (err) {
      return Promise.reject(err);
    }
    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.registerModule(
        [moduleAddress as `0x${string}`],
        {
          account: (this.client as WalletClient).account,
        },
      );

      const simulated = await this.contract.simulate.registerModule(
        [moduleAddress as `0x${string}`],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.registerModule(
          [moduleAddress as `0x${string}`],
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
