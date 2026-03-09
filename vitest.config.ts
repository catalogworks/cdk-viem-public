import { defineConfig } from "vitest/config";

const testSuite = process.env.TEST_SUITE;
console.log("Current Test Suite:", process.env.TEST_SUITE);

function getTestSuiteConfig(suite: string | undefined) {
  switch (suite) {
    case "eth-mainnet":
      return {
        globalSetup: "./tests/eth-mainnet-suite/globalSetup.ts",
        setupFiles: ["dotenv/config", "./tests/eth-mainnet-suite/setup.ts"],
        include: ["./tests/eth-mainnet-suite/**/*.{test,spec}.{ts,tsx,js,jsx}"],
      };
    case "base-sepolia":
      return {
        globalSetup: "./tests/base-sepolia-suite/globalSetup.ts",
        setupFiles: ["dotenv/config", "./tests/base-sepolia-suite/setup.ts"],
        include: [
          "./tests/base-sepolia-suite/**/*.{test,spec}.{ts,tsx,js,jsx}",
        ],
      };
    default:
      return {
        globalSetup: "./tests/eth-mainnet-suite/globalSetup.ts",
        setupFiles: ["dotenv/config", "./tests/eth-mainnet-suite/setup.ts"],
      };
  }
}

export default defineConfig({
  root: ".",
  test: {
    globals: true,
    environment: "node",
    testTimeout: 100_000,
    exclude: ["./tests/eth-mainnet-suite/temp-ignored/**", "./node_modules/**"],
    ...getTestSuiteConfig(testSuite),
  },
});
