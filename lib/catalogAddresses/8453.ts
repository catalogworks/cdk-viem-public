import { createEthereumAddressObject } from "../addressUtil.js";

export const baseAddresses = createEthereumAddressObject({
  catalog: "0x",
  splitMain: "0x",
  cosigns: "0x15e57847c5EEE553E0eAa247De0dFFeF28DD68eb",
  catalogReleaseFactory: "0x94C2fab68ad0B7cA12e19d37b14ec662633D8025",
  usdcFixedPriceController: "0xbcEaBFcC30a0e050367A6A5FaEa247A43C314709",
  catalogRelease: "0x",
  upgradeController: "0xEe107044eF7e1f01EeC4ED3193b58ff881BA7B50",
} as const);
