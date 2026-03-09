// test helpers
// helpers.ts

import {
  http,
  createPublicClient,
  createTestClient,
  createWalletClient,
  custom,
} from "viem";
import { type Chain, localhost, mainnet, optimismSepolia } from "viem/chains";

export const pool = Number(process.env.VITEST_POOL_ID ?? 1);

export const localHttpUrl = `http://127.0.0.1:8545/${pool}`;
export const localWsUrl = `ws://127.0.0.1:8545/${pool}`;

export const anvilChain = {
  ...localhost,
  id: 1,
  contracts: mainnet.contracts,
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

export const anvilChainOPSepolia = {
  ...localhost,
  id: 11155420,
  contracts: optimismSepolia.contracts,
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
  chain: anvilChain,
  mode: "anvil",
  transport: http(localHttpUrl),
});

export const testClientOPSepolia = createTestClient({
  chain: anvilChainOPSepolia,
  mode: "anvil",
  transport: http(localHttpUrl),
});

export const walletClient = createWalletClient({
  chain: testClient.chain,
  transport: custom(testClient.transport),
  account: "0x489E043540ff11eC22226CA0a6f6F8e3040c7b5A",
});

export const testClientOwner = createTestClient({
  chain: testClient.chain,
  transport: custom(testClient.transport),
  account: "0x489E043540ff11eC22226CA0a6f6F8e3040c7b5A",
  mode: "anvil",
});

export const walletClientOwner = createWalletClient({
  chain: testClient.chain,
  transport: custom(testClient.transport),
  account: "0x489E043540ff11eC22226CA0a6f6F8e3040c7b5A",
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
  chain: testClientOPSepolia.chain,
  transport: custom(testClientOPSepolia.transport),
  account: "0x5E164cC585f79EEf376bD76c867674f9E0f00722",
  mode: "anvil",
});

export const walletClientCosignOwner = createWalletClient({
  chain: testClientOPSepolia.chain,
  transport: custom(testClientOPSepolia.transport),
  account: "0x5E164cC585f79EEf376bD76c867674f9E0f00722",
});

export const publicClientCosign = createPublicClient({
  chain: testClientOPSepolia.chain,
  transport: custom(testClientOPSepolia.transport),
});

export async function setBlockNumber(blockNumber: bigint) {
  await testClient.reset({
    blockNumber: blockNumber,
    jsonRpcUrl: forkUrl,
  });
}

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
if (process.env.VITE_ANVIL_BLOCK_NUMBER) {
  forkBlockNumber = BigInt(Number(process.env.VITE_ANVIL_BLOCK_NUMBER));
} else {
  forkBlockNumber = 16280770n;
  warn(
    `\`VITE_ANVIL_BLOCK_NUMBER\` not found. Falling back to \`${forkBlockNumber}\`.`,
  );
}

export let forkUrl: string;
if (process.env.VITE_ANVIL_FORK_URL) {
  forkUrl = process.env.VITE_ANVIL_FORK_URL;
} else {
  forkUrl = "https://cloudflare-eth.com";
  warn(`\`VITE_ANVIL_FORK_URL\` not found. Falling back to \`${forkUrl}\`.`);
}
