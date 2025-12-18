# Arquitetura do Simple Design System (SDS)

Este documento descreve a arquitetura e organizacao do Simple Design System.

## Visao Geral

O SDS e uma biblioteca de componentes React construida sobre:

- **React 18** - Framework UI
- **React Aria Components** - Acessibilidade e comportamento
- **TypeScript** - Tipagem estatica
- **CSS Modules/CSS puro** - Estilizacao
- **Vite** - Build e desenvolvimento
- **Storybook** - Documentacao e desenvolvimento

## Estrutura de Diretorios

```
src/
├── ui/                      # Componentes de UI
│   ├── primitives/          # Componentes basicos atomicos
│   ├── layout/              # Componentes de layout
│   ├── compositions/        # Composicoes de componentes
│   ├── hooks/               # Hooks customizados de UI
│   ├── icons/               # Biblioteca de icones SVG
│   ├── images/              # Assets de imagem
│   └── utils/               # Componentes utilitarios
│
├── data/                    # Camada de dados
│   ├── contexts/            # React Contexts
│   ├── providers/           # Context Providers
│   ├── hooks/               # Hooks de dados
│   ├── services/            # Servicos mock
│   └── types/               # Definicoes de tipos
│
├── stories/                 # Storybook stories
│   ├── primitives/          # Stories de primitivos
│   ├── layout/              # Stories de layout
│   ├── compositions/        # Stories de composicoes
│   └── hooks/               # Stories de hooks
│
├── figma/                   # Figma Code Connect
│   ├── primitives/          # Conexoes de primitivos
│   ├── compositions/        # Conexoes de composicoes
│   └── icons/               # Conexoes de icones
│
├── examples/                # Exemplos de uso
│
├── theme.css                # Design tokens CSS
├── reset.css                # Reset CSS
├── responsive.css           # Estilos responsivos
└── icons.css                # Estilos de icones
```

## Camadas da Arquitetura

### 1. Primitives (Atomos)

Componentes basicos que nao podem ser reduzidos ainda mais:

```
primitives/
├── Accordion/
│   ├── Accordion.tsx        # Componente
│   └── accordion.css        # Estilos
├── Button/
├── Checkbox/
├── Dialog/
├── Input/
└── ... (outros primitivos)
```

**Caracteristicas:**
- Auto-contidos
- Estilizacao propria
- Baseados em React Aria Components
- Totalmente acessiveis
- Altamente reutilizaveis

**Exemplo de estrutura de componente:**

```tsx
// Button.tsx
import { clsx } from "clsx";
import { Button as RACButton } from "react-aria-components";
import "./button.css";

export type ButtonProps = {
  variant?: "primary" | "neutral" | "subtle";
  size?: "small" | "medium";
  // ... outras props
};

export const Button = React.forwardRef(function Button(
  { className, variant = "primary", size = "medium", ...props },
  ref
) {
  const classNames = clsx(
    className,
    "button",
    `button-size-${size}`,
    `button-variant-${variant}`
  );
  
  return <RACButton className={classNames} ref={ref} {...props} />;
});
```

### 2. Layout (Estrutura)

Componentes de layout para organizar conteudo:

```
layout/
├── Flex/           # Flexbox container
├── Grid/           # CSS Grid container
└── Section/        # Secoes de pagina
```

**Caracteristicas:**
- Sem logica de negocio
- Props de configuracao de layout
- Responsivos
- Integrados com design tokens

### 3. Compositions (Moleculas)

Combinacoes de primitivos para casos de uso especificos:

```
compositions/
├── Cards/          # Tipos de cards (Pricing, Product, etc.)
├── Forms/          # Layouts de formulario
├── Headers/        # Cabecalhos de pagina
├── Footers/        # Rodapes
└── Sections/       # Heroes, Panels
```

**Caracteristicas:**
- Combinam multiplos primitivos
- Casos de uso especificos
- Podem ter logica de apresentacao
- Props de alto nivel

### 4. Hooks

Hooks customizados divididos em duas categorias:

#### UI Hooks (`ui/hooks/`)

```tsx
// useMediaQuery - Deteccao de breakpoints
const { isMobile, isDesktop } = useMediaQuery();
```

#### Data Hooks (`data/hooks/`)

```tsx
// useAuth - Autenticacao
const { user, login, logout } = useAuth();

// usePricing - Planos de preco
const { plans, currentPlan } = usePricing();

// useProducts - Produtos e carrinho
const { products, cart, addToCart } = useProducts();
```

### 5. Data Layer

Camada de dados para gerenciamento de estado:

```
data/
├── contexts/           # Definicoes de Context
│   ├── AuthContext.tsx
│   ├── PricingContext.tsx
│   └── ProductsContext.tsx
│
├── providers/          # Provider implementations
│   ├── AllProviders.tsx
│   ├── AuthProvider.tsx
│   ├── PricingProvider.tsx
│   └── ProductsProvider.tsx
│
├── services/           # Mock APIs
│   ├── authService.ts
│   ├── pricingService.ts
│   └── productsService.ts
│
└── types/              # TypeScript types
    ├── auth.ts
    ├── pricing.ts
    └── products.ts
```

## Padroes de Design

### 1. Composicao de Props

Componentes usam composicao de tipos para props:

```tsx
// Props base + Props especificas
export type ButtonProps = AnchorOrButtonProps & {
  variant?: "primary" | "neutral" | "subtle";
  size?: "small" | "medium";
};
```

### 2. Forward Refs

Componentes interativos suportam refs:

```tsx
export const Button = React.forwardRef(function Button(
  props: ButtonProps,
  ref: React.ForwardedRef<HTMLElement>
) {
  // ...
});
```

### 3. CSS com clsx

Classes CSS sao compostas com `clsx`:

```tsx
const classNames = clsx(
  className,          // Classes externas
  "button",           // Classe base
  `button-size-${size}`,
  `button-variant-${variant}`,
  isDisabled && "button-disabled"
);
```

### 4. Design Tokens

Tokens sao definidos como variaveis CSS:

```css
/* theme.css */
:root {
  --sds-color-primary: #0066cc;
  --sds-size-space-400: 16px;
  --sds-size-radius-medium: 8px;
}
```

E usados nos componentes:

```css
/* button.css */
.button {
  background: var(--sds-color-primary);
  padding: var(--sds-size-space-400);
  border-radius: var(--sds-size-radius-medium);
}
```

### 5. Acessibilidade First

Todos os componentes sao baseados em React Aria:

```tsx
import { Button as RACButton } from "react-aria-components";

// React Aria fornece:
// - Navegacao por teclado
// - Roles ARIA corretos
// - Estados acessiveis
// - Focus management
```

## Path Aliases

O projeto usa aliases para imports limpos:

```typescript
// tsconfig.json
{
  "compilerOptions": {
    "paths": {
      "primitives": ["./src/ui/primitives"],
      "layout": ["./src/ui/layout"],
      "compositions": ["./src/ui/compositions"],
      "hooks": ["./src/ui/hooks"],
      "icons": ["./src/ui/icons"],
      "utils": ["./src/ui/utils"],
      "data": ["./src/data"]
    }
  }
}
```

Uso:

```tsx
import { Button, Text } from 'primitives';
import { Flex, Grid } from 'layout';
import { Card } from 'compositions';
import { useMediaQuery } from 'hooks';
import { useAuth } from 'data';
```

## Fluxo de Dados

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Services  │ ──▶ │  Providers  │ ──▶ │    Hooks    │
│ (Mock APIs) │     │  (Context)  │     │ (useAuth)   │
└─────────────┘     └─────────────┘     └──────┬──────┘
                                               │
                                               ▼
                                        ┌─────────────┐
                                        │ Components  │
                                        │ (UI Layer)  │
                                        └─────────────┘
```

### Exemplo de Fluxo:

1. **Service** busca/manipula dados:
```tsx
// authService.ts
const authService = {
  async login(credentials) {
    // Mock API call
    return { id: '1', name: 'User' };
  }
};
```

2. **Provider** gerencia estado:
```tsx
// AuthProvider.tsx
function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  
  const login = async (credentials) => {
    const userData = await authService.login(credentials);
    setUser(userData);
  };
  
  return (
    <AuthContext.Provider value={{ user, login }}>
      {children}
    </AuthContext.Provider>
  );
}
```

3. **Hook** expoe para componentes:
```tsx
// useAuth.ts
function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('...');
  return context;
}
```

4. **Component** consome:
```tsx
// LoginButton.tsx
function LoginButton() {
  const { login } = useAuth();
  return <Button onPress={() => login(credentials)}>Login</Button>;
}
```

## Responsividade

### Breakpoints

```tsx
const breakpoints = {
  mobile: 375,   // < 600px
  tablet: 600,   // 600px - 1023px
  desktop: 1024  // >= 1024px
};
```

### Hook useMediaQuery

```tsx
function ResponsiveComponent() {
  const { isMobile, isTablet, isDesktop } = useMediaQuery();
  
  return (
    <Flex direction={isMobile ? 'column' : 'row'}>
      {isDesktop && <Sidebar />}
      <Content />
    </Flex>
  );
}
```

### CSS Responsivo

```css
/* responsive.css */
@media (max-width: 599px) {
  .hide-mobile { display: none; }
}

@media (min-width: 600px) and (max-width: 1023px) {
  .hide-tablet { display: none; }
}

@media (min-width: 1024px) {
  .hide-desktop { display: none; }
}
```

## Integracao com Figma

### Code Connect

Os arquivos em `src/figma/` conectam componentes ao Figma:

```tsx
// figma/primitives/Button.figma.tsx
import figma from "@figma/code-connect";
import { Button } from "primitives";

figma.connect(Button, "<FIGMA_BUTTON>", {
  props: {
    variant: figma.enum("Variant", {
      Primary: "primary",
      Secondary: "neutral",
    }),
    size: figma.enum("Size", {
      Small: "small",
      Medium: "medium",
    }),
  },
  example: (props) => <Button {...props}>Button</Button>,
});
```

### Scripts de Sincronizacao

```bash
# Sincronizar icones do Figma
npm run script:icons

# Sincronizar tokens de design
npm run script:tokens

# Publicar Code Connect
npx figma connect publish
```

## Testes

### Storybook Stories

Cada componente tem uma story:

```tsx
// Button.stories.tsx
import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "primitives";

const meta: Meta<typeof Button> = {
  component: Button,
  title: "Primitives/Button",
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: {
    children: "Button",
    variant: "primary",
  },
};

export const Secondary: Story = {
  args: {
    children: "Button",
    variant: "neutral",
  },
};
```

## Build e Deploy

### Scripts Disponiveis

```bash
# Desenvolvimento
npm run app:dev        # Vite dev server
npm run storybook      # Storybook dev

# Build
npm run app:build      # Build da app
npm run storybook:build # Build do Storybook
npm run build          # Build de ambos

# Lint
npm run app:lint       # ESLint
```

### Configuracao Vite

```typescript
// vite.config.ts
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      primitives: "/src/ui/primitives",
      layout: "/src/ui/layout",
      // ... outros aliases
    },
  },
});
```

## Boas Praticas

### 1. Componentes

- Use `React.forwardRef` para componentes interativos
- Sempre inclua `className` nas props
- Use tipos estritos para variantes
- Baseie em React Aria para acessibilidade

### 2. Estilizacao

- Use design tokens sempre que possivel
- Evite estilos inline
- Prefira composicao de classes com `clsx`
- Mantenha CSS colocado com componente

### 3. Props

- Documente props com JSDoc quando necessario
- Use defaults sensatos
- Prefira enums a booleans para variantes
- Exporte tipos de props

### 4. Acessibilidade

- Sempre inclua `aria-label` em botoes de icone
- Use roles semanticos corretos
- Teste navegacao por teclado
- Mantenha contraste de cor adequado

## Extensibilidade

### Adicionando Novo Primitivo

1. Crie pasta em `primitives/`:
```
primitives/NewComponent/
├── NewComponent.tsx
└── newComponent.css
```

2. Exporte em `primitives/index.ts`:
```tsx
export * from "./NewComponent/NewComponent";
```

3. Adicione story em `stories/primitives/`:
```tsx
// NewComponent.stories.tsx
```

4. Adicione Code Connect em `figma/primitives/`:
```tsx
// NewComponent.figma.tsx
```

### Adicionando Nova Composicao

Siga o mesmo padrao em `compositions/`.

### Adicionando Novo Hook

1. Crie em `hooks/`:
```tsx
// useMyHook.tsx
export function useMyHook() { ... }
```

2. Exporte em `hooks/index.ts`:
```tsx
export * from "./useMyHook";
```

---

Para mais informacoes, consulte:
- [Documentacao da API](./API.md)
- [Exemplos](./EXAMPLES.md)
- [Guia de Inicio](./GETTING_STARTED.md)
