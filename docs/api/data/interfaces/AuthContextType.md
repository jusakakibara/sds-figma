[**SDS - API Reference**](../../README.md)

***

[SDS - API Reference](../../README.md) / [data](../README.md) / AuthContextType

# Interface: AuthContextType

Defined in: [src/data/types/auth.ts:38](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/data/types/auth.ts#L38)

Authentication context type

## Properties

### user

> **user**: [`User`](../type-aliases/User.md) \| `null`

Defined in: [src/data/types/auth.ts:42](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/data/types/auth.ts#L42)

The current user. null if unauthenticated.

***

### isLoading

> **isLoading**: `boolean`

Defined in: [src/data/types/auth.ts:46](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/data/types/auth.ts#L46)

Whether an authentication operation is in progress

***

### error

> **error**: `Error` \| `null`

Defined in: [src/data/types/auth.ts:50](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/data/types/auth.ts#L50)

Any authentication error

***

### login()

> **login**: (`credentials`) => `Promise`\<`void`\>

Defined in: [src/data/types/auth.ts:54](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/data/types/auth.ts#L54)

Method to log a user in

#### Parameters

##### credentials

[`Credentials`](../type-aliases/Credentials.md)

#### Returns

`Promise`\<`void`\>

***

### logout()

> **logout**: () => `void`

Defined in: [src/data/types/auth.ts:58](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/data/types/auth.ts#L58)

Method to log a user out

#### Returns

`void`

***

### clearError()

> **clearError**: () => `void`

Defined in: [src/data/types/auth.ts:62](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/data/types/auth.ts#L62)

Clear any authentication errors

#### Returns

`void`
