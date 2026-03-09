// basecontract.ts
// Base class for contract class wrappers

import type { AddressBook, NetworkName } from "./addresses.js";
import {
  chainIdToNetwork,
  validateAndParseAddress,
  validateAndParseAddressTypeStrict,
} from "./utils.js";

import type {
  Abi,
  Account,
  Address,
  Chain,
  EncodeFunctionDataParameters,
  GetContractReturnType,
  PublicClient,
  TestClient,
  WalletClient,
} from "viem";
import { getContract } from "viem";
import { encodeFunctionData } from "viem/utils";
import type { BundlerClient } from "viem/account-abstraction";

import { base, baseSepolia, goerli, localhost, mainnet } from "viem/chains";

type SupportedChainIds = 1 | 5 | 8453 | 84532 | 1337;

const chainIdToChain: Record<SupportedChainIds, Chain> = {
  1: mainnet,
  5: goerli,
  8453: base,
  84532: baseSepolia,
  1337: localhost,
};

type ClientType = WalletClient | PublicClient | TestClient | BundlerClient;

export class BaseContract<
  ContractNames extends string,
  TAbi extends Abi | readonly unknown[],
> {
  public chainId: SupportedChainIds;
  public chain: Chain;
  public contractAddress: Address;
  public client: ClientType;
  public contract: GetContractReturnType<TAbi, ClientType, Address>;
  public readOnly: boolean;
  private abi: TAbi;

  // Constructor
  // @param {ClientType} client Viem client instance (WalletClient, PublicClient, TestClient)
  // @param {SupportedChainIds} chainId Chain ID of the network to use
  // @param {TAbi} abi ABI of the contract
  // @param {ContractNames} contractAddressBookName Name of the contract in the address book
  // @param {AddressBook<ContractNames>} addressBook Address book containing contract addresses
  // @param {Address} contractAddress deployed Address of the contract to use
  // @returns {Promise<BaseContract>} A new BaseContract instance
  constructor(
    client: ClientType,
    chainId: SupportedChainIds,
    abi: TAbi,
    contractAddressBookName: ContractNames,
    addressBook: AddressBook<ContractNames>,
    contractAddress?: Address,
  ) {
    this.readOnly = client.type === "publicClient";
    this.client = client;
    this.chainId = chainId;
    this.abi = abi;

    if (contractAddress) {
      this.contractAddress = validateAndParseAddressTypeStrict(contractAddress);
    } else {
      // get contract address based on chainId/network
      const network =
        chainId === 1337 ? chainIdToNetwork(1) : chainIdToNetwork(chainId);
      this.contractAddress = validateAndParseAddressTypeStrict(
        addressBook[network][contractAddressBookName],
      );
    }
    this.chain =
      chainIdToChain[chainId] ||
      (() => {
        throw new Error(`Unsupported chainId: ${chainId}`);
      })();
    this.contract = this.initializeContract(abi);
  }

  private initializeContract(
    abi: TAbi,
  ): GetContractReturnType<TAbi, ClientType, Address> {
    return getContract({
      abi,
      address: this.contractAddress,
      client: this.client,
    });
  }

  // Protected methods
  // Throws an error if called on read-only instance
  // @returns {void}
  protected ensureNotReadOnly(): asserts this is BaseContract<
    ContractNames,
    TAbi
  > & { client: WalletClient | TestClient } {
    if (this.readOnly) {
      throw new Error("ensureReadOnly: Cannot modify read-only instance");
    }
  }

  protected getAccount(): Account {
    if (this.client.type !== "publicClient") {
      const account = this.client.account;
      if (!account) {
        throw new Error("No account found for WalletClient or TestClient");
      }
      return account;
    }
    throw new Error("PublicClient does not support transactions");
  }

  protected encodeFunctionData(
    functionName: keyof TAbi & string,
    args: unknown[],
  ): `0x${string}` {
    return encodeFunctionData({
      abi: this.abi as Abi,
      functionName,
      args,
    } as EncodeFunctionDataParameters);
  }

  public getAccountPublic(): Account {
    return this.getAccount();
  }

  public clientIsBundlerClient(): boolean {
    // check that client is a BundlerClient
    if (this.client.type === 'bundlerClient') {
      return true;
    }
    return false;
  }

  public accountIsSmartAccount(): boolean {
    if (this.client.account && this.client.account.type === "smart") {
      return true;
    } else {
      return false
    }
  }

  public async accountSupportsPaymaster(): Promise<boolean> {
    // check that client is a walletClient
    if (this.client.type !== "walletClient") {
      throw new Error("accountSupportsPaymaster: Not a WalletClient");
    }
    const client = this.client as WalletClient;
    const chainId = this.client.chain?.id;

    if (!chainId) {
      throw new Error("accountSupportsPaymaster: No chainId found");
    }

    const capabilities = await client.getCapabilities({
      chainId: chainId
    });

    if (!capabilities) {
      throw new Error("accountSupportsPaymaster: No capabilities found");
    }

    if (capabilities.paymasterService?.supported) {
      return capabilities.paymasterService.supported;
    }

    return false;

  }
}
