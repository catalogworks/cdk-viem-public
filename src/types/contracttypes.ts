import type {
  Abi,
  Account,
  Chain,
  ContractFunctionArgs,
  ContractFunctionName,
  ContractFunctionReturnType,
  SimulateContractReturnType,
} from "viem";

export type FlexibleSimulateContractReturnType<
  TAbi extends Abi | readonly unknown[],
  TFunctionName extends ContractFunctionName<TAbi, "nonpayable" | "payable">,
  TChain extends Chain | undefined = Chain | undefined,
  TAccount extends Account | undefined = Account | undefined,
> = Omit<
  SimulateContractReturnType<
    TAbi,
    TFunctionName,
    ContractFunctionArgs<TAbi, "nonpayable" | "payable", TFunctionName>,
    TChain,
    TAccount
  >,
  "request"
> & {
  request: {
    address: `0x${string}`;
    value?: bigint | undefined;
    nonce?: number | undefined;
    type?: "legacy" | "eip2930" | "eip1559" | "eip4844" | undefined;
    gas?: bigint | undefined;
    maxFeePerBlobGas?: bigint | undefined;
    gasPrice?: bigint | undefined;
    maxFeePerGas?: bigint | undefined;
    maxPriorityFeePerGas?: bigint | undefined;
    // biome-ignore lint/suspicious/noExplicitAny: allowed
    accessList?: any;
    data?: `0x${string}` | undefined;
    account?: TAccount;
    // biome-ignore lint/suspicious/noExplicitAny: allowed
    [key: string]: any; // Allow for any additional properties
  };
};

export type ContractWriteReturnType<
  TAbi extends Abi | readonly unknown[],
  TFunctionName extends ContractFunctionName<TAbi, "nonpayable" | "payable">,
  TChain extends Chain | undefined = Chain | undefined,
  TAccount extends Account | undefined = Account | undefined,
> = {
  simulation: Omit<
    SimulateContractReturnType<
      TAbi,
      TFunctionName,
      ContractFunctionArgs<TAbi, "nonpayable" | "payable", TFunctionName>,
      TChain,
      TAccount
    >,
    "result"
  > & {
    result: ContractFunctionReturnType<
      TAbi,
      "nonpayable" | "payable",
      TFunctionName
    >;
  };
  transaction: `0x${string}`;
};

// Helper type to extract writable function names from an ABI
export type WriteableFunctionNames<TAbi extends Abi | readonly unknown[]> =
  ContractFunctionName<TAbi, "nonpayable" | "payable">;

export type WriteableFunctionArgs<
  TAbi extends Abi | readonly unknown[],
  TFunctionName extends WriteableFunctionNames<TAbi>,
> = ContractFunctionArgs<TAbi, "nonpayable" | "payable", TFunctionName>;

export type WriteableFunctionArgsFor<
  TAbi extends Abi | readonly unknown[],
  TFunctionName extends WriteableFunctionNames<TAbi>,
> = ContractFunctionArgs<TAbi, "nonpayable" | "payable", TFunctionName>;
