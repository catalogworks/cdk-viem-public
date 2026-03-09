import { CatalogReleaseFactory } from "../../src/catalogreleasefactory";
import {
  getCR1155EncodedFunctionCall,
  getCR1155SignTypedDataParametersAndEncodedData,
} from "../../src/crutils";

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

import {
  http,
  createPublicClient,
  parseEther,
  zeroAddress,
  zeroHash,
} from "viem";
import { mainnet } from "viem/chains";
import {
  publicClientCosign,
  testClientOPSepolia,
  walletClient,
  walletClientCD,
  walletClientCosignOwner,
  walletClientDummyKey,
} from "./helpers";

const client = testClient;

const ADDRESS_ZERO =
  "0x0000000000000000000000000000000000000000" as `0x${string}`;

beforeEach(async () => {});

describe("Catalog Release Factory", () => {
  describe("constructor", () => {
    it("throws an error if the contract address is not valid", () => {
      const wallet = client;
      expect(() => {
        new CatalogReleaseFactory(wallet, 84532, "0xpee pee poo poo");
      }).toThrow("Invariant failed: 0xpee pee poo poo is not a valid address");
    });

    it("sets the instance to readOnly=false if signer is specified", async () => {
      const wallet = client;
      client.type = "walletClient";
      await client.impersonateAccount({
        address: "0x8a5847fd0e592B058c026C5fDc322AEE834B87F5",
      });
      const factory = new CatalogReleaseFactory(wallet, 84532);

      expect(factory.readOnly).toBe(false);
    });

    it("sets the instance to readOnly if a provider is specified", () => {
      const provider = createPublicClient({
        chain: mainnet,
        transport: http(),
      });
      const factory = new CatalogReleaseFactory(
        provider,
        84532,
        CatalogAddresses.base_sepolia.catalogReleaseFactory,
      );

      expect(factory.readOnly).toBe(true);
    });

    it("initializes an instance with the checksum address for specific chainId", () => {
      const wallet = client;
      const opsepoliaAddress =
        CatalogAddresses.base_sepolia.catalogReleaseFactory;
      const factory = new CatalogReleaseFactory(wallet, 84532);

      expect(factory.contractAddress).toEqual(opsepoliaAddress);
    });

    it("initializes an instance with the checksum address for specific chainId when the client uses a custom type", () => {
      const wallet = client;
      wallet.type = "base";
      const opsepoliaAddress =
        CatalogAddresses.base_sepolia.catalogReleaseFactory;
      const factory = new CatalogReleaseFactory(wallet, 84532);

      expect(factory.contractAddress).toEqual(opsepoliaAddress);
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
      describe("create CR1155 from factory", () => {
        //01
        it("throws an error on read only instance", async () => {
          const provider = publicClientCosign;
          const factory = new CatalogReleaseFactory(provider, 84532);
          expect(factory.readOnly).toBe(true);

          await expect(
            factory.deployCR1155WithCallsDeterministic(
              mainAccountEOA,
              mainAccountEOA,
              "ar://poop",
              "test",
              ["0x0"],
            ),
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
          const factory = new CatalogReleaseFactory(wallet, 84532);

          expect(factory.readOnly).toBe(false);
          await expect(
            factory.deployCR1155WithCallsDeterministic(
              "0xpoop",
              mainAccountEOA,
              "ar://poop",
              "test",
              ["0x0"],
            ),
          ).rejects.toThrowError(
            "Invariant failed: 0xpoop is not a valid address",
          );
        });

        it("fails to deploy a new contract if client is set to public", async () => {
          const wallet = walletClientCD;
          wallet.type = "publicClient";
          const factory = new CatalogReleaseFactory(wallet, 84532);

          expect(factory.readOnly).toBe(true);

          wallet.type = "walletClient";
        });

        it("creates a new CR1155 contract", async () => {
          const wallet = walletClientCD;
          const factory = new CatalogReleaseFactory(
            wallet,
            84532,
            CatalogAddresses.base_sepolia.catalogReleaseFactory,
          );

          const call = getCR1155EncodedFunctionCall("setContractAuthScope", [
            mainAccountEOA,
            1n,
          ]);

          expect(factory.readOnly).toBe(false);

          const deployTx = await factory.deployCR1155WithCalls(
            mainAccountEOA,
            mainAccountEOA,
            "ar://8shziWN3PgQUaNEtZbnG_uJ2InwHtuQClHqwjEmMdKk",
            "test",
            [call],
          );

          if ("transaction" in deployTx && deployTx.transaction) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: deployTx.transaction,
            });
            expect(receipt.status).toEqual("success");
          }
        });

        it("creates a new CR1155 contract with deterministic address", async () => {
          const wallet = walletClientCD;
          const factory = new CatalogReleaseFactory(
            wallet,
            84532,
            CatalogAddresses.base_sepolia.catalogReleaseFactory,
          );

          expect(factory.readOnly).toBe(false);

          const call = getCR1155EncodedFunctionCall("setContractAuthScope", [
            mainAccountEOA,
            1n,
          ]);

          const deterministicAddress =
            await factory.getDeterministicTokenContractAddress(
              mainAccountEOA,
              mainAccountEOA,
              "ar://3Z47C0L7FxQ5N9tNAdNpcwmb67xZGKUSwz5U4HD6ci8",
              "test",
              mainAccountEOA,
            );

          const deployTx = await factory.deployCR1155WithCallsDeterministic(
            mainAccountEOA,
            mainAccountEOA,
            "ar://3Z47C0L7FxQ5N9tNAdNpcwmb67xZGKUSwz5U4HD6ci8",
            "test",
            [call],
          );

          if ("transaction" in deployTx && deployTx.transaction) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: deployTx.transaction,
            });
            expect(receipt.status).toEqual("success");
            expect(deployTx.simulation.result).toEqual(deterministicAddress);
          }
        });

        it("creates a new CR1155 contract with a deterministic address via signature", async () => {
          const wallet = walletClientDummyKey;
          const wallet2 = walletClientCD;
          const dummyKeyEOA = wallet.account.address;

          // set bal to dummyKeyEOA
          await testClient.setBalance({
            address: dummyKeyEOA,
            value: parseEther("5"),
          });

          const factory = new CatalogReleaseFactory(
            wallet,
            84532,
            CatalogAddresses.base_sepolia.catalogReleaseFactory,
          );

          expect(factory.readOnly).toBe(false);

          const call = getCR1155EncodedFunctionCall("setContractAuthScope", [
            dummyKeyEOA,
            2n,
          ]);

          const deterministicAddress =
            await factory.getDeterministicTokenContractAddress(
              dummyKeyEOA,
              dummyKeyEOA,
              "ar://bV44OL8C09ZGZgPGwF9I1OIRcYko0fF0d2onpw2uF6Y",
              "test",
              dummyKeyEOA,
            );

          // sign typed data
          const sigData = getCR1155SignTypedDataParametersAndEncodedData(
            deterministicAddress,
            dummyKeyEOA,
            84532,
            {
              type: "CR1155SetupConfig",
              message: {
                artist: dummyKeyEOA,
                operator: dummyKeyEOA,
                contractURI: "ar://bV44OL8C09ZGZgPGwF9I1OIRcYko0fF0d2onpw2uF6Y",
                name: "test",
                nonce: 3n,
              },
            },
          );

          const signature = await wallet.account.signTypedData({
            ...sigData.signTypedDataParams,
          });

          const deployTx =
            await factory.deployCR1155WithCallsDeterministicSignature(
              dummyKeyEOA,
              dummyKeyEOA,
              "ar://bV44OL8C09ZGZgPGwF9I1OIRcYko0fF0d2onpw2uF6Y",
              "test",
              sigData.encodedData,
              signature,
              [call],
            );

          if ("transaction" in deployTx && deployTx.transaction) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: deployTx.transaction,
            });
            expect(receipt.status).toEqual("success");
            expect(deployTx.simulation.result).toEqual(deterministicAddress);
          }
        });

        it("creates a new CR1155 contract with a deterministic address via artist signature and differing relayer", async () => {
          const wallet = walletClientDummyKey;
          const relayer = walletClientCD;
          const dummyKeyEOA = wallet.account.address;

          // set bal to dummyKeyEOA
          await testClient.setBalance({
            address: dummyKeyEOA,
            value: parseEther("5"),
          });

          const factory = new CatalogReleaseFactory(
            relayer,
            84532,
            CatalogAddresses.base_sepolia.catalogReleaseFactory,
          );

          expect(factory.readOnly).toBe(false);

          const call = getCR1155EncodedFunctionCall("setContractAuthScope", [
            dummyKeyEOA,
            2n,
          ]);

          const deterministicAddress =
            await factory.getDeterministicTokenContractAddress(
              dummyKeyEOA,
              dummyKeyEOA,
              "ar://bV44OL8C09ZGZgPGwF9I1OIRcYko0fF0d2onpw2uF6Y",
              "test2",
              relayer.account.address,
            );

          // sign typed data
          const sigData = getCR1155SignTypedDataParametersAndEncodedData(
            deterministicAddress,
            dummyKeyEOA,
            84532,
            {
              type: "CR1155SetupConfig",
              message: {
                artist: dummyKeyEOA,
                operator: dummyKeyEOA,
                contractURI: "ar://bV44OL8C09ZGZgPGwF9I1OIRcYko0fF0d2onpw2uF6Y",
                name: "test2",
                nonce: 3n,
              },
            },
          );

          const signature = await wallet.account.signTypedData({
            ...sigData.signTypedDataParams,
          });

          const deployTx =
            await factory.deployCR1155WithCallsDeterministicSignature(
              dummyKeyEOA,
              dummyKeyEOA,
              "ar://bV44OL8C09ZGZgPGwF9I1OIRcYko0fF0d2onpw2uF6Y",
              "test2",
              sigData.encodedData,
              signature,
              [call],
            );

          if ("transaction" in deployTx && deployTx.transaction) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: deployTx.transaction,
            });
            expect(receipt.status).toEqual("success");
            expect(deployTx.simulation.result).toEqual(deterministicAddress);
          }
        });
      });
    });
  });
});
