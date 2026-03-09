// test helpers
// helpers.ts

import {
  http,
  createPublicClient,
  createTestClient,
  createWalletClient,
  custom,
} from "viem";
import { privateKeyToAccount } from "viem/accounts";
import {
  type Chain,
  baseSepolia,
  localhost,
  mainnet,
  optimismSepolia,
} from "viem/chains";
import { soladyActions } from "viem/experimental";
import { publicActionsL2 } from "viem/op-stack";

export const pool = Number(process.env.VITEST_POOL_ID ?? 1);

export const localHttpUrl = `http://127.0.0.1:8545/${pool}`;
export const localWsUrl = `ws://127.0.0.1:8545/${pool}`;

export const anvilChainBaseSepolia = {
  ...localhost,
  id: 84532,
  // contracts: baseSepolia.contracts,
  rpcUrls: {
    default: {
      http: [localHttpUrl],
      webSocket: [localWsUrl],
    },
    public: {
      http: [localHttpUrl],
      webSocket: [localWsUrl],
    },
  },
} as const satisfies Chain;

export const testClient = createTestClient({
  chain: anvilChainBaseSepolia,
  mode: "anvil",
  transport: http(localHttpUrl),
});

export const testClientOPSepolia = createTestClient({
  chain: anvilChainBaseSepolia,
  mode: "anvil",
  transport: http(localHttpUrl),
});

export const walletClient = createWalletClient({
  chain: testClient.chain,
  transport: custom(testClient.transport),
  account: "0x5E164cC585f79EEf376bD76c867674f9E0f00722",
});

export const testClientOwner = createTestClient({
  chain: testClient.chain,
  transport: custom(testClient.transport),
  account: "0x5E164cC585f79EEf376bD76c867674f9E0f00722",
  mode: "anvil",
});

export const walletClientOwner = createWalletClient({
  chain: testClient.chain,
  transport: custom(testClient.transport),
  account: "0x5E164cC585f79EEf376bD76c867674f9E0f00722",
});

export const testClientCD = createTestClient({
  chain: testClient.chain,
  transport: custom(testClient.transport),
  account: "0x8a5847fd0e592B058c026C5fDc322AEE834B87F5",
  mode: "anvil",
});

export const walletClientCD = createWalletClient({
  chain: testClient.chain,
  transport: custom(testClient.transport),
  account: "0x8a5847fd0e592B058c026C5fDc322AEE834B87F5",
});

export const publicClientCD = createPublicClient({
  chain: testClient.chain,
  transport: custom(testClient.transport),
});

export const publicClient = createPublicClient({
  chain: testClient.chain,
  transport: custom(testClient.transport),
});

export const testClientCosignOwner = createTestClient({
  chain: testClient.chain,
  transport: custom(testClient.transport),
  account: "0x5E164cC585f79EEf376bD76c867674f9E0f00722",
  mode: "anvil",
});

export const walletClientCosignOwner = createWalletClient({
  chain: testClient.chain,
  transport: custom(testClient.transport),
  account: "0x5E164cC585f79EEf376bD76c867674f9E0f00722",
});

export const publicClientCosign = createPublicClient({
  chain: testClient.chain,
  transport: custom(testClient.transport),
});

const dummyPrivateKeyAccount = privateKeyToAccount(
  // THIS IS A DUMMY PRIVATE KEY - DO NOT USE THIS IN PRODUCTION EVER! IT IS PUBLICLY AVAILABLE AND USED FOR TESTING PURPOSES ONLY
  "0xf2f48ee19680706196e2e339e5da3491186e0c4c5030670656b0e0164837257d",
);
export const walletClientDummyKey = createWalletClient({
  chain: testClient.chain,
  transport: custom(testClient.transport),
  account: dummyPrivateKeyAccount,
}).extend(publicActionsL2());

export async function setBlockNumber(blockNumber: bigint) {
  // setForkBlockNumber(blockNumber);
  await testClient.reset({
    blockNumber: forkBlockNumber,
    jsonRpcUrl: forkUrl,
  });
}

// export async function setForkUrlTestClient(url: string) {
// 	setForkURL(url);
// 	await reset(testClient, {
// 		blockNumber: getForkBlockNumber(),
// 		jsonRpcUrl: getForkURL(),
// 	});
// }

// export async function setBlockNumberOPSepolia(blockNumber: bigint) {
// 	setForkBlockNumber(blockNumber);
// 	await reset(testClientOPSepolia, {
// 		blockNumber: getForkBlockNumber(),
// 		jsonRpcUrl: getForkURL(),
// 	});
// }

export const poolId = Number(process.env.VITEST_POOL_ID ?? 1);

// Type def for catalog protocol contracts
export type CatalogConfiguredAddresses = {
  cnft: string;
};

const messages = new Map();
function warn(message: string) {
  if (!messages.has(message)) {
    messages.set(message, true);
    console.warn(message);
  }
}
export let blockTime: number;
if (process.env.VITE_ANVIL_BLOCK_TIME) {
  blockTime = Number(process.env.VITE_ANVIL_BLOCK_TIME);
} else {
  blockTime = 1;
  warn(
    `\`VITE_ANVIL_BLOCK_TIME\` not found. Falling back to \`${blockTime}\`.`,
  );
}

export let forkBlockNumber: bigint;
if (process.env.VITE_ANVIL_BLOCK_NUMBER_BASE_SEPOLIA) {
  forkBlockNumber = BigInt(
    Number(process.env.VITE_ANVIL_BLOCK_NUMBER_BASE_SEPOLIA),
  );
} else {
  forkBlockNumber = 12956930n;
  warn(
    `\`VITE_ANVIL_BLOCK_NUMBER\` not found. Falling back to \`${forkBlockNumber}\`.`,
  );
}

export let forkUrl: string;
if (process.env.VITE_ANVIL_FORK_URL_BASE_SEPOLIA) {
  forkUrl = process.env.VITE_ANVIL_FORK_URL_BASE_SEPOLIA;
} else {
  forkUrl = "https://base-sepolia.g.alchemy.com";
  warn(`\`VITE_ANVIL_FORK_URL\` not found. Falling back to \`${forkUrl}\`.`);
}
