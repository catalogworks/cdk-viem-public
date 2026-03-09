// parser.ts
// metadata parser utility class
import {
  type SchemaName,
  type SchemaVersion,
  validateVersion,
} from "./versions.js";

export class Parser<T extends SchemaName> {
  public name: T;
  public calVer: SchemaVersion<T>;

  constructor(version: string) {
    const [name, calVer] = validateVersion(version);
    this.name = name as T;
    this.calVer = calVer as SchemaVersion<T>;
  }

  public parse(json: string): unknown {
    try {
      return JSON.parse(json);
    } catch (e) {
      if (e instanceof Error) {
        throw new Error(
          `Failed to parse JSON for ${this.name}-${this.calVer}: ${e.message}`,
        );
      }
      throw e;
    }
  }

  public stringify(data: unknown, space?: number | string): string {
    try {
      return JSON.stringify(data, null, space);
    } catch (e) {
      if (e instanceof Error) {
        throw new Error(
          `Failed to stringify data for ${this.name}-${this.calVer}: ${e.message}`,
        );
      }
      throw e;
    }
  }
}
