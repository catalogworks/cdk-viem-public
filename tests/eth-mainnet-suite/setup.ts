import { fetchLogs } from "@viem/anvil";

import { afterAll, afterEach, beforeAll, beforeEach, vi } from "vitest";

import {
  forkBlockNumber,
  poolId,
  setBlockNumber,
  testClient,
  testClientOPSepolia,
} from "./helpers";

// biome-ignore lint/suspicious/noExplicitAny: allowed
type Callback = ((...args: any[]) => any) | undefined;
type Callbacks = Record<string, Callback>;

export const listenersCache = new Map<
  string,
  { id: number; fns: Callbacks }[]
>();
export const cleanupCache = new Map<string, () => void>();
export const promiseCache = new Map();
export const responseCache = new Map();

beforeAll(() => {});

beforeEach(() => {
  promiseCache.clear();
  responseCache.clear();
  listenersCache.clear();
  cleanupCache.clear();
});

afterAll(async () => {
  vi.restoreAllMocks();
  // Reset the anvil instance to the same state it was in before the tests started.
  await Promise.all([
    setBlockNumber(forkBlockNumber),
    testClient.setAutomine(false),
    testClient.setIntervalMining({ interval: 1 }),
  ]);
});

afterEach((context) => {
  // Print the last log entries from anvil after each test.
  context.onTestFailed(async (result) => {
    try {
      const response = await fetchLogs("http://127.0.0.1:8545", poolId);
      const logs = response.slice(-20);

      if (logs.length === 0) {
        return;
      }

      // Try to append the log messages to the vitest error message if possible. Otherwise, print them to the console.
      const error = result.errors?.[0];

      if (error !== undefined) {
        error.message +=
          "\n\nAnvil log output\n=======================================\n";
        error.message += `\n${logs.join("\n")}`;
      } else {
        console.log(...logs);
      }
    } catch {}
  });
});
