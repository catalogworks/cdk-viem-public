// generator.ts
// metadata generator utility class
import { Validator } from "./validator.js";
import {
  type SchemaName,
  type SchemaVersion,
  validateVersion,
} from "./versions.js";

interface SchemaData {
  [key: string]: unknown;
}

/**
 * Metadata generator utility class
 * @template T - SchemaName
 * @class Generator
 * @example
 * const generator = new Generator<"catalog">("catalog-20210202");
 */
export class Generator<T extends SchemaName> {
  public name: T;
  public calVer: SchemaVersion<T>;

  constructor(version: string) {
    const [name, calVer] = validateVersion(version);
    this.name = name as T;
    this.calVer = calVer as SchemaVersion<T>;
  }

  // generate valid json schema
  // @param {SchemaData} unorderedJSON - json object to validate
  // @returns {string} - valid json schema minified
  public generateJSON(unorderedJSON: SchemaData): string {
    const validator = new Validator<T>(`${this.name}-${this.calVer}`);
    const isValid = validator.validate(unorderedJSON);

    if (!isValid) {
      const errors = validator.getErrors();
      throw new Error(
        `Invalid JSON, does not conform to ${this.name}-${
          this.calVer
        } schema. Errors: ${JSON.stringify(errors)}`,
      );
    }

    const orderedJSON: SchemaData = {};
    for (const key of Object.keys(unorderedJSON).sort()) {
      orderedJSON[key] = unorderedJSON[key];
    }
    return JSON.stringify(orderedJSON);
  }
}
