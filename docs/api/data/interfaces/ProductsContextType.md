[**SDS - API Reference**](../../README.md)

***

[SDS - API Reference](../../README.md) / [data](../README.md) / ProductsContextType

# Interface: ProductsContextType

Defined in: [src/data/types/products.ts:50](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/data/types/products.ts#L50)

Products context type

## Properties

### products

> **products**: [`Product`](../type-aliases/Product.md)[]

Defined in: [src/data/types/products.ts:54](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/data/types/products.ts#L54)

All available products

***

### filteredProducts

> **filteredProducts**: [`Product`](../type-aliases/Product.md)[]

Defined in: [src/data/types/products.ts:58](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/data/types/products.ts#L58)

Filtered and sorted products

***

### searchParams

> **searchParams**: [`SearchParams`](../type-aliases/SearchParams.md)

Defined in: [src/data/types/products.ts:62](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/data/types/products.ts#L62)

Current search parameters

***

### cart

> **cart**: [`ProductCart`](../type-aliases/ProductCart.md)

Defined in: [src/data/types/products.ts:66](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/data/types/products.ts#L66)

Shopping cart for products

***

### favorites

> **favorites**: `string`[]

Defined in: [src/data/types/products.ts:70](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/data/types/products.ts#L70)

User's favorite products

***

### recentlyViewed

> **recentlyViewed**: `string`[]

Defined in: [src/data/types/products.ts:74](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/data/types/products.ts#L74)

Recently viewed products

***

### isLoading

> **isLoading**: `boolean`

Defined in: [src/data/types/products.ts:78](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/data/types/products.ts#L78)

Whether products are loading

***

### error

> **error**: `Error` \| `null`

Defined in: [src/data/types/products.ts:82](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/data/types/products.ts#L82)

Any product errors

***

### search()

> **search**: (`query`) => `void`

Defined in: [src/data/types/products.ts:86](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/data/types/products.ts#L86)

Search products

#### Parameters

##### query

`string`

#### Returns

`void`

***

### setFilters()

> **setFilters**: (`filters`) => `void`

Defined in: [src/data/types/products.ts:90](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/data/types/products.ts#L90)

Apply filters

#### Parameters

##### filters

[`ProductFilter`](../type-aliases/ProductFilter.md)

#### Returns

`void`

***

### setSort()

> **setSort**: (`sort`) => `void`

Defined in: [src/data/types/products.ts:94](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/data/types/products.ts#L94)

Set sort order

#### Parameters

##### sort

[`ProductSort`](../type-aliases/ProductSort.md)

#### Returns

`void`

***

### setPage()

> **setPage**: (`page`) => `void`

Defined in: [src/data/types/products.ts:98](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/data/types/products.ts#L98)

Set page for pagination

#### Parameters

##### page

`number`

#### Returns

`void`

***

### addToCart()

> **addToCart**: (`productId`, `quantity?`) => `void`

Defined in: [src/data/types/products.ts:102](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/data/types/products.ts#L102)

Add product to cart

#### Parameters

##### productId

`string`

##### quantity?

`number`

#### Returns

`void`

***

### removeFromCart()

> **removeFromCart**: (`productId`) => `void`

Defined in: [src/data/types/products.ts:106](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/data/types/products.ts#L106)

Remove product from cart

#### Parameters

##### productId

`string`

#### Returns

`void`

***

### updateCartQuantity()

> **updateCartQuantity**: (`productId`, `quantity`) => `void`

Defined in: [src/data/types/products.ts:110](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/data/types/products.ts#L110)

Update cart item quantity

#### Parameters

##### productId

`string`

##### quantity

`number`

#### Returns

`void`

***

### clearCart()

> **clearCart**: () => `void`

Defined in: [src/data/types/products.ts:114](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/data/types/products.ts#L114)

Clear the cart

#### Returns

`void`

***

### addToFavorites()

> **addToFavorites**: (`productId`) => `void`

Defined in: [src/data/types/products.ts:118](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/data/types/products.ts#L118)

Add product to favorites

#### Parameters

##### productId

`string`

#### Returns

`void`

***

### removeFromFavorites()

> **removeFromFavorites**: (`productId`) => `void`

Defined in: [src/data/types/products.ts:122](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/data/types/products.ts#L122)

Remove product from favorites

#### Parameters

##### productId

`string`

#### Returns

`void`

***

### addToRecentlyViewed()

> **addToRecentlyViewed**: (`productId`) => `void`

Defined in: [src/data/types/products.ts:126](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/data/types/products.ts#L126)

Add product to recently viewed

#### Parameters

##### productId

`string`

#### Returns

`void`

***

### clearError()

> **clearError**: () => `void`

Defined in: [src/data/types/products.ts:130](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/data/types/products.ts#L130)

Clear any errors

#### Returns

`void`
