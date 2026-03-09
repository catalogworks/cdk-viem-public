import { createEthereumAddressObject } from "../addressUtil.js";

export const rinkebyAddresses = createEthereumAddressObject({
  catalog: "0x775B572e0CEB816625Af9779Bb686A8b47975876",
  splitMain: "0x",
  cosigns: "0x",
  catalogReleaseFactory: "0x",
  usdcFixedPriceController: "0x",
  catalogRelease: "0x",
  upgradeController: "0x",
} as const);
