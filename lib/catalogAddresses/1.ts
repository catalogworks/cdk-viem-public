import { createEthereumAddressObject } from "../addressUtil.js";

export const mainnetAddresses = createEthereumAddressObject({
  catalog: "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342",
  splitMain: "0x2ed6c4B5dA6378c7897AC67Ba9e43102Feb694EE",
  cosigns: "0x",
  catalogReleaseFactory: "0x",
  usdcFixedPriceController: "0x",
  catalogRelease: "0x",
  upgradeController: "0x",
} as const);
