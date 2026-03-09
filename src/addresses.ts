// addresses.ts
// Utility File to store deployed addresses relative to SDK
// usage: addresses['networkname']['contractname']

import { mainnetAddresses } from "../lib/catalogAddresses/1.js";
import { rinkebyAddresses } from "../lib/catalogAddresses/4.js";
import { goerliAddresses } from "../lib/catalogAddresses/5.js";

import { baseAddresses } from "../lib/catalogAddresses/8453.js";
import { base_sepoliaAddresses } from "../lib/catalogAddresses/84532.js";

import { ZoraMainnetAddresses } from "../lib/zoraAddresses/1.js";
import { ZoraRinkebyAddresses } from "../lib/zoraAddresses/4.js";
import { ZoraGoerliAddresses } from "../lib/zoraAddresses/5.js";

export type NetworkName =
  | "mainnet"
  | "goerli"
  | "rinkeby"
  | "base"
  | "base_sepolia";

export type ZoraContractNamesRinkeby = keyof typeof ZoraRinkebyAddresses;
export type ZoraContractNamesMainnet = keyof typeof ZoraMainnetAddresses;
export type ZoraContractNamesGoerli = keyof typeof ZoraGoerliAddresses;
// TODO: remove this
export type ZoraContractNamesOpGoerli = keyof typeof ZoraGoerliAddresses;
export type ZoraContractNamesOpSepolia = keyof typeof ZoraGoerliAddresses;
export type ZoraContractNamesOptimism = keyof typeof ZoraGoerliAddresses;

export type CatalogContractNamesRinkeby = keyof typeof rinkebyAddresses;
export type CatalogContractNamesMainnet = keyof typeof mainnetAddresses;
export type CatalogContractNamesGoerli = keyof typeof goerliAddresses;
export type CatalogContractNamesBase = keyof typeof baseAddresses;
export type CatalogContractNamesBaseSepolia =
  keyof typeof base_sepoliaAddresses;

// create union type of all contract names
export type ContractNames =
  | ZoraContractNamesRinkeby
  | ZoraContractNamesMainnet
  | ZoraContractNamesGoerli
  | ZoraContractNamesOpGoerli
  | ZoraContractNamesOpSepolia
  | ZoraContractNamesOptimism
  | CatalogContractNamesRinkeby
  | CatalogContractNamesMainnet
  | CatalogContractNamesGoerli
  | CatalogContractNamesBase
  | CatalogContractNamesBaseSepolia;

export type AllCatalogContractNames =
  | CatalogContractNamesRinkeby
  | CatalogContractNamesMainnet
  | CatalogContractNamesGoerli
  | CatalogContractNamesBase
  | CatalogContractNamesBaseSepolia;

export type AllZoraContractNames =
  | ZoraContractNamesRinkeby
  | ZoraContractNamesMainnet
  | ZoraContractNamesGoerli
  | ZoraContractNamesOpGoerli
  | ZoraContractNamesOpSepolia
  | ZoraContractNamesOptimism;

export type ZoraAddressBook = {
  [Network in NetworkName]: Network extends "mainnet"
    ? { [Contract in ZoraContractNamesMainnet]: string }
    : Network extends "rinkeby"
      ? { [Contract in ZoraContractNamesRinkeby]: string }
      : Network extends "goerli"
        ? { [Contract in ZoraContractNamesGoerli]: string }
        : Network extends "op_goerli"
          ? { [Contract in ZoraContractNamesOpGoerli]: string }
          : Network extends "op_sepolia"
            ? { [Contract in ZoraContractNamesOpSepolia]: string }
            : Network extends "optimism"
              ? { [Contract in ZoraContractNamesOptimism]: string }
              : never;
};

export type CatalogAddressBook = {
  [Network in NetworkName]: Network extends "mainnet"
    ? { [Contract in CatalogContractNamesMainnet]: string }
    : Network extends "rinkeby"
      ? { [Contract in CatalogContractNamesRinkeby]: string }
      : Network extends "goerli"
        ? { [Contract in CatalogContractNamesGoerli]: string }
        : Network extends "base"
          ? { [Contract in CatalogContractNamesBase]: string }
          : Network extends "base_sepolia"
            ? { [Contract in CatalogContractNamesBaseSepolia]: string }
            : never;
};

export const addresses: AddressBook<AllCatalogContractNames> = {
  mainnet: mainnetAddresses,
  rinkeby: rinkebyAddresses,
  goerli: goerliAddresses,
  base: baseAddresses,
  base_sepolia: base_sepoliaAddresses,
};

export const zoraAddresses: AddressBook<AllZoraContractNames> = {
  mainnet: ZoraMainnetAddresses,
  rinkeby: ZoraRinkebyAddresses,
  goerli: ZoraGoerliAddresses,
  base: ZoraGoerliAddresses,
  base_sepolia: ZoraGoerliAddresses,
};

export type AddressBookEntry = {
  [ContractName in ContractNames]: `0x${string}`;
};

export type AddressBook<ContractNames extends string> = {
  [Network in NetworkName]: {
    [Contract in ContractNames]: `0x${string}`;
  };
};
