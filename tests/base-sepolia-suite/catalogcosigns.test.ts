// catalogcosigns.test.ts
// Jest test suite for catalog cosigns class

import { CatalogCosigns } from "../../src/catalogcosigns";

import { addresses as CatalogAddresses } from "../../src/addresses";

import { beforeAll, beforeEach, describe, expect, it, test } from "vitest";
import {
  localHttpUrl,
  pool,
  publicClient,
  publicClientCD,
  testClient,
  testClientCD,
  testClientOwner,
  walletClientOwner,
} from "./helpers";

import { http, createPublicClient, parseEther, zeroAddress } from "viem";
import { mainnet } from "viem/chains";
import {
  publicClientCosign,
  testClientOPSepolia,
  walletClient,
  walletClientCD,
  walletClientCosignOwner,
} from "./helpers";

const client = testClient;

const ADDRESS_ZERO =
  "0x0000000000000000000000000000000000000000" as `0x${string}`;

beforeEach(async () => {});

describe("Catalog Cosigns", () => {
  describe("constructor", () => {
    it("throws an error if the contract address is not valid", () => {
      const wallet = client;
      expect(() => {
        new CatalogCosigns(wallet, 84532, "0xpee pee poo poo");
      }).toThrow("Invariant failed: 0xpee pee poo poo is not a valid address");
    });

    it("sets the instance to readOnly=false if signer is specified", async () => {
      const wallet = client;
      client.type = "walletClient";
      await client.impersonateAccount({
        address: "0x8a5847fd0e592B058c026C5fDc322AEE834B87F5",
      });
      const asks = new CatalogCosigns(wallet, 84532);

      expect(asks.readOnly).toBe(false);
    });

    it("sets the instance to readOnly if a provider is specified", () => {
      const provider = createPublicClient({
        chain: mainnet,
        transport: http(),
      });
      const asks = new CatalogCosigns(
        provider,
        84532,
        CatalogAddresses.base_sepolia.cosigns,
      );

      expect(asks.readOnly).toBe(true);
    });

    it("initializes an instance with the checksum address for specific chainId", () => {
      const wallet = client;
      const opsepoliaAddress = CatalogAddresses.base_sepolia.cosigns;
      const cosigns = new CatalogCosigns(wallet, 84532);

      expect(cosigns.contractAddress).toEqual(opsepoliaAddress);
    });

    it("initializes an instance with the checksum address for specific chainId when the client uses a custom type", () => {
      const wallet = client;
      wallet.type = "base";
      const opsepoliaAddress = CatalogAddresses.base_sepolia.cosigns;
      const cosigns = new CatalogCosigns(wallet, 84532);

      expect(cosigns.contractAddress).toEqual(opsepoliaAddress);
    });
  });

  // CONTRACT FUNCTIONS

  describe("contract functions", () => {
    const providerInstance = client;
    const mainAccountEOA =
      "0x8a5847fd0e592B058c026C5fDc322AEE834B87F5" as `0x${string}`;

    describe("write functions", () => {
      beforeEach(async () => {
        // do something
      });
      describe("mint token admin", () => {
        //01
        it("throws an error on read only instance", async () => {
          const provider = publicClientCosign;
          const cosigns = new CatalogCosigns(provider, 84532);
          expect(cosigns.readOnly).toBe(true);

          // fetch tokenId
          const tokenId = await cosigns.fetchTokenId(
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
            562n,
          );

          await expect(
            cosigns.mintTokenAdmin(mainAccountEOA, tokenId, 1n),
          ).rejects.toThrowError(
            "ensureReadOnly: Cannot modify read-only instance",
          );
        });

        it("throws an error if the input address is not valid", async () => {
          const wallet = client;
          client.type = "walletClient";
          await client.impersonateAccount({
            address: "0x8a5847fd0e592B058c026C5fDc322AEE834B87F5",
          });
          const cosigns = new CatalogCosigns(wallet, 84532);

          expect(cosigns.readOnly).toBe(false);
          await expect(
            cosigns.mintTokenAdmin("pee pee poo poo" as `0x${string}`, 1n, 1n),
          ).rejects.toThrowError(
            "Invariant failed: pee pee poo poo is not a valid address",
          );
        });

        it("fails to mint a token for admin/artist if client type is specified as public", async () => {
          const wallet = walletClientCD;
          wallet.type = "publicClient";
          const cosigns = new CatalogCosigns(wallet, 84532);

          expect(cosigns.readOnly).toBe(true);

          wallet.type = "walletClient";
        });

        it("mints a token for admin/artist", async () => {
          const wallet = walletClientCD;
          const cosigns = new CatalogCosigns(wallet, 84532);

          expect(cosigns.readOnly).toBe(false);

          const tokenId = await cosigns.fetchTokenId(
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
            562n,
          );
          const mintTx = await cosigns.mintTokenAdmin(
            mainAccountEOA,
            tokenId,
            1n,
          );

          if ("transaction" in mintTx && mintTx.transaction) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: mintTx.transaction,
            });
            expect(receipt.status).toEqual("success");
          }
        });

        it("mints a token for admin/artist when input client has bizarre type", async () => {
          const wallet = walletClientCD;
          wallet.type = "base";
          const cosigns = new CatalogCosigns(wallet, 84532);

          expect(cosigns.readOnly).toBe(false);

          const tokenId = await cosigns.fetchTokenId(
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
            562n,
          );
          const mintTx = await cosigns.mintTokenAdmin(
            mainAccountEOA,
            tokenId,
            1n,
          );

          if ("transaction" in mintTx && mintTx.transaction) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: mintTx.transaction,
            });
            expect(receipt.status).toEqual("success");
          }
        });
      });

      describe("purchase token", () => {
        it("throws an error on read only instance", async () => {
          const provider = publicClientCosign;
          const cosigns = new CatalogCosigns(provider, 84532);
          expect(cosigns.readOnly).toBe(true);

          // fetch tokenId
          const tokenId = await cosigns.fetchTokenId(
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
            562n,
          );

          await expect(
            cosigns.purchaseToken(
              parseEther("0.001"),
              tokenId,
              1n,
              ADDRESS_ZERO,
              ADDRESS_ZERO,
            ),
          ).rejects.toThrowError(
            "ensureReadOnly: Cannot modify read-only instance",
          );
        });

        it("throws an error if the input referral address is not valid", async () => {
          const wallet = walletClientCD;
          const cosigns = new CatalogCosigns(wallet, 84532);

          expect(cosigns.readOnly).toBe(false);
          // fetch tokenId
          const tokenId = await cosigns.fetchTokenId(
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
            562n,
          );
          await expect(
            cosigns.purchaseToken(
              parseEther("0.001"),
              tokenId,
              1n,
              "pee pee poo poo" as `0x${string}`,
              ADDRESS_ZERO,
            ),
          ).rejects.toThrowError(
            "Invariant failed: pee pee poo poo is not a valid address",
          );
        });

        it("purchases the token with no referral address", async () => {
          const wallet = walletClientCD;
          const cosigns = new CatalogCosigns(wallet, 84532);

          expect(cosigns.readOnly).toBe(false);
          // fetch tokenId
          const tokenId = await cosigns.fetchTokenId(
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
            562n,
          );
          const purchaseTx = await cosigns.purchaseToken(
            parseEther("0.001"),
            tokenId,
            1n,
            ADDRESS_ZERO,
            ADDRESS_ZERO,
          );

          if ("transaction" in purchaseTx && purchaseTx.transaction) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: purchaseTx.transaction,
            });
            expect(receipt.status).toEqual("success");
          }
        });

        it("purchases the token with no referral address for an input recipient", async () => {
          const wallet = walletClientCD;
          const cosigns = new CatalogCosigns(wallet, 84532);

          const recipient =
            "0x2040b72e46de3D7959039CcfeD505e44E2a2baC0" as `0x${string}`;

          expect(cosigns.readOnly).toBe(false);
          // fetch tokenId
          const tokenId = await cosigns.fetchTokenId(
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
            562n,
          );
          const purchaseTx = await cosigns.purchaseTokenForRecipient(
            parseEther("0.001"),
            tokenId,
            1n,
            recipient,
            ADDRESS_ZERO,
            ADDRESS_ZERO,
          );

          if ("transaction" in purchaseTx && purchaseTx.transaction) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: purchaseTx.transaction,
            });
            expect(receipt.status).toEqual("success");

            const tokenBalanceOfRecipient = await cosigns.fetchBalanceOf(
              recipient,
              tokenId,
            );

            expect(tokenBalanceOfRecipient).toEqual(1n);
          }
        });

        it("purchases the token with an input referral address", async () => {
          const wallet = walletClientCD;
          const cosigns = new CatalogCosigns(wallet, 84532);

          expect(cosigns.readOnly).toBe(false);
          // fetch tokenId
          const tokenId = await cosigns.fetchTokenId(
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
            562n,
          );
          const purchaseTx = await cosigns.purchaseToken(
            parseEther("0.001"),
            tokenId,
            1n,
            "0x8a5847fd0e592B058c026C5fDc322AEE834B87F5" as `0x${string}`,
            ADDRESS_ZERO,
          );

          if ("transaction" in purchaseTx && purchaseTx.transaction) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: purchaseTx.transaction,
            });
            expect(receipt.status).toEqual("success");
          }
        });
      });

      describe("purchase token dual referral", () => {
        it("throws an error on read only instance", async () => {
          const provider = publicClientCosign;
          const cosigns = new CatalogCosigns(provider, 84532);
          expect(cosigns.readOnly).toBe(true);

          // fetch tokenId
          const tokenId = await cosigns.fetchTokenId(
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
            562n,
          );

          await expect(
            cosigns.purchaseToken(
              parseEther("0.001"),
              tokenId,
              1n,
              ADDRESS_ZERO,
              ADDRESS_ZERO,
            ),
          ).rejects.toThrowError(
            "ensureReadOnly: Cannot modify read-only instance",
          );
        });

        it("throws an error if the 1st input referral address is not valid", async () => {
          const wallet = walletClientCD;
          const cosigns = new CatalogCosigns(wallet, 84532);

          expect(cosigns.readOnly).toBe(false);
          // fetch tokenId
          const tokenId = await cosigns.fetchTokenId(
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
            562n,
          );
          await expect(
            cosigns.purchaseToken(
              parseEther("0.001"),
              tokenId,
              1n,
              "pee pee poo poo" as `0x${string}`,
              ADDRESS_ZERO,
            ),
          ).rejects.toThrowError(
            "Invariant failed: pee pee poo poo is not a valid address",
          );
        });

        it("throws an error if the 2nd input referral address is not valid", async () => {
          const wallet = walletClientCD;
          const cosigns = new CatalogCosigns(wallet, 84532);

          expect(cosigns.readOnly).toBe(false);
          // fetch tokenId
          const tokenId = await cosigns.fetchTokenId(
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
            562n,
          );
          await expect(
            cosigns.purchaseToken(
              parseEther("0.001"),
              tokenId,
              1n,
              ADDRESS_ZERO,
              "pee pee poo poo" as `0x${string}`,
            ),
          ).rejects.toThrowError(
            "Invariant failed: pee pee poo poo is not a valid address",
          );
        });

        it("throws an error if both referral addresses are invalid", async () => {
          const wallet = walletClientCD;
          const cosigns = new CatalogCosigns(wallet, 84532);

          expect(cosigns.readOnly).toBe(false);
          // fetch tokenId
          const tokenId = await cosigns.fetchTokenId(
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
            562n,
          );
          await expect(
            cosigns.purchaseToken(
              parseEther("0.001"),
              tokenId,
              1n,
              "pee pee poo poo" as `0x${string}`,
              "pee pee poo poo" as `0x${string}`,
            ),
          ).rejects.toThrowError(
            "Invariant failed: pee pee poo poo is not a valid address",
          );
        });

        it("purchases the token with no referral address", async () => {
          const wallet = walletClientCD;
          const cosigns = new CatalogCosigns(wallet, 84532);

          expect(cosigns.readOnly).toBe(false);
          // fetch tokenId
          const tokenId = await cosigns.fetchTokenId(
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
            562n,
          );
          const purchaseTx = await cosigns.purchaseToken(
            parseEther("0.001"),
            tokenId,
            1n,
            ADDRESS_ZERO,
            ADDRESS_ZERO,
          );

          if ("transaction" in purchaseTx && purchaseTx.transaction) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: purchaseTx.transaction,
            });
            expect(receipt.status).toEqual("success");
          }
        });

        it("purchases the token with an input referral address", async () => {
          const wallet = walletClientCD;
          const cosigns = new CatalogCosigns(wallet, 84532);

          expect(cosigns.readOnly).toBe(false);
          // fetch tokenId
          const tokenId = await cosigns.fetchTokenId(
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
            562n,
          );
          const purchaseTx = await cosigns.purchaseToken(
            parseEther("0.001"),
            tokenId,
            1n,
            "0x8a5847fd0e592B058c026C5fDc322AEE834B87F5" as `0x${string}`,
            ADDRESS_ZERO,
          );

          if ("transaction" in purchaseTx && purchaseTx.transaction) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: purchaseTx.transaction,
            });
            expect(receipt.status).toEqual("success");
          }
        });

        it("purchases the token with 2 input referral addresses", async () => {
          const wallet = walletClientCD;
          const cosigns = new CatalogCosigns(wallet, 84532);

          expect(cosigns.readOnly).toBe(false);
          // fetch tokenId
          const tokenId = await cosigns.fetchTokenId(
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
            562n,
          );
          const purchaseTx = await cosigns.purchaseToken(
            parseEther("0.001"),
            tokenId,
            1n,
            "0x8a5847fd0e592B058c026C5fDc322AEE834B87F5" as `0x${string}`,
            "0x8a5847fd0e592B058c026C5fDc322AEE834B87F5" as `0x${string}`,
          );

          if ("transaction" in purchaseTx && purchaseTx.transaction) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: purchaseTx.transaction,
            });
            expect(receipt.status).toEqual("success");
          }
        });

        it("purchases the token with 2 input referral addresses and input recipient", async () => {
          const wallet = walletClientCD;
          const cosigns = new CatalogCosigns(wallet, 84532);
          const recipient =
            "0x2040b72e46de3D7959039CcfeD505e44E2a2baC0" as `0x${string}`;

          expect(cosigns.readOnly).toBe(false);
          // fetch tokenId
          const tokenId = await cosigns.fetchTokenId(
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
            562n,
          );
          const purchaseTx = await cosigns.purchaseTokenForRecipient(
            parseEther("0.001"),
            tokenId,
            1n,
            recipient,
            "0x8a5847fd0e592B058c026C5fDc322AEE834B87F5" as `0x${string}`,
            "0x8a5847fd0e592B058c026C5fDc322AEE834B87F5" as `0x${string}`,
          );

          if ("transaction" in purchaseTx && purchaseTx.transaction) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: purchaseTx.transaction,
            });
            expect(receipt.status).toEqual("success");

            const tokenBalanceOfRecipient = await cosigns.fetchBalanceOf(
              recipient,
              tokenId,
            );

            expect(tokenBalanceOfRecipient).toEqual(2n);
          }
        });
      });

      describe("batch purchase token", () => {
        it("throws an error on read only instance", async () => {
          const provider = publicClientCosign;
          const cosigns = new CatalogCosigns(provider, 84532);
          expect(cosigns.readOnly).toBe(true);

          // fetch tokenId
          const tokenId = await cosigns.fetchTokenId(
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
            562n,
          );

          await expect(
            cosigns.purchaseToken(
              parseEther("0.001") * 2n,
              tokenId,
              2n,
              ADDRESS_ZERO,
              ADDRESS_ZERO,
            ),
          ).rejects.toThrowError(
            "ensureReadOnly: Cannot modify read-only instance",
          );
        });

        it("throws an error if the input referral address is not valid", async () => {
          const wallet = walletClientCD;
          const cosigns = new CatalogCosigns(wallet, 84532);

          expect(cosigns.readOnly).toBe(false);
          // fetch tokenId
          const tokenId = await cosigns.fetchTokenId(
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
            562n,
          );
          await expect(
            cosigns.purchaseToken(
              parseEther("0.001") * 2n,
              tokenId,
              2n,
              "pee pee poo poo" as `0x${string}`,
              ADDRESS_ZERO,
            ),
          ).rejects.toThrowError(
            "Invariant failed: pee pee poo poo is not a valid address",
          );
        });

        it("batch purchases a token with no referral address", async () => {
          const wallet = walletClientCD;
          const cosigns = new CatalogCosigns(wallet, 84532);
          expect(cosigns.readOnly).toBe(false);

          // fetch tokenId
          const tokenId = await cosigns.fetchTokenId(
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342" as `0x${string}`,
            562n,
          );
          const purchaseTx = await cosigns.purchaseToken(
            parseEther("0.001") * 2n,
            tokenId,
            2n,
            ADDRESS_ZERO,
            ADDRESS_ZERO,
          );

          if ("transaction" in purchaseTx && purchaseTx.transaction) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: purchaseTx.transaction,
            });
            expect(receipt.status).toEqual("success");
          }
        });

        it("batch purchases a token with an input referral address", async () => {
          const wallet = walletClientCD;
          const cosigns = new CatalogCosigns(wallet, 84532);
          expect(cosigns.readOnly).toBe(false);

          // fetch tokenId
          const tokenId = await cosigns.fetchTokenId(
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342" as `0x${string}`,
            562n,
          );
          const purchaseTx = await cosigns.purchaseToken(
            parseEther("0.001") * 2n,
            tokenId,
            2n,
            "0x8a5847fd0e592B058c026C5fDc322AEE834B87F5" as `0x${string}`,
            ADDRESS_ZERO,
          );

          if ("transaction" in purchaseTx && purchaseTx.transaction) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: purchaseTx.transaction,
            });
            expect(receipt.status).toEqual("success");
          }
        });

        it("batch purchases a token with an input referral address for a recipient", async () => {
          const wallet = walletClientCD;
          const cosigns = new CatalogCosigns(wallet, 84532);
          expect(cosigns.readOnly).toBe(false);

          const recipient =
            "0x2040b72e46de3D7959039CcfeD505e44E2a2baC0" as `0x${string}`;

          // fetch tokenId
          const tokenId = await cosigns.fetchTokenId(
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342" as `0x${string}`,
            562n,
          );
          const purchaseTx = await cosigns.purchaseTokenForRecipient(
            parseEther("0.001") * 2n,
            tokenId,
            2n,
            recipient,
            "0x8a5847fd0e592B058c026C5fDc322AEE834B87F5" as `0x${string}`,
            ADDRESS_ZERO,
          );

          if ("transaction" in purchaseTx && purchaseTx.transaction) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: purchaseTx.transaction,
            });
            expect(receipt.status).toEqual("success");

            const tokenBalanceOfRecipient = await cosigns.fetchBalanceOf(
              recipient,
              tokenId,
            );

            expect(tokenBalanceOfRecipient).toEqual(4n);
          }
        });
      });

      // batch purchase dual ref
      describe("batch purchase token dual referral", () => {
        it("throws an error on read only instance", async () => {
          const provider = publicClientCosign;
          const cosigns = new CatalogCosigns(provider, 84532);
          expect(cosigns.readOnly).toBe(true);

          // fetch tokenId
          const tokenId = await cosigns.fetchTokenId(
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342" as `0x${string}`,
            562n,
          );

          await expect(
            cosigns.purchaseToken(
              parseEther("0.001") * 2n,
              tokenId,
              2n,
              ADDRESS_ZERO,
              ADDRESS_ZERO,
            ),
          ).rejects.toThrowError(
            "ensureReadOnly: Cannot modify read-only instance",
          );
        });

        it("throws an error if the 1st input referral address is not valid", async () => {
          const wallet = walletClientCD;
          const cosigns = new CatalogCosigns(wallet, 84532);
          expect(cosigns.readOnly).toBe(false);

          // fetch tokenId
          const tokenId = await cosigns.fetchTokenId(
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342" as `0x${string}`,
            562n,
          );
          await expect(
            cosigns.purchaseToken(
              parseEther("0.001") * 2n,
              tokenId,
              2n,
              "pee pee poo poo" as `0x${string}`,
              ADDRESS_ZERO,
            ),
          ).rejects.toThrowError(
            "Invariant failed: pee pee poo poo is not a valid address",
          );
        });

        it("throws an error if the 2nd input referral address is not valid", async () => {
          const wallet = walletClientCD;
          const cosigns = new CatalogCosigns(wallet, 84532);
          expect(cosigns.readOnly).toBe(false);

          // fetch tokenId
          const tokenId = await cosigns.fetchTokenId(
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342" as `0x${string}`,
            562n,
          );
          await expect(
            cosigns.purchaseToken(
              parseEther("0.001") * 2n,
              tokenId,
              2n,
              ADDRESS_ZERO,
              "pee pee poo poo" as `0x${string}`,
            ),
          ).rejects.toThrowError(
            "Invariant failed: pee pee poo poo is not a valid address",
          );
        });

        it("throws an error if both referral addresses are invalid", async () => {
          const wallet = walletClientCD;
          const cosigns = new CatalogCosigns(wallet, 84532);
          expect(cosigns.readOnly).toBe(false);

          // fetch tokenId
          const tokenId = await cosigns.fetchTokenId(
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342" as `0x${string}`,
            562n,
          );
          await expect(
            cosigns.purchaseToken(
              parseEther("0.001") * 2n,
              tokenId,
              2n,
              "pee pee poo poo" as `0x${string}`,
              "pee pee poo poo" as `0x${string}`,
            ),
          ).rejects.toThrowError(
            "Invariant failed: pee pee poo poo is not a valid address",
          );
        });

        it("batch purchases a token with no referral addresses", async () => {
          const wallet = walletClientCD;
          const cosigns = new CatalogCosigns(wallet, 84532);
          expect(cosigns.readOnly).toBe(false);

          // fetch tokenId
          const tokenId = await cosigns.fetchTokenId(
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342" as `0x${string}`,
            562n,
          );
          const purchaseTx = await cosigns.purchaseToken(
            parseEther("0.001") * 2n,
            tokenId,
            2n,
            ADDRESS_ZERO,
            ADDRESS_ZERO,
          );

          if ("transaction" in purchaseTx && purchaseTx.transaction) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: purchaseTx.transaction,
            });
            expect(receipt.status).toEqual("success");
          }
        });

        it("batch purchases a token with an input referral address", async () => {
          const wallet = walletClientCD;
          const cosigns = new CatalogCosigns(wallet, 84532);
          expect(cosigns.readOnly).toBe(false);

          // fetch tokenId
          const tokenId = await cosigns.fetchTokenId(
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342" as `0x${string}`,
            562n,
          );
          const purchaseTx = await cosigns.purchaseToken(
            parseEther("0.001") * 2n,
            tokenId,
            2n,
            "0x8a5847fd0e592B058c026C5fDc322AEE834B87F5" as `0x${string}`,
            ADDRESS_ZERO,
          );

          if ("transaction" in purchaseTx && purchaseTx.transaction) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: purchaseTx.transaction,
            });
            expect(receipt.status).toEqual("success");
          }
        });

        it("batch purchases a token with 2 input referral addresses", async () => {
          const wallet = walletClientCD;
          const cosigns = new CatalogCosigns(wallet, 84532);
          expect(cosigns.readOnly).toBe(false);

          // fetch tokenId
          const tokenId = await cosigns.fetchTokenId(
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342" as `0x${string}`,
            562n,
          );
          const purchaseTx = await cosigns.purchaseToken(
            parseEther("0.001") * 2n,
            tokenId,
            2n,
            "0x8a5847fd0e592B058c026C5fDc322AEE834B87F5" as `0x${string}`,
            "0x8a5847fd0e592B058c026C5fDc322AEE834B87F5" as `0x${string}`,
          );

          if ("transaction" in purchaseTx && purchaseTx.transaction) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: purchaseTx.transaction,
            });
            expect(receipt.status).toEqual("success");
          }
        });

        it("batch purchases a token with 2 input referral addresses for a recipient", async () => {
          const wallet = walletClientCD;
          const cosigns = new CatalogCosigns(wallet, 84532);
          expect(cosigns.readOnly).toBe(false);

          const recipient =
            "0x2040b72e46de3D7959039CcfeD505e44E2a2baC0" as `0x${string}`;
          // fetch tokenId
          const tokenId = await cosigns.fetchTokenId(
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342" as `0x${string}`,
            562n,
          );
          const purchaseTx = await cosigns.purchaseTokenForRecipient(
            parseEther("0.001") * 2n,
            tokenId,
            2n,
            recipient,
            "0x8a5847fd0e592B058c026C5fDc322AEE834B87F5" as `0x${string}`,
            "0x8a5847fd0e592B058c026C5fDc322AEE834B87F5" as `0x${string}`,
          );

          if ("transaction" in purchaseTx && purchaseTx.transaction) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: purchaseTx.transaction,
            });
            expect(receipt.status).toEqual("success");

            const tokenBalanceOfRecipient = await cosigns.fetchBalanceOf(
              recipient,
              tokenId,
            );

            expect(tokenBalanceOfRecipient).toEqual(6n);
          }
        });
      });

      describe("set token referral reward percentage", () => {
        it("throws an error on read only instance", async () => {
          const provider = publicClientCosign;
          const cosigns = new CatalogCosigns(provider, 84532);
          expect(cosigns.readOnly).toBe(true);

          const tokenId = await cosigns.fetchTokenId(
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342" as `0x${string}`,
            562n,
          );

          await expect(
            cosigns.setTokenReferralRewardPercentage(tokenId, 1n),
          ).rejects.toThrowError(
            "ensureReadOnly: Cannot modify read-only instance",
          );
        });

        it("sets the token referral reward percentage", async () => {
          const wallet = walletClientCD;
          const cosigns = new CatalogCosigns(wallet, 84532);
          expect(cosigns.readOnly).toBe(false);

          const tokenId = await cosigns.fetchTokenId(
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342" as `0x${string}`,
            562n,
          );

          const setTokenReferralRewardPercentageTx =
            await cosigns.setTokenReferralRewardPercentage(tokenId, 1n);

          if (
            "transaction" in setTokenReferralRewardPercentageTx &&
            setTokenReferralRewardPercentageTx.transaction
          ) {
            const receipt = await publicClientCosign.waitForTransactionReceipt({
              hash: setTokenReferralRewardPercentageTx.transaction,
            });
            expect(receipt.status).toEqual("success");
          }
        });
      });

      describe("sets up a token", () => {
        it("throws an error on read only instance", async () => {
          const provider = publicClientCosign;
          const cosigns = new CatalogCosigns(provider, 84532);
          expect(cosigns.readOnly).toBe(true);

          const inputTokenData = {
            artist:
              "0x7f0ccf3135db944e68b5e2135f74674706a2b091" as `0x${string}`,
            artistPayoutAddress:
              "0x7f0ccf3135db944e68b5e2135f74674706a2b091" as `0x${string}`,
            contentHash:
              "0x2af27b0bc8d022b01cd6265c1de44feed8a3bf00c1cefe9d8a3ac264089533b9" as `0x${string}`,
            uri: "ar://NODKreNs3wtFkgTneoVzNMjkCg58bu3WPVOVESqTyAM",
            l1ContractAddress:
              "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342" as `0x${string}`,
            l1TokenId: 1006n,
          };

          await expect(
            cosigns.setupToken(inputTokenData, 5n),
          ).rejects.toThrowError(
            "ensureReadOnly: Cannot modify read-only instance",
          );
        });

        it("throws an error if the input token data is not valid", async () => {
          const wallet = walletClientCosignOwner;
          const cosigns = new CatalogCosigns(wallet, 84532);
          expect(cosigns.readOnly).toBe(false);

          const inputTokenData = {
            artist: "pee pee poo poo" as `0x${string}`,
            artistPayoutAddress: "pee pee poo poo" as `0x${string}`,
            contentHash: "pee pee poo poo" as `0x${string}`,
            uri: "pee pee poo poo",
            l1ContractAddress: "pee pee poo poo" as `0x${string}`,
            l1TokenId: 1006n,
          };

          await expect(
            cosigns.setupToken(inputTokenData, 5n),
          ).rejects.toThrowError(
            "Invariant failed: pee pee poo poo is not a valid address",
          );
        });

        it("throws an error if the input content hash is invalid", async () => {
          const wallet = walletClientCosignOwner;
          const cosigns = new CatalogCosigns(wallet, 84532);
          expect(cosigns.readOnly).toBe(false);

          const inputTokenData = {
            artist:
              "0x7f0ccf3135db944e68b5e2135f74674706a2b091" as `0x${string}`,
            artistPayoutAddress:
              "0x7f0ccf3135db944e68b5e2135f74674706a2b091" as `0x${string}`,
            contentHash: "pee pee poo poo" as `0x${string}`,
            uri: "ar://NODKreNs3wtFkgTneoVzNMjkCg58bu3WPVOVESqTyAM",
            l1ContractAddress:
              "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342" as `0x${string}`,
            l1TokenId: 1006n,
          };

          await expect(
            cosigns.setupToken(inputTokenData, 5n),
          ).rejects.toThrowError(
            "Invariant failed: pee pee poo poo is not a valid Bytes32 hex string",
          );
        });

        it("throws an error if the input uri is invalid", async () => {
          const wallet = walletClientCosignOwner;
          const cosigns = new CatalogCosigns(wallet, 84532);
          expect(cosigns.readOnly).toBe(false);

          const inputTokenData = {
            artist:
              "0x7f0ccf3135db944e68b5e2135f74674706a2b091" as `0x${string}`,
            artistPayoutAddress:
              "0x7f0ccf3135db944e68b5e2135f74674706a2b091" as `0x${string}`,
            contentHash:
              "0x2af27b0bc8d022b01cd6265c1de44feed8a3bf00c1cefe9d8a3ac264089533b9" as `0x${string}`,
            uri: "pee pee poo poo",
            l1ContractAddress:
              "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342" as `0x${string}`,
            l1TokenId: 1006n,
          };

          await expect(
            cosigns.setupToken(inputTokenData, 5n),
          ).rejects.toThrowError(
            "Invariant failed: pee pee poo poo must begin with `https://`, `ipfs://`, or `ar://",
          );
        });

        it("throws an error if the input l1 contract address is invalid", async () => {
          const wallet = walletClientCosignOwner;
          const cosigns = new CatalogCosigns(wallet, 84532);
          expect(cosigns.readOnly).toBe(false);

          const inputTokenData = {
            artist:
              "0x7f0ccf3135db944e68b5e2135f74674706a2b091" as `0x${string}`,
            artistPayoutAddress:
              "0x7f0ccf3135db944e68b5e2135f74674706a2b091" as `0x${string}`,
            contentHash:
              "0x2af27b0bc8d022b01cd6265c1de44feed8a3bf00c1cefe9d8a3ac264089533b9" as `0x${string}`,
            uri: "ar://NODKreNs3wtFkgTneoVzNMjkCg58bu3WPVOVESqTyAM",
            l1ContractAddress: "pee pee poo poo" as `0x${string}`,
            l1TokenId: 1006n,
          };

          await expect(
            cosigns.setupToken(inputTokenData, 5n),
          ).rejects.toThrowError(
            "Invariant failed: pee pee poo poo is not a valid address",
          );
        });

        it("sets up a token", async () => {
          const wallet = walletClientCosignOwner;
          client.type = "walletClient";
          await client.impersonateAccount({
            address: "0x5E164cC585f79EEf376bD76c867674f9E0f00722",
          });

          // const wallet = walletClientCosignOwner;
          const cosigns = new CatalogCosigns(wallet, 84532);
          expect(cosigns.readOnly).toBe(false);

          const inputTokenData = {
            artist:
              "0x7f0ccf3135db944e68b5e2135f74674706a2b091" as `0x${string}`,
            artistPayoutAddress:
              "0x7f0ccf3135db944e68b5e2135f74674706a2b091" as `0x${string}`,
            contentHash:
              "0x2af27b0bc8d022b01cd6265c1de44feed8a3bf00c1cefe9d8a3ac264089533b9" as `0x${string}`,
            uri: "ar://NODKreNs3wtFkgTneoVzNMjkCg58bu3WPVOVESqTyAM",
            l1ContractAddress:
              "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342" as `0x${string}`,
            l1TokenId: 99006n,
          };

          const setupTokenTx = await cosigns.setupToken(inputTokenData, 5n);

          if ("transaction" in setupTokenTx && setupTokenTx.transaction) {
            const receipt = await publicClientCosign.waitForTransactionReceipt({
              hash: setupTokenTx.transaction,
            });
            expect(receipt.status).toEqual("success");
          }
        });
      });

      describe("updates a token URI", () => {
        it("throws an error on read only instance", async () => {
          const provider = publicClientCosign;
          const cosigns = new CatalogCosigns(provider, 84532);
          expect(cosigns.readOnly).toBe(true);

          const tokenId = await cosigns.fetchTokenId(
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342" as `0x${string}`,
            1006n,
          );

          await expect(
            cosigns.updateTokenURI(tokenId, "pee pee poo poo"),
          ).rejects.toThrowError(
            "ensureReadOnly: Cannot modify read-only instance",
          );
        });

        it("throws an error if the input uri is invalid", async () => {
          const wallet = walletClientCosignOwner;
          const cosigns = new CatalogCosigns(wallet, 84532);
          expect(cosigns.readOnly).toBe(false);

          const tokenId = await cosigns.fetchTokenId(
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342" as `0x${string}`,
            1006n,
          );

          await expect(
            cosigns.updateTokenURI(tokenId, "pee pee poo poo"),
          ).rejects.toThrowError(
            "Invariant failed: pee pee poo poo must begin with `https://`, `ipfs://`, or `ar://`",
          );
        });

        it("updates a token URI", async () => {
          const wallet = walletClientCosignOwner;
          const cosigns = new CatalogCosigns(wallet, 84532);
          expect(cosigns.readOnly).toBe(false);

          const tokenId = await cosigns.fetchTokenId(
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342" as `0x${string}`,
            562n,
          );

          const updateTokenURITx = await cosigns.updateTokenURI(
            tokenId,
            "ar://NODKreNs3wtFkgTneoVzNMjkCg58bu3WPVOVESqTyAM",
          );

          if (
            "transaction" in updateTokenURITx &&
            updateTokenURITx.transaction
          ) {
            const receipt = await publicClientCosign.waitForTransactionReceipt({
              hash: updateTokenURITx.transaction,
            });
            expect(receipt.status).toEqual("success");
          }
        });
      });

      describe("updates a token artist payout address", () => {
        it("throws an error on read only instance", async () => {
          const provider = publicClientCosign;
          const cosigns = new CatalogCosigns(provider, 84532);
          expect(cosigns.readOnly).toBe(true);

          const tokenId = await cosigns.fetchTokenId(
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342" as `0x${string}`,
            562n,
          );

          await expect(
            cosigns.updateTokenArtistPayoutAddress(
              tokenId,
              "0x7f0ccf3135db944e68b5e2135f74674706a2b091" as `0x${string}`,
            ),
          ).rejects.toThrowError(
            "ensureReadOnly: Cannot modify read-only instance",
          );
        });

        it("throws an error if the input artist payout address is invalid", async () => {
          const wallet = walletClientCosignOwner;
          const cosigns = new CatalogCosigns(wallet, 84532);
          expect(cosigns.readOnly).toBe(false);

          const tokenId = await cosigns.fetchTokenId(
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342" as `0x${string}`,
            562n,
          );

          await expect(
            cosigns.updateTokenArtistPayoutAddress(
              tokenId,
              "pee pee poo poo" as `0x${string}`,
            ),
          ).rejects.toThrowError(
            "Invariant failed: pee pee poo poo is not a valid address",
          );
        });

        it("updates a token artist payout address", async () => {
          const wallet = walletClientCD;
          const cosigns = new CatalogCosigns(wallet, 84532);
          expect(cosigns.readOnly).toBe(false);

          const tokenId = await cosigns.fetchTokenId(
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342" as `0x${string}`,
            562n,
          );

          const updateTokenArtistPayoutAddressTx =
            await cosigns.updateTokenArtistPayoutAddress(
              tokenId,
              "0x7f0ccf3135db944e68b5e2135f74674706a2b091" as `0x${string}`,
            );

          if (
            "transaction" in updateTokenArtistPayoutAddressTx &&
            updateTokenArtistPayoutAddressTx.transaction
          ) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: updateTokenArtistPayoutAddressTx.transaction,
            });
            expect(receipt.status).toEqual("success");
          }
        });
      });

      describe("updates the contract URI", () => {
        it("throws an error on read only instance", async () => {
          const provider = publicClientCosign;
          const cosigns = new CatalogCosigns(provider, 84532);
          expect(cosigns.readOnly).toBe(true);

          await expect(
            cosigns.updateContractURI("pee pee poo poo"),
          ).rejects.toThrowError(
            "ensureReadOnly: Cannot modify read-only instance",
          );
        });

        it("throws an error if the input uri is invalid", async () => {
          const wallet = walletClientCosignOwner;
          const cosigns = new CatalogCosigns(wallet, 84532);
          expect(cosigns.readOnly).toBe(false);

          await expect(
            cosigns.updateContractURI("pee pee poo poo"),
          ).rejects.toThrowError(
            "Invariant failed: pee pee poo poo must begin with `https://`, `ipfs://`, or `ar://`",
          );
        });

        it("updates the contract URI", async () => {
          const wallet = walletClientCosignOwner;
          const cosigns = new CatalogCosigns(wallet, 84532);
          expect(cosigns.readOnly).toBe(false);

          const updateContractURITx = await cosigns.updateContractURI(
            "ar://NODKreNs3wtFkgTneoVzNMjkCg58bu3WPVOVESqTyAM",
          );

          if (
            "transaction" in updateContractURITx &&
            updateContractURITx.transaction
          ) {
            const receipt = await publicClientCosign.waitForTransactionReceipt({
              hash: updateContractURITx.transaction,
            });
            expect(receipt.status).toEqual("success");
          }
        });
      });

      describe("sets the contract fees", () => {
        it("throws an error on read only instance", async () => {
          const provider = publicClientCosign;
          const cosigns = new CatalogCosigns(provider, 84532);
          expect(cosigns.readOnly).toBe(true);

          await expect(cosigns.setFees(50n, 50n)).rejects.toThrowError(
            "ensureReadOnly: Cannot modify read-only instance",
          );
        });

        it("sets the contract fees", async () => {
          const wallet = walletClientCosignOwner;
          const cosigns = new CatalogCosigns(wallet, 84532);
          expect(cosigns.readOnly).toBe(false);

          const setContractFeesTx = await cosigns.setFees(80n, 20n);

          if (
            "transaction" in setContractFeesTx &&
            setContractFeesTx.transaction
          ) {
            const receipt = await publicClientCosign.waitForTransactionReceipt({
              hash: setContractFeesTx.transaction,
            });
            expect(receipt.status).toEqual("success");
          }
        });
      });

      describe(" sets the platform fee recipient", () => {
        it("throws an error on read only instance", async () => {
          const provider = publicClientCosign;
          const cosigns = new CatalogCosigns(provider, 84532);

          expect(cosigns.readOnly).toBe(true);

          await expect(
            cosigns.setPlatformFeeRecipient(
              "0x7f0ccf3135db944e68b5e2135f74674706a2b091" as `0x${string}`,
            ),
          ).rejects.toThrowError(
            "ensureReadOnly: Cannot modify read-only instance",
          );
        });

        it("throws an error if the input platform fee recipient is invalid", async () => {
          const wallet = walletClientCosignOwner;
          const cosigns = new CatalogCosigns(wallet, 84532);

          expect(cosigns.readOnly).toBe(false);

          await expect(
            cosigns.setPlatformFeeRecipient("pee pee poo poo" as `0x${string}`),
          ).rejects.toThrowError(
            "Invariant failed: pee pee poo poo is not a valid address",
          );
        });

        it("sets the platform fee recipient", async () => {
          const wallet = walletClientCosignOwner;
          const cosigns = new CatalogCosigns(wallet, 84532);

          expect(cosigns.readOnly).toBe(false);

          const setPlatformFeeRecipientTx =
            await cosigns.setPlatformFeeRecipient(
              "0x7f0ccf3135db944e68b5e2135f74674706a2b091" as `0x${string}`,
            );

          if (
            "transaction" in setPlatformFeeRecipientTx &&
            setPlatformFeeRecipientTx.transaction
          ) {
            const receipt = await publicClientCosign.waitForTransactionReceipt({
              hash: setPlatformFeeRecipientTx.transaction,
            });
            expect(receipt.status).toEqual("success");
          }
        });
      });

      describe("sets the admin permission level for a given address", () => {
        it("throws an error on read only instance", async () => {
          const provider = publicClientCosign;
          const cosigns = new CatalogCosigns(provider, 84532);

          expect(cosigns.readOnly).toBe(true);

          await expect(
            cosigns.setAdminPermission(
              "0x7f0ccf3135db944e68b5e2135f74674706a2b091" as `0x${string}`,
              1n,
            ),
          ).rejects.toThrowError(
            "ensureReadOnly: Cannot modify read-only instance",
          );
        });

        it("throws an error if the input address is invalid", async () => {
          const wallet = walletClientCosignOwner;
          const cosigns = new CatalogCosigns(wallet, 84532);

          expect(cosigns.readOnly).toBe(false);

          await expect(
            cosigns.setAdminPermission("pee pee poo poo" as `0x${string}`, 2n),
          ).rejects.toThrowError(
            "Invariant failed: pee pee poo poo is not a valid address",
          );
        });

        it("sets the admin permission level for a given address", async () => {
          const wallet = walletClientCosignOwner;
          const cosigns = new CatalogCosigns(wallet, 84532);

          expect(cosigns.readOnly).toBe(false);

          const setAdminPermissionLevelTx = await cosigns.setAdminPermission(
            "0x7f0ccf3135db944e68b5e2135f74674706a2b091" as `0x${string}`,
            2n,
          );

          if (
            "transaction" in setAdminPermissionLevelTx &&
            setAdminPermissionLevelTx.transaction
          ) {
            const receipt = await publicClientCosign.waitForTransactionReceipt({
              hash: setAdminPermissionLevelTx.transaction,
            });
            expect(receipt.status).toEqual("success");
          }
        });
      });

      describe("set the token price", () => {
        it("throws an error on read only instance", async () => {
          const provider = publicClientCosign;
          const cosigns = new CatalogCosigns(provider, 84532);

          expect(cosigns.readOnly).toBe(true);

          await expect(
            cosigns.setTokenPrice(parseEther("0.001")),
          ).rejects.toThrowError(
            "ensureReadOnly: Cannot modify read-only instance",
          );
        });

        it("sets the token price", async () => {
          const wallet = walletClientCosignOwner;
          const cosigns = new CatalogCosigns(wallet, 84532);

          expect(cosigns.readOnly).toBe(false);

          const setTokenPriceTx = await cosigns.setTokenPrice(
            parseEther("0.002"),
          );

          if ("transaction" in setTokenPriceTx && setTokenPriceTx.transaction) {
            const receipt = await publicClientCosign.waitForTransactionReceipt({
              hash: setTokenPriceTx.transaction,
            });
            expect(receipt.status).toEqual("success");
          }
        });
      });

      // test withdraw

      // test multicall
    });
  });
});
