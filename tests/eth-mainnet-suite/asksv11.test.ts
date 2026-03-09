// asksv11.test.ts
// Jest test suite for AsksV11 class

import { AsksV11 } from "../../src/asksv11";

import { zoraAddresses } from "../../src/addresses";

import { beforeAll, beforeEach, describe, expect, it, test } from "vitest";
import type { AskData, Ask as AskType } from "../../src/types";
import {
  anvilChain,
  localHttpUrl,
  pool,
  publicClient,
  publicClientCD,
  testClientCD,
  testClientOwner,
  walletClientOwner,
} from "./helpers";

import { http, createPublicClient, parseEther, zeroAddress } from "viem";
import { mainnet } from "viem/chains";
import { testClient, walletClient, walletClientCD } from "./helpers";
testClient.setLoggingEnabled(true);
const client = testClient;

describe("Zora V3 Asks", () => {
  describe("constructor", () => {
    it("throws an error if the contract address is not valid", () => {
      const wallet = client;
      expect(() => {
        new AsksV11(wallet, 5, "0xpee pee poo poo");
      }).toThrow("Invariant failed: 0xpee pee poo poo is not a valid address");
    });

    it("sets the instance to readOnly=false if signer is specified", async () => {
      const wallet = client;
      client.type = "walletClient";
      await client.impersonateAccount({
        address: "0x8a5847fd0e592B058c026C5fDc322AEE834B87F5",
      });
      const asks = new AsksV11(wallet, 1);

      expect(asks.readOnly).toBe(false);
    });

    it("sets the instance to readOnly if a provider is specified", () => {
      const provider = createPublicClient({
        chain: mainnet,
        transport: http(),
      });
      const asks = new AsksV11(provider, 1, zoraAddresses.mainnet.AsksV1_1);

      expect(asks.readOnly).toBe(true);
    });

    it("initializes an instance with the checksum address for specific chainId", () => {
      const wallet = client;
      const mainnetAddress = zoraAddresses.mainnet.AsksV1_1;
      const asks = new AsksV11(wallet, 1);

      expect(asks.contractAddress).toEqual(mainnetAddress);
    });
  });

  // CONTRACT FUNCTIONS

  describe("contract functions", () => {
    const providerInstance = client;
    const mainAccountEOA =
      "0x8a5847fd0e592B058c026C5fDc322AEE834B87F5" as `0x${string}`;
    const otherAccountEOA =
      "0x2040b72e46de3D7959039CcfeD505e44E2a2baC0" as `0x${string}`;
    const ownerAccountEOA =
      "0x489E043540ff11eC22226CA0a6f6F8e3040c7b5A" as `0x${string}`;

    describe("write functions", () => {
      let defaultAskData: AskData;

      beforeEach(async () => {
        defaultAskData = {
          tokenContract: "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
          tokenId: BigInt(1),
          askPrice: BigInt(100),
          askCurrency: zoraAddresses.mainnet.WETH,
          sellerFundsRecipient: mainAccountEOA,
          findersFeeBPS: 50,
        };
      });
      describe("createAsk", () => {
        //01
        it("throws an error on read only instance", async () => {
          const provider = createPublicClient({
            chain: anvilChain,
            transport: http(),
          });
          const asks = new AsksV11(
            provider,
            1,
            "0x6170B3C3A54C3d8c854934cBC314eD479b2B29A3",
          );
          expect(asks.readOnly).toBe(true);

          await expect(
            asks.createAsk(
              defaultAskData.tokenContract,
              defaultAskData.tokenId,
              defaultAskData.askPrice,
              defaultAskData.askCurrency,
              defaultAskData.sellerFundsRecipient,
              defaultAskData.findersFeeBPS,
            ),
          ).rejects.toThrowError(
            "ensureReadOnly: Cannot modify read-only instance",
          );
        });

        //02
        it("throws an error if the input contract address is not valid", async () => {
          const asks = new AsksV11(
            walletClientCD,
            1,
            "0x6170B3C3A54C3d8c854934cBC314eD479b2B29A3",
          );
          expect(asks.readOnly).toBe(false);

          await expect(
            asks.createAsk(
              "pee pee poo poo",
              BigInt(1),
              BigInt(100),
              defaultAskData.askCurrency,
              mainAccountEOA,
              50,
            ),
          ).rejects.toThrowError(
            "Invariant failed: pee pee poo poo is not a valid address",
          );
        });

        //03
        it("throws an error if the input token address is not valid", async () => {
          const asks = new AsksV11(
            walletClientCD,
            1,
            "0x6170B3C3A54C3d8c854934cBC314eD479b2B29A3",
          );
          expect(asks.readOnly).toBe(false);

          await expect(
            asks.createAsk(
              defaultAskData.tokenContract,
              BigInt(1),
              BigInt(100),
              "pee pee poo poo",
              mainAccountEOA,
              50,
            ),
          ).rejects.toThrowError(
            "Invariant failed: pee pee poo poo is not a valid address",
          );
        });

        //04
        it("creates an ask", async () => {
          const asks = new AsksV11(
            testClientCD,
            1,
            "0x6170B3C3A54C3d8c854934cBC314eD479b2B29A3",
          );
          expect(asks.readOnly).toBe(false);

          const tx = await asks.createAsk(
            defaultAskData.tokenContract,
            BigInt(751),
            BigInt(100),
            zeroAddress,
            mainAccountEOA,
            50,
          );

          if ("transaction" in tx && tx.transaction) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: tx.transaction,
            });
            expect(receipt.status).toEqual("success");
          }
        });
      });

      describe("setAskPrice", () => {
        //01
        it("throws an error on read only instance", async () => {
          const asks = new AsksV11(
            publicClient,
            1,
            "0x6170B3C3A54C3d8c854934cBC314eD479b2B29A3",
          );

          expect(asks.readOnly).toBe(true);

          await expect(
            asks.setAskPrice(
              defaultAskData.tokenContract,
              defaultAskData.tokenId,
              defaultAskData.askPrice,
              defaultAskData.askCurrency,
            ),
          ).rejects.toThrowError(
            "ensureReadOnly: Cannot modify read-only instance",
          );
        });

        //02
        it("throws an error if the input contract address is not valid", async () => {
          const asks = new AsksV11(
            walletClientCD,
            1,
            "0x6170B3C3A54C3d8c854934cBC314eD479b2B29A3",
          );

          expect(asks.readOnly).toBe(false);

          await expect(
            asks.setAskPrice(
              "pee pee poo poo",
              BigInt(1),
              BigInt(100),
              defaultAskData.askCurrency,
            ),
          ).rejects.toThrowError(
            "Invariant failed: pee pee poo poo is not a valid address",
          );
        });

        //03
        it("throws an error if the input token address is not valid", async () => {
          const asks = new AsksV11(
            walletClientCD,
            1,
            "0x6170B3C3A54C3d8c854934cBC314eD479b2B29A3",
          );
          expect(asks.readOnly).toBe(false);

          await expect(
            asks.setAskPrice(
              defaultAskData.tokenContract,
              BigInt(1),
              BigInt(100),
              "pee pee poo poo",
            ),
          ).rejects.toThrowError(
            "Invariant failed: pee pee poo poo is not a valid address",
          );
        });

        //04
        it("sets the ask price", async () => {
          const asks = new AsksV11(
            walletClientCD,
            1,
            "0x6170B3C3A54C3d8c854934cBC314eD479b2B29A3",
          );
          expect(asks.readOnly).toBe(false);

          const updateTx = await asks.setAskPrice(
            defaultAskData.tokenContract,
            BigInt(751),
            BigInt(100),
            defaultAskData.askCurrency,
          );

          if ("transaction" in updateTx && updateTx.transaction) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: updateTx.transaction,
            });
            expect(receipt.status).toEqual("success");
          }
        });
      });

      describe("cancelAsk", () => {
        //01
        it("throws an error on read only instance", async () => {
          const asks = new AsksV11(
            publicClient,
            1,
            "0x6170B3C3A54C3d8c854934cBC314eD479b2B29A3",
          );

          expect(asks.readOnly).toBe(true);

          await expect(
            asks.cancelAsk(defaultAskData.tokenContract, BigInt(1)),
          ).rejects.toThrowError(
            "ensureReadOnly: Cannot modify read-only instance",
          );
        });

        //02
        it("throws an error if the input contract address is not valid", async () => {
          const asks = new AsksV11(
            testClientCD,
            1,
            "0x6170B3C3A54C3d8c854934cBC314eD479b2B29A3",
          );
          expect(asks.readOnly).toBe(false);

          await expect(
            asks.cancelAsk("pee pee poo poo", BigInt(1)),
          ).rejects.toThrowError(
            "Invariant failed: pee pee poo poo is not a valid address",
          );
        });

        //03
        it("cancels the ask", async () => {
          const asks = new AsksV11(
            testClientCD,
            1,
            "0x6170B3C3A54C3d8c854934cBC314eD479b2B29A3",
          );
          expect(asks.readOnly).toBe(false);

          const updateTx = await asks.cancelAsk(
            defaultAskData.tokenContract,
            BigInt(751),
          );
          if ("transaction" in updateTx && updateTx.transaction) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: updateTx.transaction,
            });
            expect(receipt.status).toEqual("success");
          }
        });
      });

      describe("fillAsk", () => {
        //01
        it("throws an error on read only instance", async () => {
          const asks = new AsksV11(
            publicClient,
            1,
            "0x6170B3C3A54C3d8c854934cBC314eD479b2B29A3",
          );
          expect(asks.readOnly).toBe(true);

          await expect(
            asks.fillAsk(
              defaultAskData.tokenContract,
              BigInt(1),
              defaultAskData.askCurrency,
              BigInt(100),
              mainAccountEOA,
            ),
          ).rejects.toThrowError(
            "ensureReadOnly: Cannot modify read-only instance",
          );
        });

        //02
        it("throws an error if the input contract address is not valid", async () => {
          const asks = new AsksV11(
            testClientCD,
            1,
            "0x6170B3C3A54C3d8c854934cBC314eD479b2B29A3",
          );
          expect(asks.readOnly).toBe(false);

          await expect(
            asks.fillAsk(
              "pee pee poo poo",
              BigInt(1),
              defaultAskData.askCurrency,
              BigInt(100),
              mainAccountEOA,
            ),
          ).rejects.toThrowError(
            "Invariant failed: pee pee poo poo is not a valid address",
          );
        });

        //03
        it("throws an error if the input token address is not valid", async () => {
          const asks = new AsksV11(
            testClientCD,
            1,
            "0x6170B3C3A54C3d8c854934cBC314eD479b2B29A3",
          );
          expect(asks.readOnly).toBe(false);

          await expect(
            asks.fillAsk(
              defaultAskData.tokenContract,
              BigInt(1),
              "pee pee poo poo",
              BigInt(100),
              mainAccountEOA,
            ),
          ).rejects.toThrowError(
            "Invariant failed: pee pee poo poo is not a valid address",
          );
        });

        //04
        it("throws an error if the input wallet address is not valid", async () => {
          const asks = new AsksV11(
            testClientCD,
            1,
            "0x6170B3C3A54C3d8c854934cBC314eD479b2B29A3",
          );
          expect(asks.readOnly).toBe(false);

          await expect(
            asks.fillAsk(
              defaultAskData.tokenContract,
              BigInt(1),
              defaultAskData.askCurrency,
              BigInt(100),
              "pee pee poo poo",
            ),
          ).rejects.toThrowError(
            "Invariant failed: pee pee poo poo is not a valid address",
          );
        });

        //05
        it("fills an ask", async () => {
          await testClient.setBalance({
            address: walletClientCD.account.address,
            value: parseEther("1000000"),
          });
          const asks = new AsksV11(
            walletClientCD,
            1,
            "0x6170B3C3A54C3d8c854934cBC314eD479b2B29A3",
          );

          expect(asks.readOnly).toBe(false);

          const askAmount = await asks.fetchAskForNFT(
            defaultAskData.tokenContract,
            BigInt(881),
          );
          console.log(askAmount);

          const updateTx = await asks.fillAsk(
            defaultAskData.tokenContract,
            BigInt(881),
            zeroAddress,
            askAmount[4],
            zeroAddress,
            askAmount[4],
          );

          if ("transaction" in updateTx && updateTx.transaction) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: updateTx.transaction,
            });
            expect(receipt.status).toEqual("success");
          }
        });
      });
    });
  });
});
