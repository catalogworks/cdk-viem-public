import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Get the directory name of the current module
const dirname = path.dirname(fileURLToPath(import.meta.url));

// Read the root package.json
const rootPackageJson = JSON.parse(
  readFileSync(path.resolve(dirname, "../package.json"), "utf-8"),
);

// Prepare the dist/esm/package.json content
const distEsmPackageJson = {
  type: "module",
  dependencies: rootPackageJson.dependencies,
  peerDependencies: rootPackageJson.peerDependencies,
};

// Write the dist/esm/package.json
writeFileSync(
  path.resolve(dirname, "../dist/esm/package.json"),
  JSON.stringify(distEsmPackageJson, null, 2),
);
