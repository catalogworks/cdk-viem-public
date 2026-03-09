import { MerkleTree } from "merkletreejs/dist/MerkleTree.js";
import { keccak256 } from "viem/utils";
import type { Proof } from "./types.js";

// MERKLE TREE UTILITIES

// Generates Merkle Tree from an input array of strings
// @param {string[]} data - array of strings
// @returns {MerkleTree} arb object of type MerkleTree
// @note this operation does not provide any checks on validity of the input data
export function generateMerkleTree(data: string[]): MerkleTree {
  const leaves = data.map((x) => keccak256(x as `0x${string}`));
  const tree = new MerkleTree(leaves, keccak256, { sortPairs: true });
  return tree;
}

// Gets the merkle root from an input MerkleTree
// @param {MerkleTree} inputTree - MerkleTree the pre-generated merkle tree
// @returns {string} merkle root hex encoded
export function generateMerkleRootFromTree(inputTree: MerkleTree): string {
  return inputTree.getHexRoot();
}

// Generates Merkle Proof from an input MerkleTree and single address
// @param {MerkleTree} inputTree - MerkleTree the pre-generated merkle tree
// @param {string} address - string address to generate proof for
// @returns {Proof} contains proof bytesLike array
export function generateMerkleProof(
  inputTree: MerkleTree,
  address: string,
): Proof {
  const leaf = keccak256(address as `0x${string}`);
  const proof = inputTree.getHexProof(leaf) as `0x${string}`[];
  return { proof };
}

/// Generates Merkle Proof from an input MerkleTree and array of addresses (strings)
/// @param {MerkleTree} inputTree - MerkleTree the pre-generated merkle tree
/// @param {string[]} addresses - array of string addresses to generate proofs for
/// @returns {Proof[]} Proof - array of Proof objects
export function generateMerkleProofs(
  inputTree: MerkleTree,
  addresses: string[],
): Proof[] {
  return addresses.map((address) => generateMerkleProof(inputTree, address));
}
