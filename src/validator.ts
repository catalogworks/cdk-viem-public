// validator.ts
// json validator utility class
import type { ErrorObject, JSONSchemaType, ValidateFunction } from "ajv";
import { Ajv } from "ajv";
import addFormats from "ajv-formats";
import {
  type SchemaName,
  type SchemaVersion,
  validateVersion,
} from "./versions.js";

import catalog20210202 from "./schemas/catalog/20210202.js";
import catalog20220000 from "./schemas/catalog/20220000.js";
import catalog20220222 from "./schemas/catalog/20220222.js";
import mnft20220222 from "./schemas/mnft/20220222.js";

interface Schema {
  [key: string]: unknown;
}

type SchemaMap = {
  [K in SchemaName]: {
    [V in SchemaVersion<K>]?: object;
  };
};

const schemas: SchemaMap = {
  catalog: {
    "20210202": catalog20210202,
    "20220000": catalog20220000,
    "20220222": catalog20220222,
  },
  mnft: {
    "20220222": mnft20220222,
  },
};

export class Validator<T extends SchemaName> {
  public name: T;
  public calVer: SchemaVersion<T>;
  private readonly ajv: Ajv;
  private readonly validateFn: ValidateFunction;

  constructor(version: string) {
    const [name, calVer] = validateVersion(version);
    this.name = name as T;
    this.calVer = calVer as SchemaVersion<T>;

    this.ajv = new Ajv();
    addFormats(this.ajv);

    const schema = this.getSchema();
    if (!schema) {
      throw new Error(`No schema found for ${this.name}-${this.calVer}`);
    }

    this.validateFn = this.ajv.compile(schema);
  }

  public validate(json: unknown): boolean {
    return this.validateFn(json) as boolean;
  }

  public getErrors(): ErrorObject[] | null | undefined {
    return this.validateFn.errors;
  }

  private getSchema(): object | undefined {
    return schemas[this.name]?.[this.calVer];
  }
}
