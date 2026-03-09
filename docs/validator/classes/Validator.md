[**@catalogworks/cdk-viem**](../../README.md) • **Docs**

***

[@catalogworks/cdk-viem](../../modules.md) / [validator](../README.md) / Validator

# Class: Validator\<T\>

## Type Parameters

• **T** *extends* [`SchemaName`](../../versions/type-aliases/SchemaName.md)

## Constructors

### new Validator()

> **new Validator**\<`T`\>(`version`): [`Validator`](Validator.md)\<`T`\>

#### Parameters

• **version**: `string`

#### Returns

[`Validator`](Validator.md)\<`T`\>

#### Defined in

[src/validator.ts:44](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/validator.ts#L44)

## Properties

### calVer

> **calVer**: [`SchemaVersion`](../../versions/type-aliases/SchemaVersion.md)\<`T`\>

#### Defined in

[src/validator.ts:40](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/validator.ts#L40)

***

### name

> **name**: `T`

#### Defined in

[src/validator.ts:39](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/validator.ts#L39)

## Methods

### getErrors()

> **getErrors**(): `undefined` \| `null` \| `ErrorObject`\<`string`, `Record`\<`string`, `any`\>, `unknown`\>[]

#### Returns

`undefined` \| `null` \| `ErrorObject`\<`string`, `Record`\<`string`, `any`\>, `unknown`\>[]

#### Defined in

[src/validator.ts:64](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/validator.ts#L64)

***

### validate()

> **validate**(`json`): `boolean`

#### Parameters

• **json**: `unknown`

#### Returns

`boolean`

#### Defined in

[src/validator.ts:60](https://github.com/catalogworks/cdk-viem/blob/a7762c6ad783fa463f304fe14214820cb895adda/src/validator.ts#L60)
