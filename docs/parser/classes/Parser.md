[**@catalogworks/cdk-viem**](../../README.md) • **Docs**

***

[@catalogworks/cdk-viem](../../modules.md) / [parser](../README.md) / Parser

# Class: Parser\<T\>

## Type Parameters

• **T** *extends* [`SchemaName`](../../versions/type-aliases/SchemaName.md)

## Constructors

### new Parser()

> **new Parser**\<`T`\>(`version`): [`Parser`](Parser.md)\<`T`\>

#### Parameters

• **version**: `string`

#### Returns

[`Parser`](Parser.md)\<`T`\>

#### Defined in

[src/parser.ts:13](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/parser.ts#L13)

## Properties

### calVer

> **calVer**: [`SchemaVersion`](../../versions/type-aliases/SchemaVersion.md)\<`T`\>

#### Defined in

[src/parser.ts:11](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/parser.ts#L11)

***

### name

> **name**: `T`

#### Defined in

[src/parser.ts:10](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/parser.ts#L10)

## Methods

### parse()

> **parse**(`json`): `unknown`

#### Parameters

• **json**: `string`

#### Returns

`unknown`

#### Defined in

[src/parser.ts:19](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/parser.ts#L19)

***

### stringify()

> **stringify**(`data`, `space`?): `string`

#### Parameters

• **data**: `unknown`

• **space?**: `string` \| `number`

#### Returns

`string`

#### Defined in

[src/parser.ts:32](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/parser.ts#L32)
