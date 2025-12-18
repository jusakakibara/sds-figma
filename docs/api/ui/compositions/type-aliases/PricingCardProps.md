[**SDS - API Reference**](../../../README.md)

***

[SDS - API Reference](../../../README.md) / [ui/compositions](../README.md) / PricingCardProps

# Type Alias: PricingCardProps

> **PricingCardProps** = `object`

Defined in: [src/ui/compositions/Cards/Cards.tsx:93](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/ui/compositions/Cards/Cards.tsx#L93)

## Properties

### sku

> **sku**: `string`

Defined in: [src/ui/compositions/Cards/Cards.tsx:97](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/ui/compositions/Cards/Cards.tsx#L97)

The sku for the tier

***

### interval

> **interval**: `"month"` \| `"year"`

Defined in: [src/ui/compositions/Cards/Cards.tsx:101](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/ui/compositions/Cards/Cards.tsx#L101)

The billing interval

***

### heading

> **heading**: `string`

Defined in: [src/ui/compositions/Cards/Cards.tsx:105](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/ui/compositions/Cards/Cards.tsx#L105)

The heading for the price point

***

### price

> **price**: [`TextPriceProps`](../../primitives/type-aliases/TextPriceProps.md)\[`"price"`\]

Defined in: [src/ui/compositions/Cards/Cards.tsx:109](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/ui/compositions/Cards/Cards.tsx#L109)

The price excluding currency

***

### priceCurrency

> **priceCurrency**: [`TextPriceProps`](../../primitives/type-aliases/TextPriceProps.md)\[`"currency"`\]

Defined in: [src/ui/compositions/Cards/Cards.tsx:113](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/ui/compositions/Cards/Cards.tsx#L113)

The price currency

***

### priceLabel?

> `optional` **priceLabel**: [`TextPriceProps`](../../primitives/type-aliases/TextPriceProps.md)\[`"label"`\]

Defined in: [src/ui/compositions/Cards/Cards.tsx:117](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/ui/compositions/Cards/Cards.tsx#L117)

The text for price per

***

### size?

> `optional` **size**: [`TextPriceProps`](../../primitives/type-aliases/TextPriceProps.md)\[`"size"`\]

Defined in: [src/ui/compositions/Cards/Cards.tsx:121](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/ui/compositions/Cards/Cards.tsx#L121)

Size of the pricing

***

### variant?

> `optional` **variant**: [`CardProps`](CardProps.md)\[`"variant"`\]

Defined in: [src/ui/compositions/Cards/Cards.tsx:125](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/ui/compositions/Cards/Cards.tsx#L125)

Card variant

***

### action

> **action**: `string`

Defined in: [src/ui/compositions/Cards/Cards.tsx:129](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/ui/compositions/Cards/Cards.tsx#L129)

The text labeling the action button

***

### actionIcon?

> `optional` **actionIcon**: `ReactNode`

Defined in: [src/ui/compositions/Cards/Cards.tsx:133](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/ui/compositions/Cards/Cards.tsx#L133)

The action icon

***

### actionVariant?

> `optional` **actionVariant**: [`ButtonProps`](../../primitives/type-aliases/ButtonProps.md)\[`"variant"`\]

Defined in: [src/ui/compositions/Cards/Cards.tsx:137](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/ui/compositions/Cards/Cards.tsx#L137)

The action variant

***

### actionDisabled?

> `optional` **actionDisabled**: `boolean`

Defined in: [src/ui/compositions/Cards/Cards.tsx:141](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/ui/compositions/Cards/Cards.tsx#L141)

The action is disabled

***

### onAction()

> **onAction**: () => `void`

Defined in: [src/ui/compositions/Cards/Cards.tsx:145](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/ui/compositions/Cards/Cards.tsx#L145)

The action of the button.

#### Returns

`void`

***

### list?

> `optional` **list**: `string`[]

Defined in: [src/ui/compositions/Cards/Cards.tsx:149](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/ui/compositions/Cards/Cards.tsx#L149)

List of items to map to a TextList instance

***

### listSlot?

> `optional` **listSlot**: `ReactNode`

Defined in: [src/ui/compositions/Cards/Cards.tsx:153](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/ui/compositions/Cards/Cards.tsx#L153)

List of items to render as a slot
