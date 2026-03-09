import { PrivateKeyAccount, WalletClient } from "viem";


export const BASE_MAINNET_SMART_ACCOUNT_ADDRESS = "0x000100abaad02f1cfC8Bbe32bD5a564817339E72";
export const BASE_SEPOLIA_SMART_ACCOUNT_ADDRESS = BASE_MAINNET_SMART_ACCOUNT_ADDRESS;


export const coinbaseSmartWalletProxyBytecode =
    "0x363d3d373d3d363d7f360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc545af43d6000803e6038573d6000fd5b3d6000f3";

export const coinbaseSmartWalletV1Implementation = BASE_MAINNET_SMART_ACCOUNT_ADDRESS;
export const magicSpendAddress = "0x011A61C07DbF256A68256B1cB51A5e246730aB92";
export const erc1967ProxyImplementationSlot =
    "0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc";

export const coinbaseSmartWalletMinimalABI = [
    {
        type: "function",
        name: "executeBatch",
        inputs: [
            {
                name: "calls",
                type: "tuple[]",
                internalType: "struct CoinbaseSmartWallet.Call[]",
                components: [
                    {
                        name: "target",
                        type: "address",
                        internalType: "address",
                    },
                    {
                        name: "value",
                        type: "uint256",
                        internalType: "uint256",
                    },
                    {
                        name: "data",
                        type: "bytes",
                        internalType: "bytes",
                    },
                ],
            },
        ],
        outputs: [],
        stateMutability: "payable",
    },
];

export const upgradeEOAToSmartAccount = async (
    client: WalletClient,
    smartAccountAddress: `0x${string}`,
) => {
    try {
        const chainId = await client.getChainId();
        const capabilities = await client.getCapabilities({
            chainId: chainId,
        });


        if (capabilities.paymasterService?.supported) {
            // does not need upgrade
            throw new Error(
                "EOA does not need upgrade, paymaster service is supported",
            );
        } else {
            // upgrade to smart account
            if (!client.account) {
                throw new Error("No account found for WalletClient");
            }

            const authorization = await client.signAuthorization({
                account: client.account,
                contractAddress: smartAccountAddress,
                executor: 'self'
            });

            const txHash = await client.sendTransaction({
                authorizationList: [authorization],
                to: client.account.address,
                account: client.account,
                chain: client.chain,
            });
            return txHash;
        }


    } catch (error) {
        console.error("Error upgrading EOA to Smart Account:", error);
        throw error;
    }
}

export const upgradeEOAToSmartAccountWithRelayer = async (
    client: WalletClient,
    relayerAccount: PrivateKeyAccount,
    smartAccountAddress: `0x${string}`,
) => {
    try {
        const chainId = await client.getChainId();
        const capabilities = await client.getCapabilities({
            chainId: chainId,
        });

        if (capabilities.paymasterService?.supported) {
            // does not need upgrade
            throw new Error(
                "EOA does not need upgrade, paymaster service is supported",
            );
        } else {
            // upgrade to smart account
            if (!client.account) {
                throw new Error("No account found for WalletClient");
            }

            const authorization = await client.signAuthorization({
                account: relayerAccount,
                contractAddress: smartAccountAddress,
            });

            const txHash = await client.sendTransaction({
                authorizationList: [authorization],
                to: relayerAccount.address,
                account: relayerAccount,
                chain: client.chain,
            });
            return txHash;
        }
    } catch (error) {
        console.error("Error upgrading EOA to Smart Account with Relayer:", error);
        throw error;
    }
}