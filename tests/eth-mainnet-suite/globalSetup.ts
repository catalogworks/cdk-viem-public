import { startProxy } from "@viem/anvil";
import { blockTime, forkBlockNumber, forkUrl } from "./helpers";

export default async function () {
  if (process.env.SKIP_GLOBAL_SETUP) {
    return;
  }

  return await startProxy({
    // port: 8545,
    // host: '::',
    options: {
      forkUrl: forkUrl,
      forkBlockNumber: forkBlockNumber,
      blockTime,
    },
  });
}
