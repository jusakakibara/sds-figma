[**SDS - API Reference**](../../README.md)

***

[SDS - API Reference](../../README.md) / [data](../README.md) / AllProviders

# Function: AllProviders()

> **AllProviders**(`__namedParameters`): `Element`

Defined in: [src/data/providers/AllProviders.tsx:21](https://github.com/jusakakibara/sds-figma/blob/be440d804c525a0d5654900161988edbe9754575/src/data/providers/AllProviders.tsx#L21)

Combined provider that wraps all SDS providers in the correct order
Use this at the root of your application to enable all SDS features

## Parameters

### \_\_namedParameters

#### children?

`ReactNode`

## Returns

`Element`

## Example

```tsx
function App() {
  return (
    <AllProviders>
      <YourApp />
    </AllProviders>
  );
}
```
