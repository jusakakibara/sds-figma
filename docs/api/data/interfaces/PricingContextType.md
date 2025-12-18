[**SDS - API Reference**](../../README.md)

***

[SDS - API Reference](../../README.md) / [data](../README.md) / PricingContextType

# Interface: PricingContextType

Defined in: [src/data/types/pricing.ts:21](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/data/types/pricing.ts#L21)

Pricing context type

## Properties

### monthlyPlans

> **monthlyPlans**: [`PricingPlan`](../type-aliases/PricingPlan.md)[]

Defined in: [src/data/types/pricing.ts:25](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/data/types/pricing.ts#L25)

Available monthly plans

***

### annualPlans

> **annualPlans**: [`PricingPlan`](../type-aliases/PricingPlan.md)[]

Defined in: [src/data/types/pricing.ts:29](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/data/types/pricing.ts#L29)

Available annual plans

***

### currentPlan?

> `optional` **currentPlan**: [`PricingPlan`](../type-aliases/PricingPlan.md)

Defined in: [src/data/types/pricing.ts:33](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/data/types/pricing.ts#L33)

Current plan

***

### isLoading

> **isLoading**: `boolean`

Defined in: [src/data/types/pricing.ts:37](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/data/types/pricing.ts#L37)

Whether pricing data is loading

***

### setCurrentPlan()

> **setCurrentPlan**: (`plan`) => `void`

Defined in: [src/data/types/pricing.ts:41](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/data/types/pricing.ts#L41)

Set the current plan

#### Parameters

##### plan

[`PricingPlan`](../type-aliases/PricingPlan.md)

#### Returns

`void`
