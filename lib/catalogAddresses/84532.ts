import { createEthereumAddressObject } from "../addressUtil.js";

export const base_sepoliaAddresses = createEthereumAddressObject({
  catalog: "0x",
  splitMain: "0x",
  cosigns: "0xA9d06704e872C868be343C8DDBb2B412d17dea6c",
  catalogReleaseFactory: "0x055f3E685F462b4b517328283A3436e87E98B9E2",
  usdcFixedPriceController: "0x86777318a91d4aE0f148AB9EBAC2dF4A9E18e11D",
  catalogRelease: "0x",
  upgradeController: "0x9cF32ae160B2ea16e0c559562bf5A5E68dd09d5c",
} as const);
