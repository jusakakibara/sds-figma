[**SDS - API Reference**](../../../README.md)

***

[SDS - API Reference](../../../README.md) / [ui/compositions](../README.md) / CardProps

# Type Alias: CardProps

> **CardProps** = `ComponentPropsWithoutRef`\<`"div"`\> & `object`

Defined in: [src/ui/compositions/Cards/Cards.tsx:28](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/ui/compositions/Cards/Cards.tsx#L28)

## Type Declaration

### align?

> `optional` **align**: `"start"` \| `"center"` \| `"end"`

The alignment of the card content.

### direction?

> `optional` **direction**: `"horizontal"` \| `"vertical"`

The initial direction of the card.
All cards become vertical on mobile.

### interactionProps?

> `optional` **interactionProps**: [`AnchorOrButtonProps`](../../utils/type-aliases/AnchorOrButtonProps.md)

The interaction props for the Card.
If present, the card itself is pressable.
AnchorOrButtonProps extend either button or anchor behavior.

### asset?

> `optional` **asset**: `React.ReactNode`

An asset for the card.
Can be an Icon or an Image instance.

### padding?

> `optional` **padding**: `"600"` \| `"800"`

Padding can be none, 600, or 800

### variant?

> `optional` **variant**: `"default"` \| `"stroke"` \| `"brand"`

Style variation of the card.
