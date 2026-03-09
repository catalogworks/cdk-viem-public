export type EnsureEthereumAddresses<T> = {
  [K in keyof T]: T[K] extends `0x${string}` ? T[K] : never;
};

// Function to create a typed Ethereum address object
export function createEthereumAddressObject<
  T extends Record<string, `0x${string}`>,
>(obj: T & EnsureEthereumAddresses<T>) {
  return obj;
}
