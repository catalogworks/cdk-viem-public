// catalog.ts
// Class for Catalog Shared Creator Contract
// Currenly based on  Catalog Shared Creator Contract

import {
  type ContentData,
  type Proof,
  RoyaltyInfo,
  type TokenData,
} from "./types.js";

import { type AllCatalogContractNames, addresses } from "./addresses.js";
import {
  validateAndParseAddress,
  validateBytes32,
  validateBytes32Array,
  validateURI,
} from "./utils.js";

import type { BaseError, PublicClient, TestClient, WalletClient } from "viem";

import { catalogContract } from "./abi/catalogcontractabi.js";
import { BaseContract } from "./basecontract.js";
import type { ContractWriteReturnType } from "./types/contracttypes.js";

export type CLGAbi = typeof catalogContract;

export class Catalog extends BaseContract<AllCatalogContractNames, CLGAbi> {
  // Constructor
  // @param {Signer | Provider} signerOrProvider Signer or Provider to use for contract calls
  // @param {number} chainId Chain ID of the network to use
  // @param {string} contractAddress deployed Address of the CNFT Proxy to use
  // @returns {Promise<Catalog>} A new Catalog instance
  constructor(
    signerOrProvider: WalletClient | PublicClient | TestClient,
    chainId: 1 | 5 | 1337,
    contractAddress?: `0x${string}`,
  ) {
    super(
      signerOrProvider,
      chainId,
      catalogContract,
      "catalog",
      addresses,
      contractAddress,
    );
  }

  // View Methods [Getters]

  // Metadata URI
  // @param {bigint} tokenId uint256 ID of token to fetch metadata URI of
  // @returns {Promise<string>} The metadata URI of the token
  // @note This is the same as fetchTokenURI
  public async fetchMetadataURI(tokenId: bigint): Promise<string> {
    return this.contract.read.tokenURI([tokenId]);
  }

  // Creator
  // @param {bigint} tokenId uint256 ID of token to fetch creator of
  // @returns {Promise<string>} The creator of the token
  public async fetchCreator(tokenId: bigint): Promise<string> {
    return this.contract.read.creator([tokenId]);
  }

  // Royalty Payout Address
  // @param {bigint} tokenId uint256 ID of token to fetch royalty payout address of
  // @returns {Promise<string>} The address to receive the royalty
  public async fetchRoyaltyPayoutAddress(tokenId: bigint): Promise<string> {
    return this.contract.read.royaltyPayoutAddress([tokenId]);
  }

  // Token URI
  // @param {bigint} tokenId uint256 ID of token to fetch tokenURI (metadata) of
  // @returns {Promise<string>} The token URI of the token
  public async fetchTokenURI(tokenId: bigint): Promise<string> {
    return this.contract.read.tokenURI([tokenId]);
  }

  // Royalty Info
  // @param {bigint} tokenId uint256 ID of token to fetch royalty info of
  // @param {bigint} salePrice bigint The input sale price of the token (See EIP-2981 for more info)
  // @returns {Promise<RoyaltyInfo>} The royalty info of the token
  public async fetchRoyaltyInfo(
    tokenId: bigint,
    salePrice: bigint,
  ): Promise<readonly [`0x${string}`, bigint]> {
    return this.contract.read.royaltyInfo([tokenId, salePrice]);
  }

  // Merkle Root
  // @returns {Promise<string>} The merkle root of the catalog contract
  // @note view only for Merkle Root
  public async fetchMerkleRoot(): Promise<string> {
    return this.contract.read.merkleRoot();
  }

  // Write Methods [Transactions]

  // Update Creator Address
  // @param {bigint} tokenId uint256 ID of token to update
  // @param {string} creatorAddress string The new creator address
  // @returns {Promise<ContractTransaction>} The transaction object
  public async updateCreator(
    tokenId: bigint,
    creatorAddress: string,
  ): Promise<ContractWriteReturnType<CLGAbi, "updateCreator">> {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(creatorAddress);
    } catch (err) {
      return Promise.reject(err);
    }
    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.updateCreator(
        [tokenId, creatorAddress as `0x${string}`],
        {
          account: (this.client as WalletClient).account,
        },
      );

      const simulated = await this.contract.simulate.updateCreator(
        [tokenId, creatorAddress as `0x${string}`],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.updateCreator(
          [tokenId, creatorAddress as `0x${string}`],
          {
            gas: estimatedGas,
            account: account,
            chain: this.chain,    
          },
        ),
      };
    } catch (err) {
      return Promise.reject(err as BaseError);
    }
  }

  // Update Content URI
  // @param {bigint} tokenId uint256 ID of token to update
  // @param {string} contentURI string The new content URI
  // @returns {Promise<ContractTransaction>} The transaction object
  public async updateContentURI(
    tokenId: bigint,
    contentData: ContentData,
  ): Promise<ContractWriteReturnType<CLGAbi, "updateContentURI">> {
    try {
      this.ensureNotReadOnly();
      validateURI(contentData.contentURI);
    } catch (err) {
      return Promise.reject(err);
    }

    const content = {
      contentURI: contentData.contentURI as `0x${string}`,
      contentHash: contentData.contentHash as `0x${string}`,
    };
    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.updateContentURI(
        [tokenId, content],
        {
          account: (this.client as WalletClient).account,
        },
      );

      const simulated = await this.contract.simulate.updateContentURI(
        [tokenId, content],
        {
          gas: estimatedGas,
        },
      );
      return {
        simulation: simulated,
        transaction: await this.contract.write.updateContentURI(
          [tokenId, content],
          {
            gas: estimatedGas,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (err) {
      return Promise.reject(err as BaseError);
    }
  }

  // Update Metadata URI
  // @param {bigint} tokenId uint256 ID of token to update
  // @param {string} metadataURI string The new metadata URI
  // @returns {Promise<ContractTransaction>} The transaction object
  public async updateMetadataURI(
    tokenId: bigint,
    metadataURI: string,
  ): Promise<ContractWriteReturnType<CLGAbi, "updateMetadataURI">> {
    try {
      this.ensureNotReadOnly();
      validateURI(metadataURI);
    } catch (err) {
      return Promise.reject(err);
    }

    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.updateMetadataURI(
        [tokenId, metadataURI as `0x${string}`],
        {
          account: (this.client as WalletClient).account,
        },
      );
      const simulated = await this.contract.simulate.updateMetadataURI(
        [tokenId, metadataURI as `0x${string}`],
        {
          gas: estimatedGas,
        },
      );
      return {
        simulation: simulated,
        transaction: await this.contract.write.updateMetadataURI(
          [tokenId, metadataURI as `0x${string}`],
          {
            gas: estimatedGas,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (err) {
      return Promise.reject(err as BaseError);
    }
  }

  // Update Royalty Info
  // @param {bigint} tokenId uint256 ID of token to update
  // @param {string} royaltyPayoutAddress address The address to receive the royalty
  // @returns {Promise<ContractTransaction>} The transaction object
  public async updateRoyaltyInfo(
    tokenId: bigint,
    royaltyPayoutAddress: string,
  ): Promise<ContractWriteReturnType<CLGAbi, "updateRoyaltyInfo">> {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(royaltyPayoutAddress);
    } catch (err) {
      return Promise.reject(err);
    }
    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.updateRoyaltyInfo(
        [tokenId, royaltyPayoutAddress as `0x${string}`],
        {
          account: (this.client as WalletClient).account,
        },
      );
      const simulated = await this.contract.simulate.updateRoyaltyInfo(
        [tokenId, royaltyPayoutAddress as `0x${string}`],
        {
          gas: estimatedGas,
        },
      );

      return {
        simulation: simulated,
        transaction: await this.contract.write.updateRoyaltyInfo(
          [tokenId, royaltyPayoutAddress as `0x${string}`],
          {
            gas: estimatedGas,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (err) {
      return Promise.reject(err as BaseError);
    }
  }

  // Update Root
  // @param {BytesLike} merkleRoot bytes32 The new root of the merkle tree
  // @returns {Promise<ContractTransaction>} The transaction object
  public async updateRoot(
    merkleRoot: string,
  ): Promise<ContractWriteReturnType<CLGAbi, "updateRoot">> {
    try {
      this.ensureNotReadOnly();
      validateBytes32(merkleRoot);
    } catch (err) {
      return Promise.reject(err);
    }

    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.updateRoot(
        [merkleRoot as `0x${string}`],
        {
          account: (this.client as WalletClient).account,
        },
      );
      const simulated = await this.contract.simulate.updateRoot(
        [merkleRoot as `0x${string}`],
        {
          gas: estimatedGas,
        },
      );
      return {
        simulation: simulated,
        transaction: await this.contract.write.updateRoot(
          [merkleRoot as `0x${string}`],
          {
            gas: estimatedGas,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (err) {
      return Promise.reject(err as BaseError);
    }
  }

  // Mint
  // @param {TokenData} tokenData The token data to mint
  // @param {Proof} proof The bytes32 merkle proof for the TokenData.creator
  // @returns {Promise<ContractTransaction>} The transaction object
  public async mint(
    tokenData: TokenData,
    contentData: ContentData,
    proof: Proof,
  ): Promise<ContractWriteReturnType<CLGAbi, "mint">> {
    try {
      this.ensureNotReadOnly();
      validateURI(tokenData.metadataURI);
      validateURI(contentData.contentURI);
      // validate the proof as a valid Bytes32 array
      validateBytes32Array(proof.proof);
    } catch (err) {
      return Promise.reject(err);
    }

    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.mint(
        [tokenData, contentData, proof.proof],
        {
          account: (this.client as WalletClient).account,
        },
      );
      const paddedEstimate = (estimatedGas * 110n) / 100n;
      const simulated = await this.contract.simulate.mint(
        [tokenData, contentData, proof.proof],
        {
          gas: paddedEstimate,
        },
      );
      return {
        simulation: simulated,
        transaction: await this.contract.write.mint(
          [tokenData, contentData, proof.proof],
          {
            gas: paddedEstimate,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (err) {
      return Promise.reject(err as BaseError);
    }
  }

  // Burn
  // @param {bigint} tokenId uint256 ID of token to burn
  // @returns {Promise<ContractTransaction>} The transaction object
  public async burn(
    tokenId: bigint,
  ): Promise<ContractWriteReturnType<CLGAbi, "burn">> {
    try {
      this.ensureNotReadOnly();
    } catch (err) {
      return Promise.reject(err);
    }

    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.burn([tokenId], {
        account: (this.client as WalletClient).account,
      });
      const simulated = await this.contract.simulate.burn([tokenId], {
        gas: estimatedGas,
      });
      return {
        simulation: simulated,
        transaction: await this.contract.write.burn([tokenId], {
          gas: estimatedGas,
          account: account,
          chain: this.chain,
        }),
      };
    } catch (err) {
      return Promise.reject(err as BaseError);
    }
  }

  // Initialize
  // Replacement for constructor, needed for tests
  // @param {string} name string The name of the catalog contract
  // @param {string} symbol string The symbol of the catalog contract
  // @returns {Promise<ContractTransaction>} The transaction object
  // @note Do not use this function on deployed contracts, it's for testing purposes only.
  public async initialize(
    name: string,
    symbol: string,
  ): Promise<ContractWriteReturnType<CLGAbi, "initialize">> {
    try {
      this.ensureNotReadOnly();
    } catch (err) {
      return Promise.reject(err);
    }
    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.initialize(
        [name, symbol],
        {
          account: (this.client as WalletClient).account,
        },
      );
      const simulated = await this.contract.simulate.initialize(
        [name, symbol],
        {
          gas: estimatedGas,
        },
      );
      return {
        simulation: simulated,
        transaction: await this.contract.write.initialize([name, symbol], {
          gas: estimatedGas,
          account: account,
          chain: this.chain,
        }),
      };
    } catch (err) {
      return Promise.reject(err as BaseError);
    }
  }

  // Update Owner
  // Transfers proxy contract ownership from signer to input address
  // @param {string} newOwner address The new owner of the proxy contract
  // @returns {Promise<ContractTransaction>} The transaction object
  // @note using this for testing
  public async updateOwner(
    newOwner: string,
  ): Promise<ContractWriteReturnType<CLGAbi, "transferOwnership">> {
    try {
      this.ensureNotReadOnly();
    } catch (err) {
      return Promise.reject(err);
    }

    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.transferOwnership(
        [newOwner as `0x${string}`],
        {
          account: (this.client as WalletClient).account,
        },
      );
      const simulated = await this.contract.simulate.transferOwnership(
        [newOwner as `0x${string}`],
        {
          gas: estimatedGas,
        },
      );
      return {
        simulation: simulated,
        transaction: await this.contract.write.transferOwnership(
          [newOwner as `0x${string}`],
          {
            gas: estimatedGas,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (err) {
      return Promise.reject(err as BaseError);
    }
  }

  // Upgrade Contract
  // Upgrades proxy instance to new implementation version
  // @param {string} newImplementation The new implementation address
  // @returns {Promise<ContractTransaction>} The transaction object
  public async upgradeContract(
    newImplementation: string,
  ): Promise<ContractWriteReturnType<CLGAbi, "upgradeTo">> {
    try {
      this.ensureNotReadOnly();
    } catch (err) {
      return Promise.reject(err);
    }

    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.upgradeTo(
        [newImplementation as `0x${string}`],
        {
          account: (this.client as WalletClient).account,
        },
      );
      const simulated = await this.contract.simulate.upgradeTo(
        [newImplementation as `0x${string}`],
        {
          gas: estimatedGas,
        },
      );
      return {
        simulation: simulated,
        transaction: await this.contract.write.upgradeTo(
          [newImplementation as `0x${string}`],
          {
            gas: estimatedGas,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (err) {
      return Promise.reject(err as BaseError);
    }
  }

  // ERC721 View Methods

  // Balance of
  // @param {string} owner address The address to query the balance of
  // @returns {Promise<BigNumber>} The balance of the address
  public async fetchBalanceOf(owner: string): Promise<bigint> {
    return this.contract.read.balanceOf([owner as `0x${string}`]);
  }

  // Owner of
  // @param {bigint} tokenId uint256 ID of token to check
  // @returns {Promise<string>} The owner of the token
  public async fetchOwnerOf(tokenId: bigint): Promise<string> {
    return this.contract.read.ownerOf([tokenId]);
  }

  // Approved
  // @param {bigint} tokenId uint256 The token ID to check
  // @returns {Promise<string>} The approved address of the token
  public async fetchApproved(tokenId: bigint): Promise<string> {
    return this.contract.read.getApproved([tokenId]);
  }

  // Is Approved For All
  // @param {string} owner address The owner of the tokens
  // @param {string} operator address The operator to check for
  // @returns {Promise<boolean>} Whether or not the operator is approved for all
  public async fetchIsApprovedForAll(
    owner: string,
    operator: string,
  ): Promise<boolean> {
    return this.contract.read.isApprovedForAll([
      owner as `0x${string}`,
      operator as `0x${string}`,
    ]);
  }

  // Contract Owner
  // @returns {Promise<string>} The owner of the contract
  // @note view only for contract owner
  public async fetchOwner(): Promise<string> {
    return this.contract.read.owner();
  }

  // ERC721 Write Methods

  // Approve
  // @param {string} to address The address which will have approval aftet the call
  // @param {bigint} tokenId BigNumber The tokenId to approve
  // @returns {Promise<ContractTransaction>} The transaction object
  public async approve(
    to: string,
    tokenId: bigint,
  ): Promise<ContractWriteReturnType<CLGAbi, "approve">> {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(to);
    } catch (err) {
      return Promise.reject(err);
    }

    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.approve(
        [to as `0x${string}`, tokenId],
        {
          account: (this.client as WalletClient).account,
        },
      );
      const simulated = await this.contract.simulate.approve(
        [to as `0x${string}`, tokenId],
        {
          gas: estimatedGas,
        },
      );
      return {
        simulation: simulated,
        transaction: await this.contract.write.approve(
          [to as `0x${string}`, tokenId],
          {
            gas: estimatedGas,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (err) {
      return Promise.reject(err as BaseError);
    }
  }

  // Set Approval For All
  // @param {string} operator The address which is able to transfer the tokens.
  // @param {boolean} approved Whether the operator is approved or not.
  // @returns {Promise<ContractTransaction>} The transaction object
  public async setApprovalForAll(
    operator: string,
    approved: boolean,
  ): Promise<ContractWriteReturnType<CLGAbi, "setApprovalForAll">> {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(operator);
    } catch (err) {
      return Promise.reject(err);
    }

    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.setApprovalForAll(
        [operator as `0x${string}`, approved],
        {
          account: (this.client as WalletClient).account,
        },
      );
      const simulated = await this.contract.simulate.setApprovalForAll(
        [operator as `0x${string}`, approved],
        {
          gas: estimatedGas,
        },
      );
      return {
        simulation: simulated,
        transaction: await this.contract.write.setApprovalForAll(
          [operator as `0x${string}`, approved],
          {
            gas: estimatedGas,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (err) {
      return Promise.reject(err as BaseError);
    }
  }

  // Transfer From
  // @param {string} from address The address which you want to transfer from
  // @param {string} to address The address which you want to transfer to
  // @param {bigint} tokenId BigNumber The tokenId you want to transfer
  // @returns {Promise<ContractTransaction>} The transaction object
  public async transferFrom(
    from: string,
    to: string,
    tokenId: bigint,
  ): Promise<ContractWriteReturnType<CLGAbi, "transferFrom">> {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(from);
      validateAndParseAddress(to);
    } catch (err) {
      return Promise.reject(err);
    }
    const account = this.getAccount();

    try {
      const estimatedGas = await this.contract.estimateGas.transferFrom(
        [from as `0x${string}`, to as `0x${string}`, tokenId],
        {
          account: (this.client as WalletClient).account,
        },
      );
      const simulated = await this.contract.simulate.transferFrom(
        [from as `0x${string}`, to as `0x${string}`, tokenId],
        {
          gas: estimatedGas,
        },
      );
      return {
        simulation: simulated,
        transaction: await this.contract.write.transferFrom(
          [from as `0x${string}`, to as `0x${string}`, tokenId],
          {
            gas: estimatedGas,
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (err) {
      return Promise.reject(err as BaseError);
    }
  }

  // Safe Transfer Method
  // @param {string} from - The address of the sender
  // @param {string} to - The address of the receiver
  // @param {bigint} tokenId - The ID of the token to be transferred
  // @returns {Promise<ContractTransaction>} The transaction object
  public async safeTransferFrom(
    from: string,
    to: string,
    tokenId: bigint,
  ): Promise<ContractWriteReturnType<CLGAbi, "safeTransferFrom">> {
    try {
      this.ensureNotReadOnly();
      validateAndParseAddress(from);
      validateAndParseAddress(to);
    } catch (err) {
      return Promise.reject(err);
    }
    const account = this.getAccount();

    try {
      const simulated = await this.contract.simulate.safeTransferFrom(
        [from as `0x${string}`, to as `0x${string}`, tokenId],
        {},
      );
      return {
        simulation: simulated,
        transaction: await this.contract.write.safeTransferFrom(
          [from as `0x${string}`, to as `0x${string}`, tokenId],
          {
            account: account,
            chain: this.chain,
          },
        ),
      };
    } catch (err) {
      return Promise.reject(err as BaseError);
    }
  }
}
