[**@catalogworks/cdk-viem**](../../README.md) • **Docs**

***

[@catalogworks/cdk-viem](../../modules.md) / [generator](../README.md) / Generator

# Class: Generator\<T\>

Metadata generator utility class

## Example

```ts
const generator = new Generator<"catalog">("catalog-20210202");
```

## Type Parameters

• **T** *extends* [`SchemaName`](../../versions/type-aliases/SchemaName.md)

SchemaName
 Generator

## Constructors

### new Generator()

> **new Generator**\<`T`\>(`version`): [`Generator`](Generator.md)\<`T`\>

#### Parameters

• **version**: `string`

#### Returns

[`Generator`](Generator.md)\<`T`\>

#### Defined in

[src/generator.ts:25](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/generator.ts#L25)

## Properties

### calVer

> **calVer**: [`SchemaVersion`](../../versions/type-aliases/SchemaVersion.md)\<`T`\>

#### Defined in

[src/generator.ts:23](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/generator.ts#L23)

***

### name

> **name**: `T`

#### Defined in

[src/generator.ts:22](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/generator.ts#L22)

## Methods

### generateJSON()

> **generateJSON**(`unorderedJSON`): `string`

#### Parameters

• **unorderedJSON**: `SchemaData`

#### Returns

`string`

#### Defined in

[src/generator.ts:34](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/generator.ts#L34)
