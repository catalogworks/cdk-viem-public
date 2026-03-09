// metadata.test.ts
// jest test suite for exported Metadata functions

import { describe, expect, test } from "vitest";

import {
  generateMetadata,
  parseMetadata,
  validateMetadata,
} from "../../src/metadata";
import type { Catalog20210202, Catalog20220222 } from "../../src/types";

describe("Metadata tests", () => {
  // biome-ignore lint/suspicious/noExplicitAny: allowed
  function isCatalogSchema(json: any): json is Catalog20210202 {
    // nasty
    return (
      "name" in json &&
      "mimeType" in json &&
      "version" in json &&
      "description" in json
    );
  }
  // biome-ignore lint/suspicious/noExplicitAny: allowed
  function isMnftSchema(json: any): json is Catalog20220222 {
    return (
      "name" in json &&
      "mimeType" in json &&
      "version" in json &&
      "duration" in json &&
      "title" in json &&
      "license" in json &&
      "losslessAudio" in json &&
      "image" in json &&
      "external_url" in json &&
      "animation_url" in json
    );
  }

  // 01
  describe("generate metadata", () => {
    test("generates the metadata", () => {
      const expected = require("./fixtures/catalog20220000-minified.json");
      const metadata = generateMetadata<"catalog">("catalog-20220000", {
        name: "test name",
        description: "catalogworks",
        version: "catalog-20210202",
        mimeType: "application/json",
      });

      expect(metadata).toBe(JSON.stringify(expected));
    });

    test("throws erorr if unsupported version is specified", () => {
      expect(() => {
        generateMetadata("catalog-999999", {});
      }).toThrow("Unsupported version for catalog: 999999");
    });
  });

  describe("parse metadata", () => {
    test("parses the metadata", () => {
      const json = {
        description: "poop",
        mimeType: "application/json",
        name: "pee",
        version: "catalog-20210202",
      };

      const result = parseMetadata("catalog-20210202", JSON.stringify(json));
      expect(isCatalogSchema(result)).toBe(true);
      expect(result).toMatchObject(json);
    });

    test("parses the new catalog metadata format", () => {
      const inputJson = {
        artist: "COMPUTER DATA",
        version: "catalog-20220222",
        title: "pp100",
        duration: 363.696,
        mimeType: "audio/wav",
        license: "All Rights Reserved",
        losslessAudio: "ipfs://QmfVHFpVpHgVoeQjSXp37KeFABpUNGB3ai2oMt3L8sFaxZ",
        image:
          "https://ipfs.io/ipfs/bafybeiblre5chsbifqtpsrq5akxsqc5wzvyrn6py2423a4hly4jibq3vgi",
        name: "COMPUTER DATA - pp100",
        external_url: "https://beta.catalog.works/computerdata/pp100",
        animation_url:
          "https://ipfs.io/ipfs/QmUY3er2YV372dbv9PTdLGGjudHWrSJefBu54FEXELMjfh",
      };

      const result = parseMetadata(
        "catalog-20220222",
        JSON.stringify(inputJson),
      );
      console.log("RESULTY", result);
      expect(isMnftSchema(result)).toBe(true);
      expect(result).toMatchObject(inputJson);
    });

    test("throws erorr if unsupported version is specified", () => {
      expect(() => {
        parseMetadata("catalog-999999", "{}");
      }).toThrow("Unsupported version for catalog: 999999");
    });
  });

  describe("validate metadata", () => {
    test("throws error if an unsupported version is specified", () => {
      expect(() => {
        validateMetadata("catalog-999999", {});
      }).toThrow("Unsupported version for catalog: 999999");
    });
    test("validates the metadata and returns true given valid schema", () => {
      const json = {
        description: "poop",
        mimeType: "application/json",
        name: "pee",
        version: "catalog-20220000",
      };

      const result = validateMetadata("catalog-20220000", json);
      expect(result).toBe(true);
    });

    test("doesnt validate metadata, returns false given bad schema", () => {
      const json = {
        description: "poop",
        mimeType: "application/json",
        name: "pee",
        version: "catalog-999999",
        testPoo: "PeePee",
      };

      const result = validateMetadata("catalog-20210202", json);
      expect(result).toBe(false);
    });

    test("validates the mnft metadata schema", () => {
      const inputJson = {
        artist: "COMPUTER DATA",
        version: "catalog-20220222",
        title: "pp100",
        duration: 363.696,
        mimeType: "audio/wav",
        losslessAudio: "ipfs://QmfVHFpVpHgVoeQjSXp37KeFABpUNGB3ai2oMt3L8sFaxZ",
        image:
          "https://ipfs.io/ipfs/bafybeiblre5chsbifqtpsrq5akxsqc5wzvyrn6py2423a4hly4jibq3vgi",
        name: "COMPUTER DATA - pp100",
        external_url: "https://beta.catalog.works/computerdata/pp100",
        animation_url:
          "https://ipfs.io/ipfs/QmUY3er2YV372dbv9PTdLGGjudHWrSJefBu54FEXELMjfh",
      };
      const validateResult = validateMetadata("catalog-20220222", inputJson);
      expect(validateResult).toBe(true);
    });
  });
});
