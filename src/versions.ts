// versions.ts
// handles schema versioning

export type SchemaName = "catalog" | "mnft";

export type CatalogVersion = "20210202" | "20220000" | "20220222";
export type MnftVersion = "20220222";

export type SchemaVersion<T extends SchemaName> = T extends "catalog"
  ? CatalogVersion
  : T extends "mnft"
    ? MnftVersion
    : never;

export const supportedVersions: {
  [K in SchemaName]: SchemaVersion<K>[];
} = {
  catalog: ["20210202", "20220000", "20220222"],
  mnft: ["20220222"],
};

export const supportedVersionsTypeMapping: {
  [K in SchemaName]: {
    [V in SchemaVersion<K>]: string;
  };
} = {
  // Schema versions for Catalog Contracts (mapping)
  catalog: {
    "20210202": "Catalog20210202",
    "20220000": "Catalog20220000",
    "20220222": "Catalog20220222",
  },
  mnft: {
    "20220222": "Mnft20220222",
  },
};

// @param {string} version - version of schema to validate against
export const validateVersion = (
  version: string,
): [SchemaName, SchemaVersion<SchemaName>] => {
  const parts = version.split("-");
  if (parts.length !== 2) {
    throw new Error(`Invalid version format: ${version}`);
  }
  const [name, calVer] = parts as [SchemaName, string];

  // Name must exist in 'versions'
  if (!isValidSchemaName(name)) {
    throw new Error(`Unsupported schema name: ${name}`);
  }
  // CalVer must exist in 'versions'
  if (!isValidSchemaVersion(name, calVer)) {
    throw new Error(`Unsupported version for ${name}: ${calVer}`);
  }

  return [name, calVer as SchemaVersion<SchemaName>];
};

export function isValidSchemaName(name: string): name is SchemaName {
  return name in supportedVersions;
}

export function isValidSchemaVersion<T extends SchemaName>(
  name: T,
  version: string,
): version is SchemaVersion<T> {
  return supportedVersions[name].includes(version as SchemaVersion<T>);
}
