# API Documentation

This document provides a comprehensive overview of the public APIs, functions, and components available in the workspace. The project is structured into two main layers: **Data Layer** (Hooks, Contexts, Services) and **UI Layer** (Components, Primitives).

## Table of Contents

- [Data Layer](#data-layer)
  - [Authentication (`useAuth`)](#authentication-useauth)
  - [Pricing (`usePricing`)](#pricing-usepricing)
  - [Products (`useProducts`)](#products-useproducts)
- [UI Components](#ui-components)
  - [Button](#button)

---

## Data Layer

The Data Layer is located in `src/data` and manages the application state, API communication, and business logic. It exposes custom hooks that should be used within their respective providers.

### Authentication (`useAuth`)

Provides access to the current user's authentication state and methods to log in or log out.

**Usage:**

```tsx
import { useAuth } from "@/data/hooks/useAuth";

function UserProfile() {
  const { user, login, logout, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <button onClick={() => login({ email: "user@example.com", password: "..." })}>Log In</button>;
  }

  return (
    <div>
      <h1>Welcome, {user.name}</h1>
      <button onClick={logout}>Log Out</button>
    </div>
  );
}
```

**API Reference:**

| Property | Type | Description |
| :--- | :--- | :--- |
| `user` | `User \| null` | The current authenticated user object. |
| `isAuthenticated` | `boolean` | `true` if the user is logged in, otherwise `false`. |
| `login` | `(credentials: Credentials) => Promise<void>` | Authenticates the user with the given credentials. |
| `logout` | `() => Promise<void>` | Logs out the current user and clears session data. |

---

### Pricing (`usePricing`)

Manages pricing plans and subscription data.

**Usage:**

```tsx
import { usePricing } from "@/data/hooks/usePricing";

function PricingTable() {
  const { monthlyPlans, annualPlans, isLoading } = usePricing();

  if (isLoading) return <div>Loading plans...</div>;

  return (
    <div>
      {monthlyPlans.map(plan => (
        <div key={plan.id}>
          <h3>{plan.name}</h3>
          <p>{plan.price} {plan.currency}</p>
        </div>
      ))}
    </div>
  );
}
```

**API Reference:**

| Property | Type | Description |
| :--- | :--- | :--- |
| `monthlyPlans` | `PricingPlan[]` | List of available monthly subscription plans. |
| `annualPlans` | `PricingPlan[]` | List of available annual subscription plans. |
| `currentPlan` | `PricingPlan \| undefined` | The plan currently selected or active for the user. |
| `setCurrentPlan` | `(plan: PricingPlan) => void` | Updates the currently selected plan. |
| `isLoading` | `boolean` | Indicates if pricing data is being fetched. |

---

### Products (`useProducts`)

Provides access to the product catalog, shopping cart, and search functionality.

**Usage:**

```tsx
import { useProducts } from "@/data/hooks/useProducts";

function ProductList() {
  const { products, addToCart, search } = useProducts();

  return (
    <div>
      <input onChange={(e) => search(e.target.value)} placeholder="Search..." />
      <ul>
        {products.map(product => (
          <li key={product.id}>
            {product.name} - ${product.price}
            <button onClick={() => addToCart(product.id, 1)}>Add to Cart</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

**API Reference:**

| Property | Type | Description |
| :--- | :--- | :--- |
| `products` | `Product[]` | Full list of products available in the catalog. |
| `filteredProducts` | `Product[]` | List of products after applying search and filters. |
| `cart` | `ProductCart` | Current state of the shopping cart (items, total). |
| `search` | `(query: string) => void` | Updates the search query to filter products. |
| `addToCart` | `(id: string, qty: number) => void` | Adds a product to the cart. |
| `removeFromCart` | `(id: string) => void` | Removes a product from the cart. |
| `clearCart` | `() => void` | Removes all items from the cart. |
| `favorites` | `string[]` | List of product IDs marked as favorites. |

---

## UI Components

The UI Layer is located in `src/ui` and contains reusable components.

### Button

A versatile button component that supports various variants, sizes, and can act as a link.

**Import:**

```tsx
import { Button, ButtonDanger } from "@/ui/primitives/Button/Button";
```

**Usage Examples:**

```tsx
// Primary Button
<Button onClick={handleClick}>Click Me</Button>

// Secondary/Neutral Button
<Button variant="neutral">Cancel</Button>

// Link Button (renders as <a> tag)
<Button href="/dashboard" variant="subtle">Go to Dashboard</Button>

// Destructive Action
<ButtonDanger onClick={handleDelete}>Delete Account</ButtonDanger>
```

**Props (Button):**

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `variant` | `'primary' \| 'neutral' \| 'subtle'` | `'primary'` | Visual style of the button. |
| `size` | `'small' \| 'medium'` | `'medium'` | Size of the button. |
| `href` | `string` | `undefined` | If provided, renders as an anchor link. |
| `...props` | `ComponentProps` | - | Standard HTML button or anchor attributes. |

**Props (ButtonDanger):**

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `variant` | `'danger-primary' \| 'danger-subtle'` | `'danger-primary'` | Visual style for dangerous actions. |
| `size` | `'small' \| 'medium'` | `'medium'` | Size of the button. |

