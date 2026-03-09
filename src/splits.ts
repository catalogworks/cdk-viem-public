import { type AllCatalogContractNames, addresses } from "./addresses.js";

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
import {
  chainIdToNetwork,
  validateAndParseAddress,
  validateBytes32,
  validateBytes32Array,
  validateURI,
} from "./utils.js";

import { splitMainContract } from "./abi/splitMainabi.js";
import { BaseContract } from "./basecontract.js";
import type { ContractWriteReturnType } from "./types/contracttypes.js";

export type SplitABI = typeof splitMainContract;

export class Split extends BaseContract<AllCatalogContractNames, SplitABI> {
  // Constructor
  constructor(
    signerOrProvider: WalletClient | PublicClient | TestClient,
    chainId: 1 | 5 | 1337 | 8453 | 84532,
    contractAddress?: `0x${string}`,
  ) {
    super(
      signerOrProvider,
      chainId,
      splitMainContract,
      "splitMain",
      addresses,
      contractAddress,
    );
  }

  // View Methods

  // Get Split Controller
  public async getController(splitAddress: string): Promise<string> {
    return this.contract.read.getController([splitAddress as `0x${string}`]);
  }

  // Get ERC20 Balance
  public async getERC20Balance(
    splitAddress: string,
    tokenAddress: string,
  ): Promise<bigint> {
    return this.contract.read.getERC20Balance([
      splitAddress as `0x${string}`,
      tokenAddress as `0x${string}`,
    ]);
  }

  // Get ETH Balance
  public async getETHBalance(splitAddress: string): Promise<bigint> {
    return this.contract.read.getETHBalance([splitAddress as `0x${string}`]);
  }

  // Get Hash
  public async getHash(splitAddress: string): Promise<string> {
    return this.contract.read.getHash([splitAddress as `0x${string}`]);
  }

  // Get new potential controller
  public async getNewPotentialController(
    splitAddress: string,
  ): Promise<string> {
    return this.contract.read.getNewPotentialController([
      splitAddress as `0x${string}`,
    ]);
  }

  // Predict Split Address
  public async predictImmutableSplitAddress(
    accountAddresses: string[],
    percentAllocations: number[],
    distributorFee: number,
  ): Promise<string> {
    return this.contract.read.predictImmutableSplitAddress([
      accountAddresses as `0x${string}`[],
      percentAllocations as number[],
      distributorFee as number,
    ]);
  }

  // Wallet Implementation
  public async walletImplementation(): Promise<string> {
    return this.contract.read.walletImplementation();
  }

  public async getPercentageScale(): Promise<bigint> {
    return this.contract.read.PERCENTAGE_SCALE();
  }

  // Write Methods

  // Accept control of a split
  public async acceptControl(
    splitAddress: string,
  ): Promise<ContractWriteReturnType<SplitABI, "acceptControl">> {
    try {
      this.ensureNotReadOnly();
    } catch (error) {
      return Promise.reject(error);
    }

    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.acceptControl(
        [splitAddress as `0x${string}`],
        {
          account: (this.client as WalletClient).account,
        },
      );

      const simulated = await this.contract.simulate.acceptControl(
        [splitAddress as `0x${string}`],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.acceptControl(
          [splitAddress as `0x${string}`],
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

  // cancel control transfer
  public async cancelControlTransfer(
    splitAddress: string,
  ): Promise<ContractWriteReturnType<SplitABI, "cancelControlTransfer">> {
    try {
      this.ensureNotReadOnly();
    } catch (error) {
      return Promise.reject(error);
    }
    const account = this.getAccount();

    try {
      const estimatedGas =
        await this.contract.estimateGas.cancelControlTransfer(
          [splitAddress as `0x${string}`],
          {
            account: (this.client as WalletClient).account,
          },
        );

      const simulated = await this.contract.simulate.cancelControlTransfer(
        [splitAddress as `0x${string}`],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.cancelControlTransfer(
          [splitAddress as `0x${string}`],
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

  // create mutable split
  public async createMutableSplit(
    accountAddresses: string[],
    percentAllocations: number[],
    distributorFee: number,
    controllerAddress: string,
  ): Promise<ContractWriteReturnType<SplitABI, "createSplit">> {
    try {
      this.ensureNotReadOnly();
    } catch (error) {
      return Promise.reject(error);
    }
    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.createSplit(
        [
          accountAddresses as `0x${string}`[],
          percentAllocations as number[],
          distributorFee as number,
          controllerAddress as `0x${string}`,
        ],
        {
          account: (this.client as WalletClient).account,
        },
      );
      const simulated = await this.contract.simulate.createSplit(
        [
          accountAddresses as `0x${string}`[],
          percentAllocations as number[],
          distributorFee as number,
          controllerAddress as `0x${string}`,
        ],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.createSplit(
          [
            accountAddresses as `0x${string}`[],
            percentAllocations as number[],
            distributorFee as number,
            controllerAddress as `0x${string}`,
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

  // create immutable split
  public async createImmutableSplit(
    accountAddresses: string[],
    percentAllocations: number[],
    distributorFee: number,
  ): Promise<ContractWriteReturnType<SplitABI, "createSplit">> {
    try {
      this.ensureNotReadOnly();
    } catch (error) {
      return Promise.reject(error);
    }
    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.createSplit(
        [
          accountAddresses as `0x${string}`[],
          percentAllocations as number[],
          distributorFee as number,
          zeroAddress as `0x${string}`,
        ],
        {
          account: (this.client as WalletClient).account,
        },
      );
      const simulated = await this.contract.simulate.createSplit(
        [
          accountAddresses as `0x${string}`[],
          percentAllocations as number[],
          distributorFee as number,
          zeroAddress as `0x${string}`,
        ],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.createSplit(
          [
            accountAddresses as `0x${string}`[],
            percentAllocations as number[],
            distributorFee as number,
            zeroAddress as `0x${string}`,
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

  // distribute ERC20
  public async distributeERC20(
    splitAddress: string,
    tokenAddress: string,
    accountAddresses: string[],
    percentAllocations: number[],
    distributorFee: number,
    distributorAddress: string,
  ): Promise<ContractWriteReturnType<SplitABI, "distributeERC20">> {
    try {
      this.ensureNotReadOnly();
    } catch (error) {
      return Promise.reject(error);
    }

    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.distributeERC20(
        [
          splitAddress as `0x${string}`,
          tokenAddress as `0x${string}`,
          accountAddresses as `0x${string}`[],
          percentAllocations as number[],
          distributorFee as number,
          distributorAddress as `0x${string}`,
        ],
        {
          account: (this.client as WalletClient).account,
        },
      );
      const simulated = await this.contract.simulate.distributeERC20(
        [
          splitAddress as `0x${string}`,
          tokenAddress as `0x${string}`,
          accountAddresses as `0x${string}`[],
          percentAllocations as number[],
          distributorFee as number,
          distributorAddress as `0x${string}`,
        ],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.distributeERC20(
          [
            splitAddress as `0x${string}`,
            tokenAddress as `0x${string}`,
            accountAddresses as `0x${string}`[],
            percentAllocations as number[],
            distributorFee as number,
            distributorAddress as `0x${string}`,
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

  // distribute ETH
  public async distributeETH(
    splitAddress: string,
    accountAddresses: string[],
    percentAllocations: number[],
    distributorFee: number,
    distributorAddress: string,
  ): Promise<ContractWriteReturnType<SplitABI, "distributeETH">> {
    try {
      this.ensureNotReadOnly();
    } catch (error) {
      return Promise.reject(error);
    }
    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.distributeETH(
        [
          splitAddress as `0x${string}`,
          accountAddresses as `0x${string}`[],
          percentAllocations as number[],
          distributorFee as number,
          distributorAddress as `0x${string}`,
        ],
        {
          account: (this.client as WalletClient).account,
        },
      );
      const simulated = await this.contract.simulate.distributeETH(
        [
          splitAddress as `0x${string}`,
          accountAddresses as `0x${string}`[],
          percentAllocations as number[],
          distributorFee as number,
          distributorAddress as `0x${string}`,
        ],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.distributeETH(
          [
            splitAddress as `0x${string}`,
            accountAddresses as `0x${string}`[],
            percentAllocations as number[],
            distributorFee as number,
            distributorAddress as `0x${string}`,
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

  // make split immutable
  public async makeSplitImmutable(
    splitAddress: string,
  ): Promise<ContractWriteReturnType<SplitABI, "makeSplitImmutable">> {
    try {
      this.ensureNotReadOnly();
    } catch (error) {
      return Promise.reject(error);
    }
    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.makeSplitImmutable(
        [splitAddress as `0x${string}`],
        {
          account: (this.client as WalletClient).account,
        },
      );
      const simulated = await this.contract.simulate.makeSplitImmutable(
        [splitAddress as `0x${string}`],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.makeSplitImmutable(
          [splitAddress as `0x${string}`],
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

  // trasnfer control
  public async transferControl(
    splitAddress: string,
    newControllerAddress: string,
  ): Promise<ContractWriteReturnType<SplitABI, "transferControl">> {
    try {
      this.ensureNotReadOnly();
    } catch (error) {
      return Promise.reject(error);
    }
    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.transferControl(
        [splitAddress as `0x${string}`, newControllerAddress as `0x${string}`],
        {
          account: (this.client as WalletClient).account,
        },
      );
      const simulated = await this.contract.simulate.transferControl(
        [splitAddress as `0x${string}`, newControllerAddress as `0x${string}`],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.transferControl(
          [
            splitAddress as `0x${string}`,
            newControllerAddress as `0x${string}`,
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

  // update and distribute ERC20
  public async updateAndDistributeERC20(
    splitAddress: string,
    tokenAddress: string,
    accountAddresses: string[],
    percentAllocations: number[],
    distributorFee: number,
    distributorAddress: string,
  ): Promise<ContractWriteReturnType<SplitABI, "updateAndDistributeERC20">> {
    try {
      this.ensureNotReadOnly();
    } catch (error) {
      return Promise.reject(error);
    }

    const account = this.getAccount();

    try {
      const estimatedGas =
        await this.contract.estimateGas.updateAndDistributeERC20(
          [
            splitAddress as `0x${string}`,
            tokenAddress as `0x${string}`,
            accountAddresses as `0x${string}`[],
            percentAllocations as number[],
            distributorFee as number,
            distributorAddress as `0x${string}`,
          ],
          {
            account: (this.client as WalletClient).account,
          },
        );
      const simulated = await this.contract.simulate.updateAndDistributeERC20(
        [
          splitAddress as `0x${string}`,
          tokenAddress as `0x${string}`,
          accountAddresses as `0x${string}`[],
          percentAllocations as number[],
          distributorFee as number,
          distributorAddress as `0x${string}`,
        ],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.updateAndDistributeERC20(
          [
            splitAddress as `0x${string}`,
            tokenAddress as `0x${string}`,
            accountAddresses as `0x${string}`[],
            percentAllocations as number[],
            distributorFee as number,
            distributorAddress as `0x${string}`,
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

  // update and distribute ETH
  public async updateAndDistributeETH(
    splitAddress: string,
    accountAddresses: string[],
    percentAllocations: number[],
    distributorFee: number,
    distributorAddress: string,
  ): Promise<ContractWriteReturnType<SplitABI, "updateAndDistributeETH">> {
    try {
      this.ensureNotReadOnly();
    } catch (error) {
      return Promise.reject(error);
    }

    const account = this.getAccount();

    try {
      const estimatedGas =
        await this.contract.estimateGas.updateAndDistributeETH(
          [
            splitAddress as `0x${string}`,
            accountAddresses as `0x${string}`[],
            percentAllocations as number[],
            distributorFee as number,
            distributorAddress as `0x${string}`,
          ],
          {
            account: (this.client as WalletClient).account,
          },
        );
      const simulated = await this.contract.simulate.updateAndDistributeETH(
        [
          splitAddress as `0x${string}`,
          accountAddresses as `0x${string}`[],
          percentAllocations as number[],
          distributorFee as number,
          distributorAddress as `0x${string}`,
        ],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.updateAndDistributeETH(
          [
            splitAddress as `0x${string}`,
            accountAddresses as `0x${string}`[],
            percentAllocations as number[],
            distributorFee as number,
            distributorAddress as `0x${string}`,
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

  // update split
  public async updateSplit(
    splitAddress: string,
    accountAddresses: string[],
    percentAllocations: number[],
    distributorFee: number,
  ): Promise<ContractWriteReturnType<SplitABI, "updateSplit">> {
    try {
      this.ensureNotReadOnly();
    } catch (error) {
      return Promise.reject(error);
    }

    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.updateSplit(
        [
          splitAddress as `0x${string}`,
          accountAddresses as `0x${string}`[],
          percentAllocations as number[],
          distributorFee as number,
        ],
        {
          account: (this.client as WalletClient).account,
        },
      );
      const simulated = await this.contract.simulate.updateSplit(
        [
          splitAddress as `0x${string}`,
          accountAddresses as `0x${string}`[],
          percentAllocations as number[],
          distributorFee as number,
        ],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.updateSplit(
          [
            splitAddress as `0x${string}`,
            accountAddresses as `0x${string}`[],
            percentAllocations as number[],
            distributorFee as number,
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

  // withdraw
  public async withdraw(
    accountAddress: string,
    withdrawETH: bigint,
    tokenAddresses: string[],
  ): Promise<ContractWriteReturnType<SplitABI, "withdraw">> {
    try {
      this.ensureNotReadOnly();
    } catch (error) {
      return Promise.reject(error);
    }

    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.withdraw(
        [
          accountAddress as `0x${string}`,
          withdrawETH as bigint,
          tokenAddresses as `0x${string}`[],
        ],
        {
          account: (this.client as WalletClient).account,
        },
      );
      const simulated = await this.contract.simulate.withdraw(
        [
          accountAddress as `0x${string}`,
          withdrawETH as bigint,
          tokenAddresses as `0x${string}`[],
        ],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.withdraw(
          [
            accountAddress as `0x${string}`,
            withdrawETH as bigint,
            tokenAddresses as `0x${string}`[],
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
}
