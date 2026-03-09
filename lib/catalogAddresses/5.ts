import { createEthereumAddressObject } from "../addressUtil.js";

export const goerliAddresses = createEthereumAddressObject({
  catalog: "0x86e9dA93658807F8343A8D7B6ABc405d200e566F",
  splitMain: "0x",
  cosigns: "0x",
  catalogReleaseFactory: "0x",
  usdcFixedPriceController: "0x",
  catalogRelease: "0x",
  upgradeController: "0x",
} as const);
