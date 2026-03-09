import { CatalogRelease } from "../../src/catalogrelease";
import { CatalogReleaseFactory } from "../../src/catalogreleasefactory";
import {
  getCR1155EncodedFunctionCall,
  getCR1155SignTypedDataParametersAndEncodedData,
} from "../../src/crutils";
import { numberToUSDCAmount } from "../../src/utils";

import { addresses as CatalogAddresses, addresses } from "../../src/addresses";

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

import { USDCERC20Contract as USDCAbi } from "../../src/abi/usdcabi";
const client = testClient;

const ADDRESS_ZERO =
  "0x0000000000000000000000000000000000000000" as `0x${string}`;

const TEST_DEPLOYMENT =
  "0x20Ebc38FEf9585E4938B2eD8F7aa203dEF72D210" as `0x${string}`;

beforeEach(async () => {});

describe("Catalog Release", () => {
  describe("constructor", () => {
    it("throws an error if the contract address is not valid", () => {
      const wallet = client;
      expect(() => {
        new CatalogRelease(wallet, 84532, "0xpee pee poo poo");
      }).toThrow("Invariant failed: 0xpee pee poo poo is not a valid address");
    });

    it("sets the instance to readOnly=false if signer is specified", async () => {
      const wallet = client;
      client.type = "walletClient";
      await client.impersonateAccount({
        address: "0x8a5847fd0e592B058c026C5fDc322AEE834B87F5",
      });
      const release = new CatalogRelease(wallet, 84532, TEST_DEPLOYMENT);

      expect(release.readOnly).toBe(false);
    });

    it("sets the instance to readOnly if a provider is specified", () => {
      const provider = createPublicClient({
        chain: mainnet,
        transport: http(),
      });
      const release = new CatalogRelease(provider, 84532, TEST_DEPLOYMENT);

      expect(release.readOnly).toBe(true);
    });
  });

  // CONTRACT FUNCTIONS

  describe("contract functions", () => {
    const providerInstance = client;
    const mainAccountEOA =
      "0x8a5847fd0e592B058c026C5fDc322AEE834B87F5" as `0x${string}`;

    describe("read functions", () => {
      it("fetches the domain separator", async () => {
        const wallet = walletClientCD;
        const release = new CatalogRelease(wallet, 84532, TEST_DEPLOYMENT);

        const res = await release.getDomainSeparator();

        expect(res).toEqual(
          "0xb030dc7e19cdd8f1ddce88810ca17a634507701aef3875ecfb63bf76200b6b5f",
        );
      });

      it("fetches the mint controller contract", async () => {
        const wallet = walletClientCD;
        const release = new CatalogRelease(wallet, 84532, TEST_DEPLOYMENT);

        const res = await release.getMintControllerContract();

        expect(res).toEqual(addresses.base_sepolia.usdcFixedPriceController);
      });

      it("fetches the EIP712 domain", async () => {
        const wallet = walletClientCD;
        const release = new CatalogRelease(wallet, 84532, TEST_DEPLOYMENT);

        const res = await release.getEIP712Domain();

        expect(res).toEqual([
          "0x0f",
          "CRDelegator",
          "1",
          84532n,
          "0x20Ebc38FEf9585E4938B2eD8F7aa203dEF72D210",
          "0x0000000000000000000000000000000000000000000000000000000000000000",
          [],
        ]);
      });

      // more read tests when data is available
    });

    describe("write functions", () => {
      beforeEach(async () => {
        // do something
      });

      let DUMMY_RELEASE: `0x${string}`;
      // deploy dummy contract so we have a signing key to test with
      beforeAll(async () => {
        const wallet = walletClientDummyKey;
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

        const call = getCR1155EncodedFunctionCall("setReferralReward", [true]);

        const call2 = getCR1155EncodedFunctionCall("setupToken", [
          {
            artist: dummyKeyEOA,
            artistPayoutAddress: dummyKeyEOA,
            contentHash:
              "0xc44f8aaec2cc8fe91961d936418ce83408ff745534fdf2c97fbf16b7792b00ad",
            uri: "ar://Bk3qcsaxVvpq75JYyZ28nH0sQbfHyuRFRKzMpMcdDx4",
            tokenPrice: numberToUSDCAmount(2),
          },
        ]);

        const deployTx = await factory.deployCR1155WithCallsDeterministic(
          dummyKeyEOA,
          dummyKeyEOA,
          "ar://bV44OL8C09ZGZgPGwF9I1OIRcYko0fF0d2onpw2uF6Y",
          "poop",
          [call, call2],
        );

        if ("transaction" in deployTx && deployTx.transaction) {
          const receipt = await publicClientCD.waitForTransactionReceipt({
            hash: deployTx.transaction,
          });
          expect(receipt.status).toEqual("success");
          expect(deployTx.simulation.result).toBeDefined();
          DUMMY_RELEASE = deployTx.simulation.result;
        }
      });
      describe("mint token admin", () => {
        //01
        it("throws an error on read only instance", async () => {
          const provider = publicClientCosign;
          const release = new CatalogRelease(provider, 84532, TEST_DEPLOYMENT);
          expect(release.readOnly).toBe(true);

          await expect(
            release.mintTokenAdmin(mainAccountEOA, 1n, 1n),
          ).rejects.toThrowError(
            "ensureReadOnly: Cannot modify read-only instance",
          );
        });

        it("admin mints a token to the recipient address from a priveledged signer", async () => {
          const wallet = walletClientCD;
          const release = new CatalogRelease(wallet, 84532, TEST_DEPLOYMENT);

          expect(release.readOnly).toBe(false);

          const call = await release.mintTokenAdmin(mainAccountEOA, 1n, 1n);

          if ("transaction" in call && call.transaction) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: call.transaction,
            });
            expect(receipt.status).toEqual("success");
          }
        });

        it("admin mints a token via signature from a priveledged signer", async () => {
          const wallet = walletClientDummyKey;
          const wallet2 = walletClientCD;
          const dummyKeyEOA = wallet.account.address;

          // set bal to dummyKeyEOA
          await testClient.setBalance({
            address: dummyKeyEOA,
            value: parseEther("5"),
          });

          if (!DUMMY_RELEASE) {
            throw `beforeAll for this test did not populate DUMMY_RELEASE: ${DUMMY_RELEASE}`;
          }

          const release = new CatalogRelease(wallet2, 84532, DUMMY_RELEASE);

          expect(release.readOnly).toBe(false);

          const sigData = getCR1155SignTypedDataParametersAndEncodedData(
            DUMMY_RELEASE,
            dummyKeyEOA,
            84532,
            {
              type: "CR1155MintTokenAdminConfig",
              message: {
                tokenId: 1n,
                amount: 1n,
                recipient: dummyKeyEOA,
                data: "0x",
                nonce: 1n,
              },
            },
          );

          const signature = await wallet.account.signTypedData({
            ...sigData.signTypedDataParams,
          });

          const mintTx = await release.mintTokenAdminWithSignature(
            sigData.encodedData,
            signature,
            dummyKeyEOA,
          );

          if ("transaction" in mintTx && mintTx.transaction) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: mintTx.transaction,
            });
            expect(receipt.status).toEqual("success");

            const bal = await release.balanceOf(dummyKeyEOA, 1n);
            expect(bal).toEqual(1n);
          }
        });
      });

      describe("purchase token with value", () => {
        it("throws an error on read only instance", async () => {
          const provider = publicClientCosign;
          const release = new CatalogRelease(provider, 84532, DUMMY_RELEASE);
          expect(release.readOnly).toBe(true);

          await expect(
            release.purchaseTokenWithValue(
              mainAccountEOA,
              1n,
              1n,
              numberToUSDCAmount(1),
            ),
          ).rejects.toThrowError(
            "ensureReadOnly: Cannot modify read-only instance",
          );
        });

        it("purchases a token with value", async () => {
          const wallet = walletClientCD;
          const release = new CatalogRelease(wallet, 84532, DUMMY_RELEASE);

          expect(release.readOnly).toBe(false);

          // get token price
          const tokenPrice = await release.tokenPrice(1n);
          expect(tokenPrice).toBe(numberToUSDCAmount(2));

          // approve erc20 spend to price controller
          const approveTx = await wallet.writeContract({
            address: "0x036CbD53842c5426634e7929541eC2318f3dCF7e",
            abi: USDCAbi,
            functionName: "approve",
            args: [
              CatalogAddresses.base_sepolia.usdcFixedPriceController,
              numberToUSDCAmount(500000000),
            ],
          });

          if (approveTx) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: approveTx,
            });
            expect(receipt.status).toEqual("success");
          }

          const purchaseTx = await release.purchaseTokenWithValue(
            mainAccountEOA,
            1n,
            1n,
            numberToUSDCAmount(2),
          );

          if ("transaction" in purchaseTx && purchaseTx.transaction) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: purchaseTx.transaction,
            });

            expect(receipt.status).toEqual("success");

            // check bal
            const bal = await release.balanceOf(mainAccountEOA, 1n);
            expect(bal).toEqual(1n);
          }
        });
      });

      describe("purchase album with value", () => {
        // setup album on dummy contract
        let dummyAlbumID: bigint;
        beforeAll(async () => {
          const wallet = walletClientDummyKey;
          const dummyKeyEOA = wallet.account.address;

          const release = new CatalogRelease(wallet, 84532, DUMMY_RELEASE);

          const newTokenTx = await release.setupToken({
            artistAddress: dummyKeyEOA,
            artistPayoutAddress: dummyKeyEOA,
            contentHash:
              "0x22a54718e6413e52241a06893fa055b6b3741302f8365ce1787cc67d92137985",
            uri: "ar://DkgExltwmf7PJsJO1nnjdjADnnhcXo6PZsscyPNyrwY",
            tokenPrice: numberToUSDCAmount(2),
          });

          if ("transaction" in newTokenTx && newTokenTx.transaction) {
            const rec = await publicClientCD.waitForTransactionReceipt({
              hash: newTokenTx.transaction,
            });
            expect(rec.status).toEqual("success");
          }

          const newAlbumTx = await release.setAlbumMintConfiguration(
            numberToUSDCAmount(3),
            dummyKeyEOA,
            [1n, 2n],
          );

          if ("transaction" in newAlbumTx && newAlbumTx.transaction) {
            const rec = await publicClientCD.waitForTransactionReceipt({
              hash: newAlbumTx.transaction,
            });
            expect(rec.status).toEqual("success");
            expect(newAlbumTx.simulation.result).toBeDefined();
            dummyAlbumID = newAlbumTx.simulation.result;
          }
        });

        it("purchases an existing album with input value", async () => {
          const wallet = walletClientCD;
          const release = new CatalogRelease(wallet, 84532, DUMMY_RELEASE);

          expect(release.readOnly).toBe(false);

          if (!dummyAlbumID) {
            throw `beforeAll failed to populate dummy albumId: ${dummyAlbumID}`;
          }

          // get album price
          const albumPrice = await release.albumPrice(dummyAlbumID);
          expect(albumPrice).toBe(numberToUSDCAmount(3));

          // approve erc20 spend to price controller
          const approveTx = await wallet.writeContract({
            address: "0x036CbD53842c5426634e7929541eC2318f3dCF7e",
            abi: USDCAbi,
            functionName: "approve",
            args: [
              CatalogAddresses.base_sepolia.usdcFixedPriceController,
              numberToUSDCAmount(500000000),
            ],
          });

          if (approveTx) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: approveTx,
            });
            expect(receipt.status).toEqual("success");
          }

          // purchase album
          const albumTx = await release.purchaseAlbumWithValue(
            mainAccountEOA,
            dummyAlbumID,
            numberToUSDCAmount(3),
          );

          if ("transaction" in albumTx && albumTx.transaction) {
            const rec = await publicClientCD.waitForTransactionReceipt({
              hash: albumTx.transaction,
            });

            expect(rec.status).toEqual("success");

            const bal1 = await release.balanceOf(mainAccountEOA, 1n);
            const bal2 = await release.balanceOf(mainAccountEOA, 2n);

            expect(bal1).toEqual(2n);
            expect(bal2).toEqual(1n);
          }
        });
      });

      describe("set referral reward", () => {
        it("sets the referral reward without signature", async () => {
          const wallet = walletClientCD;
          const release = new CatalogRelease(wallet, 84532, TEST_DEPLOYMENT);

          expect(release.readOnly).toBe(false);
          const tx = await release.setReferralReward(true);

          if ("transaction" in tx && tx.transaction) {
            const rec = await publicClientCD.waitForTransactionReceipt({
              hash: tx.transaction,
            });

            expect(rec.status).toEqual("success");

            const refState = await release.referralReward();

            expect(refState).toBe(true);
          }
        });

        it("sets the referral reward with signature", async () => {
          const wallet = walletClientCD;
          const wallet2 = walletClientDummyKey;
          const dummyKeyEOA = wallet2.account.address;

          const release = new CatalogRelease(wallet, 84532, DUMMY_RELEASE);
          expect(release.readOnly).toBe(false);

          const sigData = getCR1155SignTypedDataParametersAndEncodedData(
            DUMMY_RELEASE,
            dummyKeyEOA,
            84532,
            {
              type: "CR1155ReferralRewardConfig",
              message: {
                enableReferralRewards: true,
                nonce: 4n,
              },
            },
          );

          const signature = await wallet2.account.signTypedData({
            ...sigData.signTypedDataParams,
          });

          const updateTx = await release.setReferralRewardWithSignature(
            sigData.encodedData,
            signature,
            dummyKeyEOA,
          );

          if ("transaction" in updateTx && updateTx.transaction) {
            const rec = await publicClientCD.waitForTransactionReceipt({
              hash: updateTx.transaction,
            });

            expect(rec.status).toEqual("success");
          }
        });
      });

      describe("set token mint configuration", () => {
        it("sets the token mint configuration for a token", async () => {
          const wallet = walletClientDummyKey;
          const dummyKeyEOA = wallet.account.address;

          const release = new CatalogRelease(wallet, 84532, DUMMY_RELEASE);

          expect(release.readOnly).toBe(false);

          const configTx = await release.setTokenMintConfiguration(1n, {
            pricePerToken: numberToUSDCAmount(5),
            fundsRecipient: dummyKeyEOA,
          });

          if ("transaction" in configTx && configTx.transaction) {
            const rec = await publicClientCD.waitForTransactionReceipt({
              hash: configTx.transaction,
            });

            expect(rec.status).toEqual("success");
          }
        });

        it("sets the token mint configuration via signature", async () => {
          const wallet = walletClientCD;
          const wallet2 = walletClientDummyKey;
          const dummyKeyEOA = wallet2.account.address;

          const release = new CatalogRelease(wallet, 84532, DUMMY_RELEASE);
          expect(release.readOnly).toBe(false);

          const sigData = getCR1155SignTypedDataParametersAndEncodedData(
            DUMMY_RELEASE,
            dummyKeyEOA,
            84532,
            {
              type: "CR1155UpdateMintConfig",
              message: {
                pricePerToken: numberToUSDCAmount(5),
                fundsRecipient: dummyKeyEOA,
                tokenId: 1n,
                nonce: 11n,
              },
            },
          );

          const signature = await wallet2.account.signTypedData({
            ...sigData.signTypedDataParams,
          });

          const setTx = await release.setTokenMintConfigurationWithSignature(
            sigData.encodedData,
            signature,
            dummyKeyEOA,
          );

          if ("transaction" in setTx && setTx.transaction) {
            const rec = await publicClientCD.waitForTransactionReceipt({
              hash: setTx.transaction,
            });

            expect(rec.status).toEqual("success");
          }
        });
      });

      describe("set album mint configuration", () => {
        beforeAll(async () => {
          const wallet = walletClientDummyKey;
          const dummyKeyEOA = wallet.account.address;

          const release = new CatalogRelease(wallet, 84532, DUMMY_RELEASE);

          const newTokenTx = await release.setupToken({
            artistAddress: dummyKeyEOA,
            artistPayoutAddress: dummyKeyEOA,
            contentHash:
              "0x22a54718e6413e52241a06893fa055b6b3741302f8365ce1787cc67d92137985",
            uri: "ar://DkgExltwmf7PJsJO1nnjdjADnnhcXo6PZsscyPNyrwY",
            tokenPrice: numberToUSDCAmount(2),
          });

          if ("transaction" in newTokenTx && newTokenTx.transaction) {
            const rec = await publicClientCD.waitForTransactionReceipt({
              hash: newTokenTx.transaction,
            });
            expect(rec.status).toEqual("success");
          }
        });
        it("sets the album mint configuration without signature", async () => {
          const wallet = walletClientDummyKey;
          const dummyKeyEOA = wallet.account.address;

          const release = new CatalogRelease(wallet, 84532, DUMMY_RELEASE);

          expect(release.readOnly).toBe(false);

          const configTx = await release.setAlbumMintConfiguration(
            numberToUSDCAmount(5),
            dummyKeyEOA,
            [1n, 2n],
          );

          if ("transaction" in configTx && configTx.transaction) {
            const rec = await publicClientCD.waitForTransactionReceipt({
              hash: configTx.transaction,
            });

            expect(rec.status).toEqual("success");
          }
        });

        it("sets the album mint configuration with signature", async () => {
          const wallet = walletClientCD;
          const wallet2 = walletClientDummyKey;
          const dummyKeyEOA = wallet2.account.address;

          const release = new CatalogRelease(wallet, 84532, DUMMY_RELEASE);
          expect(release.readOnly).toBe(false);

          const sigData = getCR1155SignTypedDataParametersAndEncodedData(
            DUMMY_RELEASE,
            dummyKeyEOA,
            84532,
            {
              type: "CR1155AlbumConfig",
              message: {
                albumPrice: numberToUSDCAmount(5),
                fundsRecipient: dummyKeyEOA,
                tokenIds: [1n, 2n],
                nonce: 5n,
              },
            },
          );

          const signature = await wallet2.account.signTypedData({
            ...sigData.signTypedDataParams,
          });

          const setTx = await release.setAlbumMintConfigurationWithSignature(
            sigData.encodedData,
            signature,
            dummyKeyEOA,
          );

          if ("transaction" in setTx && setTx.transaction) {
            const rec = await publicClientCD.waitForTransactionReceipt({
              hash: setTx.transaction,
            });

            expect(rec.status).toEqual("success");
          }
        });
      });

      describe("setup token", () => {
        it("sets up a new token without signature", async () => {
          const wallet = walletClientCD;
          const release = new CatalogRelease(wallet, 84532, TEST_DEPLOYMENT);

          expect(release.readOnly).toBe(false);

          const setupTx = await release.setupToken({
            artistAddress: mainAccountEOA,
            artistPayoutAddress: mainAccountEOA,
            contentHash:
              "0xb8547ac3bae3ed3068186febdfb4e4cd57a759e72f2dabe95c401fbfbbd98edd",
            uri: "ar://FihkPzTIiRwiJ2GLWUE35qz3krSO6VVd2KzzQJ2I52w",
            tokenPrice: numberToUSDCAmount(5),
          });

          if ("transaction" in setupTx && setupTx.transaction) {
            const rec = await publicClientCD.waitForTransactionReceipt({
              hash: setupTx.transaction,
            });

            expect(rec.status).toEqual("success");
          }
        });

        // no direct signature based call here, see lzPurchase
      });

      describe("update token URI", () => {
        it("updates token URI without signature", async () => {
          const wallet = walletClientDummyKey;
          const dummyKeyEOA = wallet.account.address;

          const release = new CatalogRelease(wallet, 84532, DUMMY_RELEASE);

          expect(release.readOnly).toBe(false);

          const configTx = await release.updateTokenURI(
            1n,
            "ar://FihkPzTIiRwiJ2GLWUE35qz3krSO6VVd2KzzQJ2I52w",
          );

          if ("transaction" in configTx && configTx.transaction) {
            const rec = await publicClientCD.waitForTransactionReceipt({
              hash: configTx.transaction,
            });

            expect(rec.status).toEqual("success");
          }
        });

        it("updates token URI with signature", async () => {
          const wallet = walletClientCD;
          const wallet2 = walletClientDummyKey;
          const dummyKeyEOA = wallet2.account.address;

          const release = new CatalogRelease(wallet, 84532, DUMMY_RELEASE);
          expect(release.readOnly).toBe(false);

          const sigData = getCR1155SignTypedDataParametersAndEncodedData(
            DUMMY_RELEASE,
            dummyKeyEOA,
            84532,
            {
              type: "CR1155UpdateTokenURIConfig",
              message: {
                tokenId: 1n,
                uri: "poop",
                nonce: 6n,
              },
            },
          );

          const signature = await wallet2.account.signTypedData({
            ...sigData.signTypedDataParams,
          });

          const updateTx = await release.updateTokenURIWithSignature(
            sigData.encodedData,
            signature,
            dummyKeyEOA,
          );
          if ("transaction" in updateTx && updateTx.transaction) {
            const rec = await publicClientCD.waitForTransactionReceipt({
              hash: updateTx.transaction,
            });

            expect(rec.status).toEqual("success");
          }
        });
      });

      describe("update token payout address", () => {
        it("updates token payout addresss without signature", async () => {
          const wallet = walletClientDummyKey;
          const dummyKeyEOA = wallet.account.address;

          const release = new CatalogRelease(wallet, 84532, DUMMY_RELEASE);

          expect(release.readOnly).toBe(false);

          const configTx = await release.updateTokenArtistPayoutAddress(
            1n,
            mainAccountEOA,
          );

          if ("transaction" in configTx && configTx.transaction) {
            const rec = await publicClientCD.waitForTransactionReceipt({
              hash: configTx.transaction,
            });

            expect(rec.status).toEqual("success");
          }
        });

        it("updates token payout address with signature", async () => {
          const wallet = walletClientCD;
          const wallet2 = walletClientDummyKey;
          const dummyKeyEOA = wallet2.account.address;

          const release = new CatalogRelease(wallet, 84532, DUMMY_RELEASE);
          expect(release.readOnly).toBe(false);

          const sigData = getCR1155SignTypedDataParametersAndEncodedData(
            DUMMY_RELEASE,
            dummyKeyEOA,
            84532,
            {
              type: "CR1155UpdatePayoutAddressConfig",
              message: {
                id: 1n,
                isAlbum: false,
                newPayoutAddress: mainAccountEOA,
                nonce: 7n,
              },
            },
          );

          const signature = await wallet2.account.signTypedData({
            ...sigData.signTypedDataParams,
          });

          const updateTx =
            await release.updateTokenArtistPayoutAddressWithSignature(
              sigData.encodedData,
              signature,
              dummyKeyEOA,
            );
          if ("transaction" in updateTx && updateTx.transaction) {
            const rec = await publicClientCD.waitForTransactionReceipt({
              hash: updateTx.transaction,
            });

            expect(rec.status).toEqual("success");
          }
        });
      });

      describe("update album payout address", () => {
        // setup album on dummy contract
        let dummyAlbumID: bigint;
        beforeAll(async () => {
          const wallet = walletClientDummyKey;
          const dummyKeyEOA = wallet.account.address;

          const release = new CatalogRelease(wallet, 84532, DUMMY_RELEASE);

          const newTokenTx = await release.setupToken({
            artistAddress: dummyKeyEOA,
            artistPayoutAddress: dummyKeyEOA,
            contentHash:
              "0x22a54718e6413e52241a06893fa055b6b3741302f8365ce1787cc67d92137985",
            uri: "ar://DkgExltwmf7PJsJO1nnjdjADnnhcXo6PZsscyPNyrwY",
            tokenPrice: numberToUSDCAmount(2),
          });

          if ("transaction" in newTokenTx && newTokenTx.transaction) {
            const rec = await publicClientCD.waitForTransactionReceipt({
              hash: newTokenTx.transaction,
            });
            expect(rec.status).toEqual("success");
          }

          const newAlbumTx = await release.setAlbumMintConfiguration(
            numberToUSDCAmount(3),
            dummyKeyEOA,
            [1n, 2n],
          );

          if ("transaction" in newAlbumTx && newAlbumTx.transaction) {
            const rec = await publicClientCD.waitForTransactionReceipt({
              hash: newAlbumTx.transaction,
            });
            expect(rec.status).toEqual("success");
            expect(newAlbumTx.simulation.result).toBeDefined();
            dummyAlbumID = newAlbumTx.simulation.result;
          }
        });

        it("updates album payout addresss without signature", async () => {
          const wallet = walletClientDummyKey;
          const dummyKeyEOA = wallet.account.address;

          const release = new CatalogRelease(wallet, 84532, DUMMY_RELEASE);

          expect(release.readOnly).toBe(false);

          const configTx = await release.updateAlbumArtistPayoutAddress(
            dummyAlbumID,
            mainAccountEOA,
          );

          if ("transaction" in configTx && configTx.transaction) {
            const rec = await publicClientCD.waitForTransactionReceipt({
              hash: configTx.transaction,
            });

            expect(rec.status).toEqual("success");
          }
        });

        it("updates album payout address with signature", async () => {
          const wallet = walletClientCD;
          const wallet2 = walletClientDummyKey;
          const dummyKeyEOA = wallet2.account.address;

          const release = new CatalogRelease(wallet, 84532, DUMMY_RELEASE);
          expect(release.readOnly).toBe(false);

          const sigData = getCR1155SignTypedDataParametersAndEncodedData(
            DUMMY_RELEASE,
            dummyKeyEOA,
            84532,
            {
              type: "CR1155UpdatePayoutAddressConfig",
              message: {
                id: dummyAlbumID,
                isAlbum: true,
                newPayoutAddress: mainAccountEOA,
                nonce: 8n,
              },
            },
          );

          const signature = await wallet2.account.signTypedData({
            ...sigData.signTypedDataParams,
          });

          const updateTx =
            await release.updateAlbumArtistPayoutAddressWithSignature(
              sigData.encodedData,
              signature,
              dummyKeyEOA,
            );
          if ("transaction" in updateTx && updateTx.transaction) {
            const rec = await publicClientCD.waitForTransactionReceipt({
              hash: updateTx.transaction,
            });

            expect(rec.status).toEqual("success");
          }
        });
      });

      describe("update contract URI", () => {
        it("updates the contract URI", async () => {
          const wallet = walletClientDummyKey;
          const dummyKeyEOA = wallet.account.address;

          const release = new CatalogRelease(wallet, 84532, DUMMY_RELEASE);

          expect(release.readOnly).toBe(false);

          const configTx = await release.updateContractURI(
            "ar://FihkPzTIiRwiJ2GLWUE35qz3krSO6VVd2KzzQJ2I52w",
          );

          if ("transaction" in configTx && configTx.transaction) {
            const rec = await publicClientCD.waitForTransactionReceipt({
              hash: configTx.transaction,
            });

            expect(rec.status).toEqual("success");
          }
        });
      });

      describe("lazy purchase token", () => {
        it("lazily sets up token and purchases token", async () => {
          const wallet = walletClientCD;
          const wallet2 = walletClientDummyKey;
          const dummyKeyEOA = wallet2.account.address;
          const release = new CatalogRelease(wallet, 84532, DUMMY_RELEASE);

          expect(release.readOnly).toBe(false);

          // approve erc20 spend to price controller
          const approveTx = await wallet.writeContract({
            address: "0x036CbD53842c5426634e7929541eC2318f3dCF7e",
            abi: USDCAbi,
            functionName: "approve",
            args: [
              CatalogAddresses.base_sepolia.usdcFixedPriceController,
              numberToUSDCAmount(500000000),
            ],
          });

          if (approveTx) {
            const receipt = await publicClientCD.waitForTransactionReceipt({
              hash: approveTx,
            });
            expect(receipt.status).toEqual("success");
          }

          // sign for setup token
          const sigData = getCR1155SignTypedDataParametersAndEncodedData(
            DUMMY_RELEASE,
            dummyKeyEOA,
            84532,
            {
              type: "CR1155TokenConfig",
              message: {
                artist: dummyKeyEOA,
                artistPayoutAddress: dummyKeyEOA,
                tokenPrice: numberToUSDCAmount(2),
                contentHash:
                  "0x22a54718e6413e52241a06893fa055b6b3741302f8365ce1787cc67d92137985",
                uri: "ar://DkgExltwmf7PJsJO1nnjdjADnnhcXo6PZsscyPNyrwY",
                nonce: 20n,
              },
            },
          );

          const signature = await wallet2.account.signTypedData({
            ...sigData.signTypedDataParams,
          });

          // purchase album
          const albumTx = await release.lazyPurchaseTokenWithValue(
            sigData.encodedData,
            signature,
            mainAccountEOA,
            1n,
            numberToUSDCAmount(3),
          );

          if ("transaction" in albumTx && albumTx.transaction) {
            const rec = await publicClientCD.waitForTransactionReceipt({
              hash: albumTx.transaction,
            });

            expect(rec.status).toEqual("success");
          } else {
            throw "transaction not found";
          }
        });
      });
    });
  });
});
