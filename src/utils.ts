import { sha256 } from "@noble/hashes/sha256";
// utils.ts
// Various helper functions
import invariant from "tiny-invariant";
import warning from "tiny-warning";
import { type Address, getAddress, isHex, size, toHex } from "viem";
import type { NetworkName } from "./addresses.js";

// Function to validate URI of IPFS hash
// @param {string} uri - URI of IPFS hash
// @returns {boolean} - true if valid, false if invalid
export function validateURI(uri: string) {
  if (!uri.match(/^(https|ipfs|ar):\/\/(.*)/)) {
    invariant(
      false,
      `${uri} must begin with \`https://\`, \`ipfs://\`, or \`ar://\``,
    );
  }
}

// Validates the input address is a valid Ethereum address
// @param {string} address - Ethereum address
// @returns {string} - validated and parsed address
export function validateAndParseAddress(
  address: string,
): string | `0x${string}` {
  try {
    const checksumAddress = getAddress(address);
    warning(address === checksumAddress, `${address} is not checksummed`);
    return checksumAddress;
  } catch (error) {
    invariant(false, `${address} is not a valid address`);
  }
}

export function validateAndParseAddressTypeStrict(
  address: Address | string,
): Address {
  try {
    const checksumAddress = getAddress(address);
    warning(address === checksumAddress, `${address} is not checksummed`);
    return checksumAddress;
  } catch (error) {
    invariant(false, `${address} is not a valid address`);
  }
}

// Validates the input address is a valid Ethereum address
// @param {string} address - Ethereum address
// @returns {string} - validated and parsed address
export function validateAndParseAddresses(address: string[]): string[] {
  for (const addr of address) {
    validateAndParseAddress(addr);
  }
  return address;
}

// Returns string network name corresponding to Chain ID
// @param {number} chainId - Chain ID
// @returns {NetworkName} - network name
export function chainIdToNetwork(chainId: number): NetworkName {
  switch (chainId) {
    case 1: {
      return "mainnet";
    }
    case 4: {
      return "rinkeby";
    }
    case 5: {
      return "goerli";
    }
    case 1337: {
      return "mainnet";
    }
    case 8453: {
      return "base";
    }
    case 84532: {
      return "base_sepolia";
    }
  }

  invariant(false, `chainId: ${chainId} is not currently supported`);
}

// Validates BytesLike input as valid Bytes32 Data
// @param {BytesLike} value - BytesLike input
// @returns {Bytes32} - validated and parsed Bytes32 Data
export function validateBytes32(value: string | `0x${string}`) {
  if (typeof value === "string") {
    if (isHex(value) && size(value) === 32) {
      return;
    }
    invariant(false, `${value} is not a valid Bytes32 hex string`);
  } else {
    if (size(toHex(value)) === 32) {
      return;
    }
    invariant(false, `${value} is not of length 32 byte array`);
  }
}

// Validates BytesLike input as valid Bytes Data
// @param {BytesLike} value - BytesLike input
// @returns {Bytes} - validated and parsed Bytes Data
export function validateBytes(value: string | `0x${string}`) {
  if (typeof value === "string") {
    if (isHex(value)) {
      return;
    }
    invariant(false, `${value} is not a valid hex string`);
  } else {
    return;
  }
}

// does this shit work
// @param {string} value - BytesLike[] array input
// @returns {Bytes32[]} - validated and parsed Bytes32[] Data
export function validateBytes32Array(value: string[] | `0x${string}`[]) {
  for (const val of value) {
    validateBytes32(val);
  }
}

// Utility function to strip 0x from hex strings
// @param {string} hex - hex string
// @returns {string} - hex string without 0x
export function stripHexPrefix(hex: string) {
  return hex.slice(0, 2) === "0x" ? hex.slice(2) : hex;
}

// Hash utils

// Generates SHA256 hash from a buffer and returns hash hex encoded
// @param {Buffer} buffer - Buffer to hash
// @returns {string} - hex encoded hash
export function sha256FromBuffer(buffer: Buffer): string {
  const uint8Array = sha256(buffer);
  const returnHex = toHex(uint8Array);
  return returnHex;
}

// generates sha256 hash from a 0x hex string and returns hash hex encoded
// @param {string} data - hex string to hash
// @returns {string} - SHA256 encoded hash string
export function sha256FromHexString(data: string): string {
  if (!isHex(data)) {
    throw new Error(`${data} is not a valid hex string`);
  }
  const formattedData = stripHexPrefix(data);
  const byteArray = hexStringToUint8Array(formattedData);
  const hashUint8Array = sha256(byteArray);
  const returnHex = toHex(hashUint8Array);
  // Return the hash
  return returnHex;
}

function hexStringToUint8Array(hexString: string): Uint8Array {
  const formattedHexString =
    hexString.length % 2 !== 0 ? `0${hexString}` : hexString;
  const bytes = new Uint8Array(formattedHexString.length / 2);
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = Number.parseInt(
      formattedHexString.substring(i * 2, i * 2 + 2),
      16,
    );
  }
  return bytes;
}

/// USDC ERC20 UTILITIES

// 1 trillion USDC
const MAX_USDC_AMOUNT = 1_000_000_000_000n * 1_000_000n;

/// Validates an input bigint amount for USDC ERC20 value
/// @param {bigint} amount - amount to validate
export const validateUSDCAmount = (amount: bigint) => {
  // check if amount is non-negative
  if (amount < 0n) {
    invariant(false, `Amount: ${amount} must be non-negative`);
  }

  // check if amount is a multiple of 1e6
  if (amount > MAX_USDC_AMOUNT) {
    invariant(false, `Amount: ${amount} exceeds maximum possible USDC amount`);
  }
};

export const numberToUSDCAmount = (amount: number): bigint => {
  // multiply by 1e6 and round to nearest integer to avoid floating point errors
  return BigInt(Math.round(amount * 1_000_000));
};

export const usdcAmountToNumber = (amount: bigint): number => {
  return Number(amount) / 1_000_000;
};

