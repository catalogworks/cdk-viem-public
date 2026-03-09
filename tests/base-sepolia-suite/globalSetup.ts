import { startProxy } from "@viem/anvil";
import { createServer } from "prool";
import { anvil } from "prool/instances";
import { blockTime, forkBlockNumber, forkUrl } from "./helpers";

export default async function () {
  if (process.env.SKIP_GLOBAL_SETUP) {
    return;
  }

  const instances = anvil({
    forkUrl: forkUrl,
    forkBlockNumber: forkBlockNumber,
    blockTime: blockTime,
    forkChainId: 84532,
    optimism: true,
    host: "127.0.0.1",
    allowOrigin: "*",
    noCors: true,
    port: 8545,
  });
  const server = createServer({
    instance: instances,
  });

  // const res = await server.start();
  console.log("anvil pool started");

  return await startProxy({
    // port: 8545,
    // host: '::',
    options: {
      forkUrl: forkUrl,
      forkBlockNumber: forkBlockNumber,
      blockTime,
      chainId: 84532,
      // required for OP stack as of 07/12/2023
    },
  });

  // const healthRes = await fetch("http://localhost:8545/healthcheck", {
  //   method: "GET",
  // });

  // if (healthRes.status !== 200) {
  //   throw new Error("Anvil pool healthcheck failed");
  // }
  // return res;
}
