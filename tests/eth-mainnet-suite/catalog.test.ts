// catalog.test.ts
// Jest test suite for Catalog class

import { Catalog } from "../../src/catalog";
import type { ContentData, Proof, TokenData } from "../../src/types";
import { sha256FromHexString } from "../../src/utils";

import {
  generateMerkleProof,
  generateMerkleRootFromTree,
  generateMerkleTree,
} from "../../src/merkleutils";

import { addresses as CatalogAddresses } from "../../src/addresses";

import {
  http,
  createPublicClient,
  createTestClient,
  createWalletClient,
  parseEther,
} from "viem";
import { privateKeyToAccount } from "viem/accounts";
import { Chain, foundry, localhost, mainnet } from "viem/chains";

import { beforeEach, describe, expect, test } from "vitest";
import {
  anvilChain,
  localHttpUrl,
  pool,
  publicClient,
  publicClientCD,
  testClientCD,
  testClientOwner,
} from "./helpers";

import { testClient, walletClient, walletClientCD } from "./helpers";

testClient.setLoggingEnabled(true);

const client = testClient;

describe("Catalog", () => {
  describe("constructor", () => {
    // 03
    test("throws an error if the contract address is not a valid ethereum address", () => {
      const wallet = client;

      expect(() => {
        new Catalog(wallet, 5, "0xpee in me pants");
      }).toThrow("Invariant failed: 0xpee in me pants is not a valid address");
    });

    // 04
    test("sets the Catalog instance to readOnly=false if signer is specified", async () => {
      const wallet = client;
      client.type = "walletClient";
      await client.impersonateAccount({
        address: "0x8a5847fd0e592B058c026C5fDc322AEE834B87F5" as `0x${string}`,
      });
      const catalog = new Catalog(wallet, 1);

      expect(catalog.readOnly).toBe(false);
    });

    // 05
    test("sets the Catalog instance of readOnly=true is a PublicClient is specified", () => {
      const provider = createPublicClient({
        chain: mainnet,
        transport: http(),
      });
      const catalog = new Catalog(
        provider,
        1,
        CatalogAddresses.mainnet.catalog,
      );

      console.log(catalog.client);

      expect(catalog.readOnly).toBe(true);
    });

    // 06
    test("initializes a Catalog instance with the checksummed contract address for the specific chainId", () => {
      const wallet = client;
      const mainnetAddress = CatalogAddresses.mainnet.catalog;
      const catalog = new Catalog(wallet, 1);

      expect(catalog.contractAddress).toBe(mainnetAddress);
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

    // beforeEach(async () => {
    //   await blockchain.resetAsync();
    //   catalogConfig = await setupCatalog(mainWallet);
    // });

    // 01
    describe("write functions", () => {
      let defaultTokendata: TokenData;
      let defaultContentData: ContentData;
      let defaultProof: Proof;
      let otherProof: Proof;
      let ownerProof: Proof;
      let mainProof: Proof;
      let metadata: string;
      let content: string;
      let contentHash: string;
      let defaultRoot: string;

      beforeEach(() => {
        metadata = "https://catalog.com/metadata";
        content = "https://catalog.com/content";
        contentHash = sha256FromHexString(
          "0xE1447C16F5DA1173C488CD2D3450415E7677D1E65D28CFA957E96A660FFDEA97",
        );

        defaultTokendata = {
          metadataURI: metadata,
          creator: ownerAccountEOA,
          royaltyPayout: mainAccountEOA,
          royaltyBPS: 1000,
        };

        defaultContentData = {
          contentURI: content,
          contentHash: contentHash as `0x${string}`,
        };

        // generate proof/tree/root
        const tree = generateMerkleTree([
          mainAccountEOA,
          otherAccountEOA,
          ownerAccountEOA,
          "0x489E043540ff11eC22226CA0a6f6F8e3040c7b5A",
        ]);

        mainProof = generateMerkleProof(tree, mainAccountEOA);
        otherProof = generateMerkleProof(tree, otherAccountEOA);
        const ownerProof = generateMerkleProof(tree, ownerAccountEOA);
        defaultRoot = generateMerkleRootFromTree(tree);
        defaultProof = ownerProof;
      });

      // 02 Update Content URI
      describe("update content URI", () => {
        test("throws error on read only instance", async () => {
          const provider = createPublicClient({
            chain: anvilChain,
            transport: http(),
          });
          const catalog = new Catalog(
            provider,
            1,
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
          );
          expect(catalog.readOnly).toBe(true);

          await expect(
            catalog.updateContentURI(BigInt(1), defaultContentData),
          ).rejects.toThrowError(
            "ensureReadOnly: Cannot modify read-only instance",
          );
        });

        test("throws an error if the input URI is not valid", async () => {
          await testClient.impersonateAccount({
            address: ownerAccountEOA,
          });

          await testClient.setBalance({
            address: ownerAccountEOA,
            value: parseEther("1000000"),
          });

          const eoa = await walletClient.getAddresses();
          console.log("eoa", eoa);

          const data = await testClient.inspectTxpool();
          console.log(data);
          console.log(walletClient);

          const catalog = new Catalog(
            walletClient,
            1,
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
          );
          expect(catalog.readOnly).toBe(false);

          const catalog2 = new Catalog(
            walletClientCD,
            1,
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
          );

          const tempContentData = {
            contentURI: "pee.com",
            contentHash: contentHash as `0x${string}`,
          };
          await expect(
            catalog2.updateContentURI(BigInt(562), tempContentData),
          ).rejects.toThrowError(
            "Invariant failed: pee.com must begin with `https://`, `ipfs://`, or `ar://`",
          );
        });

        test("succesfully updates the contentURI for a token", async () => {
          await testClient.setBalance({
            address: walletClientCD.account.address,
            value: parseEther("1000000"),
          });
          const catalog = new Catalog(
            testClientOwner,
            1,
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
          );

          console.log("signa account", catalog.client.account);

          // update contentURI
          const updateTx = await catalog.updateContentURI(
            BigInt(562),
            defaultContentData,
          );

          if ("transaction" in updateTx && updateTx.transaction) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: updateTx.transaction,
            });
            console.log("receipt", receipt);
          }

          // check that the tx was successful
          const stopWatch = catalog.contract.watchEvent.ContentUpdated(
            {
              tokenId: BigInt(562),
              contentHash: defaultContentData.contentHash as `0x${string}`,
            },
            {
              onLogs: (logs) => {
                console.log("logs", logs);
                expect(logs.length).toBeGreaterThanOrEqual(1);
              },
            },
          );

          stopWatch();
        });
      });

      describe("updateMetadataURI", () => {
        test("throws an eror if called on readOnly instance", async () => {
          const catalog = new Catalog(
            publicClient,
            1,
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
          );

          expect(catalog.readOnly).toBe(true);

          await expect(
            catalog.updateMetadataURI(BigInt(562), metadata),
          ).rejects.toThrowError(
            "ensureReadOnly: Cannot modify read-only instance",
          );
        });

        test("throws an error if metadataURI is invalid", async () => {
          await testClient.setBalance({
            address: walletClientCD.account.address,
            value: parseEther("1000000"),
          });
          const catalog = new Catalog(
            walletClientCD,
            1,
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
          );
          await expect(
            catalog.updateMetadataURI(BigInt(562), "http://pee.com"),
          ).rejects.toThrowError(
            "Invariant failed: http://pee.com must begin with `https://`, `ipfs://`, or `ar://`",
          );
        });

        test("throws an error if the signer is not the owner or creator", async () => {
          const catalog = new Catalog(
            testClientCD,
            1,
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
          );

          await expect(
            catalog.updateMetadataURI(BigInt(660), metadata),
          ).rejects.toThrowError();
        });
        test("succesfully updates the metadataURI for a token", async () => {
          await testClient.setBalance({
            address: walletClientCD.account.address,
            value: parseEther("1000000"),
          });
          const catalog = new Catalog(
            walletClientCD,
            1,
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
          );

          // update contentURI
          const updateTx = await catalog.updateMetadataURI(
            BigInt(562),
            defaultTokendata.metadataURI,
          );

          if ("transaction" in updateTx && updateTx.transaction) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: updateTx.transaction,
            });
            console.log("receipt", receipt);
          }

          // check that the tx was successful
          const stopWatch = catalog.contract.watchEvent.MetadataUpdated(
            {
              tokenId: BigInt(562),
            },
            {
              onLogs: (logs) => {
                console.log("logs", logs);
                expect(logs.length).toBeGreaterThanOrEqual(1);
              },
            },
          );

          stopWatch();
        });
      });

      describe("update royalty info", () => {
        test("throws an error if called on read only instance", async () => {
          const catalog = new Catalog(
            publicClient,
            1,
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
          );
          expect(catalog.readOnly).toBe(true);

          await expect(
            catalog.updateRoyaltyInfo(
              BigInt(0),
              "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
            ),
          ).rejects.toThrowError();
        });

        test("throws an error if the input address is not valid", async () => {
          const catalog = new Catalog(
            testClientCD,
            1,
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
          );

          const invalidAddress = "pooppee";

          expect(catalog.readOnly).toBe(false);

          await expect(
            catalog.updateRoyaltyInfo(BigInt(1), invalidAddress),
          ).rejects.toThrowError(
            "Invariant failed: pooppee is not a valid address",
          );
        });

        test("successfully updates the royalty information", async () => {
          const catalog = new Catalog(
            testClientOwner,
            1,
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
          );

          expect(catalog.readOnly).toBe(false);

          const updateTx = await catalog.updateRoyaltyInfo(
            BigInt(562),
            otherAccountEOA,
          );
          if ("transaction" in updateTx && updateTx.transaction) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: updateTx.transaction,
            });
            console.log("receipt", receipt);
          }

          await expect(
            catalog.fetchRoyaltyPayoutAddress(BigInt(562)),
          ).resolves.toEqual(otherAccountEOA);
        });
      });

      describe("update merkle root", () => {
        test("throws an error if called on a read only insance", async () => {
          const catalog = new Catalog(
            publicClient,
            1,
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
          );
          expect(catalog.readOnly).toBe(true);

          await expect(catalog.updateRoot(defaultRoot)).rejects.toThrowError(
            "ensureReadOnly: Cannot modify read-only instance",
          );
        });

        test("throws an error if the input root is not valid", async () => {
          const catalog = new Catalog(
            testClientOwner,
            1,
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
          );
          const invalidRoot = "poopee";
          expect(catalog.readOnly).toBe(false);

          await expect(catalog.updateRoot(invalidRoot)).rejects.toThrowError(
            "Invariant failed: poopee is not a valid Bytes32 hex string",
          );
        });

        test("succesfully updates the merkle root", async () => {
          const catalog = new Catalog(
            testClientOwner,
            1,
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
          );
          expect(catalog.readOnly).toBe(false);
          const updateTx = await catalog.updateRoot(defaultRoot);

          if ("transaction" in updateTx && updateTx.transaction) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: updateTx.transaction,
            });
            console.log("receipt", receipt);
          }

          await expect(catalog.fetchMerkleRoot()).resolves.toEqual(defaultRoot);
        });
      });

      describe("updateCreator", () => {
        test("throws an error if called on read only instance", async () => {
          const catalog = new Catalog(
            publicClient,
            1,
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
          );
          expect(catalog.readOnly).toBe(true);

          await expect(
            catalog.updateCreator(BigInt(1), otherAccountEOA),
          ).rejects.toThrowError(
            "ensureReadOnly: Cannot modify read-only instance",
          );
        });

        test("throws an error if the address is invalid", async () => {
          const catalog = new Catalog(
            testClientOwner,
            1,
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
          );
          expect(catalog.readOnly).toBe(false);

          await expect(
            catalog.updateCreator(BigInt(1), "pooppee"),
          ).rejects.toThrowError(
            "Invariant failed: pooppee is not a valid address",
          );
        });

        test("succesfully updates the creator from admin account", async () => {
          const catalog = new Catalog(
            testClientOwner,
            1,
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
          );

          expect(catalog.readOnly).toBe(false);

          const updateTx = await catalog.updateCreator(
            BigInt(1),
            otherAccountEOA,
          );

          if ("transaction" in updateTx && updateTx.transaction) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: updateTx.transaction,
            });
            console.log("receipt", receipt);
          }
          await expect(catalog.fetchCreator(BigInt(1))).resolves.toEqual(
            otherAccountEOA,
          );
        });
      });

      describe("mint", () => {
        test("throws an error if called on read only instance", async () => {
          const catalog = new Catalog(
            publicClient,
            1,
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
          );
          expect(catalog.readOnly).toBe(true);

          await expect(
            catalog.mint(defaultTokendata, defaultContentData, defaultProof),
          ).rejects.toThrowError(
            "ensureReadOnly: Cannot modify read-only instance",
          );
        });

        test("throws an erorr if the metadataURIs are invalid", async () => {
          const catalog = new Catalog(
            testClientCD,
            1,
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
          );

          const invalidTokenData: TokenData = {
            metadataURI: "http://pee.com",
            creator: mainAccountEOA,
            royaltyPayout: mainAccountEOA,
            royaltyBPS: 1000,
          };
          expect(catalog.readOnly).toBe(false);

          await expect(
            catalog.mint(invalidTokenData, defaultContentData, defaultProof),
          ).rejects.toThrowError(
            "Invariant failed: http://pee.com must begin with `https://`, `ipfs://`, or `ar://`",
          );
        });

        test("throws an error if the contentURIs are invalid", async () => {
          const catalog = new Catalog(
            testClientCD,
            1,
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
          );

          const invalidTokenData: TokenData = {
            metadataURI: "https://pee.com",
            creator: mainAccountEOA,
            royaltyPayout: mainAccountEOA,
            royaltyBPS: 1000,
          };

          const invalidContentData: ContentData = {
            contentURI: "http://pee.com",
            contentHash: "0x0",
          };
          expect(catalog.readOnly).toBe(false);

          await expect(
            catalog.mint(invalidTokenData, invalidContentData, defaultProof),
          ).rejects.toThrowError(
            "Invariant failed: http://pee.com must begin with `https://`, `ipfs://`, or `ar://`",
          );
        });

        test("throws an error if the proof is invalid", async () => {
          const catalog = new Catalog(
            testClientCD,
            1,
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
          );

          const invalidProof: Proof = {
            proof: ["0x0"],
          };
          expect(catalog.readOnly).toBe(false);

          await expect(
            catalog.mint(defaultTokendata, defaultContentData, invalidProof),
          ).rejects.toThrowError(
            "Invariant failed: 0x0 is not a valid Bytes32 hex string",
          );
        });

        test("sucessfully mints a token", async () => {
          const catalog = new Catalog(
            testClientCD,
            1,
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
          );

          const ownerCatalog = new Catalog(
            testClientOwner,
            1,
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
          );

          expect(catalog.readOnly).toBe(false);
          expect(ownerCatalog.readOnly).toBe(false);

          // Update root with owner first
          const updateRootTx = await ownerCatalog.updateRoot(defaultRoot);

          if ("transaction" in updateRootTx && updateRootTx.transaction) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: updateRootTx.transaction,
            });
            console.log("receipt", receipt);
          }

          expect(await catalog.fetchMerkleRoot()).toEqual(defaultRoot);

          const mintTx = await catalog.mint(
            defaultTokendata,
            defaultContentData,
            mainProof,
          );

          if ("transaction" in mintTx && mintTx.transaction) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: mintTx.transaction,
            });
            console.log("receipt", receipt);
          }
        });
      });

      describe("burn", () => {
        test("throws an error on readOnly instance", async () => {
          const catalog = new Catalog(
            publicClient,
            1,
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
          );
          expect(catalog.readOnly).toBe(true);

          await expect(catalog.burn(BigInt(1))).rejects.toThrowError(
            "ensureReadOnly: Cannot modify read-only instance",
          );
        });

        test("burns a token", async () => {
          const catalog = new Catalog(
            testClientCD,
            1,
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
          );

          expect(catalog.readOnly).toBe(false);

          const burnTx = await catalog.burn(BigInt(562));

          if ("transaction" in burnTx && burnTx.transaction) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: burnTx.transaction,
            });
            console.log("receipt", receipt);
          }
        });
      });

      describe("approve", () => {
        test("throws an error if called on readOnly instance", async () => {
          const catalog = new Catalog(
            publicClient,
            1,
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
          );
          expect(catalog.readOnly).toBe(true);

          await expect(
            catalog.approve(otherAccountEOA, BigInt(562)),
          ).rejects.toThrowError(
            "ensureReadOnly: Cannot modify read-only instance",
          );
        });

        test("grants approval for another address", async () => {
          const catalog = new Catalog(
            testClientCD,
            1,
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
          );
          expect(catalog.readOnly).toBe(false);

          const updateTx = await catalog.approve(otherAccountEOA, BigInt(751));

          if ("transaction" in updateTx && updateTx.transaction) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: updateTx.transaction,
            });
            console.log("receipt", receipt);
          }
        });
      });

      describe("set Approval for all", () => {
        test("throws an error if called on a readOnly instance", async () => {
          const catalog = new Catalog(
            publicClient,
            1,
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
          );
          expect(catalog.readOnly).toBe(true);

          await expect(
            catalog.setApprovalForAll(otherAccountEOA, true),
          ).rejects.toThrowError(
            "ensureReadOnly: Cannot modify read-only instance",
          );
        });

        test("sets approval for another address for all tokens owned by signer", async () => {
          const catalog = new Catalog(
            testClientCD,
            1,
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
          );

          expect(catalog.readOnly).toBe(false);

          const updateTx = await catalog.setApprovalForAll(
            otherAccountEOA,
            true,
          );

          if ("transaction" in updateTx && updateTx.transaction) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: updateTx.transaction,
            });
            console.log("receipt", receipt);
          }

          expect(
            await catalog.fetchIsApprovedForAll(
              mainAccountEOA,
              otherAccountEOA,
            ),
          ).toBe(true);
        });
      });

      describe("transferFrom", () => {
        test("throws an error if called on a readOnly instance", async () => {
          const catalog = new Catalog(
            publicClient,
            1,
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
          );
          expect(catalog.readOnly).toBe(true);

          await expect(
            catalog.transferFrom(mainAccountEOA, otherAccountEOA, BigInt(562)),
          ).rejects.toThrowError(
            "ensureReadOnly: Cannot modify read-only instance",
          );
        });

        test("transfers the token to another address", async () => {
          const catalog = new Catalog(
            testClientCD,
            1,
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
          );

          expect(catalog.readOnly).toBe(false);

          const updateTx = await catalog.transferFrom(
            mainAccountEOA,
            otherAccountEOA,
            BigInt(751),
          );

          if ("transaction" in updateTx && updateTx.transaction) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: updateTx.transaction,
            });
            console.log("receipt", receipt);
          }

          expect(await catalog.fetchOwnerOf(BigInt(751))).toBe(otherAccountEOA);
        });
      });

      describe("safe transfer from", () => {
        test("throws an erorr if called on readOnly instance", async () => {
          const catalog = new Catalog(
            publicClient,
            1,
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
          );
          expect(catalog.readOnly).toBe(true);

          await expect(
            catalog.safeTransferFrom(
              mainAccountEOA,
              otherAccountEOA,
              BigInt(1),
            ),
          ).rejects.toThrowError(
            "ensureReadOnly: Cannot modify read-only instance",
          );
        });

        test("transfers the token to another address", async () => {
          const catalog = new Catalog(
            testClientCD,
            1,
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
          );

          expect(catalog.readOnly).toBe(false);

          const updateTx = await catalog.safeTransferFrom(
            mainAccountEOA,
            otherAccountEOA,
            BigInt(481),
          );

          if ("transaction" in updateTx && updateTx.transaction) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: updateTx.transaction,
            });
            console.log("receipt", receipt);
          }

          expect(await catalog.fetchOwnerOf(BigInt(751))).toBe(otherAccountEOA);
        });
      });

      describe("initializer", () => {
        test("throws an error if called on readOnly instance", async () => {
          const provider = createPublicClient({
            chain: anvilChain,
            transport: http(),
          });
          const catalog = new Catalog(
            provider,
            1,
            "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
          );
          expect(catalog.readOnly).toBe(true);

          await expect(
            catalog.initialize("catalog", "CTST"),
          ).rejects.toThrowError(
            "ensureReadOnly: Cannot modify read-only instance",
          );
        });
      });
    });
  });
});
