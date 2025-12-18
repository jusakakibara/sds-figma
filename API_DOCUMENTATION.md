# Documentação da API - Simple Design System (SDS)

Esta documentação fornece uma referência completa para todas as APIs públicas, componentes e funções do Simple Design System.

## Índice

- [Visão Geral](#visão-geral)
- [Instalação e Configuração](#instalação-e-configuração)
- [Componentes Primitivos](#componentes-primitivos)
- [Componentes de Layout](#componentes-de-layout)
- [Componentes de Composição](#componentes-de-composição)
- [Hooks](#hooks)
- [Providers e Contextos](#providers-e-contextos)
- [Tipos TypeScript](#tipos-typescript)
- [Utilitários](#utilitários)

---

## Visão Geral

O Simple Design System (SDS) é um sistema de design baseado em React que utiliza React Aria Components para acessibilidade e integração com Figma através do Code Connect. O sistema é composto por:

- **Componentes Primitivos**: Componentes básicos reutilizáveis (botões, inputs, diálogos, etc.)
- **Componentes de Layout**: Componentes para estruturação de páginas (Flex, Grid, Section)
- **Componentes de Composição**: Componentes complexos construídos a partir de primitivos
- **Hooks**: Hooks customizados para funcionalidades comuns
- **Providers**: Contextos React para gerenciamento de estado global

---

## Instalação e Configuração

### Configuração Básica

```tsx
import { AllProviders } from "data/providers";

function App() {
  return (
    <AllProviders>
      <YourApplication />
    </AllProviders>
  );
}
```

### Importação de Componentes

```tsx
// Componentes primitivos
import { Button, Input, Dialog } from "primitives";

// Componentes de layout
import { Flex, Grid, Section } from "layout";

// Hooks
import { useMediaQuery } from "hooks";
import { useAuth, useProducts, usePricing } from "data/hooks";
```

---

## Componentes Primitivos

### Button

Componente de botão que pode ser renderizado como `<button>` ou `<a>` dependendo das props fornecidas.

#### Props

```typescript
type ButtonProps = {
  variant?: "primary" | "neutral" | "subtle";
  size?: "small" | "medium";
  type?: "button" | "submit" | "reset";
  href?: string; // Se fornecido, renderiza como <a>
  children?: React.ReactNode;
  className?: string;
  onPress?: () => void;
  // ... outras props padrão de HTML button/anchor
};
```

#### Exemplos

```tsx
// Botão primário padrão
<Button variant="primary" onPress={() => console.log("Clicado")}>
  Clique aqui
</Button>

// Botão como link
<Button href="/pagina" variant="neutral">
  Ir para página
</Button>

// Botão pequeno
<Button size="small" variant="subtle">
  Ação secundária
</Button>
```

### ButtonDanger

Variante de botão para ações destrutivas.

#### Props

```typescript
type ButtonDangerProps = {
  variant?: "danger-primary" | "danger-subtle";
  size?: "small" | "medium";
  // ... outras props do Button
};
```

#### Exemplo

```tsx
<ButtonDanger variant="danger-primary" onPress={handleDelete}>
  Excluir
</ButtonDanger>
```

### ButtonGroup

Agrupa múltiplos botões com alinhamento controlado.

#### Props

```typescript
type ButtonGroupProps = {
  align?: "start" | "end" | "center" | "justify" | "stack";
  children?: React.ReactNode;
  className?: string;
};
```

#### Exemplo

```tsx
<ButtonGroup align="center">
  <Button variant="primary">Salvar</Button>
  <Button variant="neutral">Cancelar</Button>
</ButtonGroup>
```

---

### Input

Componente de campo de entrada de texto.

#### InputField

Componente completo com label, descrição e tratamento de erros.

```typescript
type InputFieldProps = {
  label?: string;
  description?: string;
  errorMessage?: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  isRequired?: boolean;
  isDisabled?: boolean;
  className?: string;
};
```

#### Input

Componente básico de input (sem label/descrição).

```typescript
type InputProps = {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
  // ... outras props padrão de HTML input
};
```

#### Exemplos

```tsx
// Campo completo
<InputField
  label="Email"
  description="Digite seu endereço de email"
  placeholder="email@exemplo.com"
  errorMessage={errors.email}
  isRequired
/>

// Input básico
<Input placeholder="Digite algo..." />
```

---

### Text

Componentes de texto tipográficos com diferentes hierarquias e estilos.

#### Componentes Disponíveis

- `Text` - Texto de corpo padrão
- `TextSmall` - Texto pequeno
- `TextSmallStrong` - Texto pequeno em negrito
- `TextStrong` - Texto em negrito
- `TextEmphasis` - Texto com ênfase (itálico)
- `TextLink` - Link de texto
- `TextCode` - Código inline
- `TextInput` - Texto de input
- `TextTitleHero` - Título hero (H1)
- `TextTitlePage` - Título de página (H2)
- `TextSubtitle` - Subtítulo
- `TextHeading` - Cabeçalho (H3)
- `TextSubheading` - Subcabeçalho
- `TextPrice` - Exibição de preço formatado
- `TextList` - Lista de texto
- `TextListItem` - Item de lista
- `TextLinkList` - Lista de links
- `TextContentHeading` - Cabeçalho de conteúdo com subcabeçalho
- `TextContentTitle` - Título de conteúdo com subtítulo

#### Props Comuns

```typescript
type TextProps = {
  elementType?: string; // Elemento HTML a ser usado
  lineHeight?: "body" | "single";
  lineClamp?: number; // Limita número de linhas
  className?: string;
  children?: React.ReactNode;
};
```

#### Exemplos

```tsx
// Título hero
<TextTitleHero>Bem-vindo ao SDS</TextTitleHero>

// Texto com truncamento
<Text lineClamp={3}>
  Este é um texto longo que será truncado após 3 linhas...
</Text>

// Preço formatado
<TextPrice currency="R$" price="99,90" label="por mês" size="large" />

// Lista de texto
<TextList title="Recursos">
  <TextListItem>Recurso 1</TextListItem>
  <TextListItem>Recurso 2</TextListItem>
</TextList>

// Cabeçalho de conteúdo
<TextContentHeading
  heading="Título Principal"
  subheading="Subtítulo explicativo"
  align="center"
/>
```

---

### Dialog

Sistema de diálogos modais e não-modais.

#### Componentes

- `Dialog` - Container do diálogo
- `DialogModal` - Overlay modal
- `DialogTrigger` - Trigger para abrir diálogo
- `DialogButton` - Botão que abre diálogo
- `DialogClose` - Botão de fechar
- `DialogTitle` - Título do diálogo
- `DialogDescription` - Descrição do diálogo
- `DialogBody` - Corpo do diálogo

#### Props

```typescript
type DialogProps = {
  type?: "sheet" | "card";
  className?: string;
  children?: React.ReactNode;
};

type DialogButtonProps = {
  label: string;
  variant?: ButtonProps["variant"];
  icon?: React.ReactNode;
  children?: React.ReactNode; // Conteúdo do diálogo
};

type DialogBodyProps = {
  bleed?: boolean; // Remove padding
  className?: string;
  children?: React.ReactNode;
};
```

#### Exemplos

```tsx
// Diálogo simples com botão
<DialogButton label="Abrir Diálogo" variant="primary">
  <Dialog>
    <DialogTitle>Título do Diálogo</DialogTitle>
    <DialogDescription>
      Esta é a descrição do diálogo.
    </DialogDescription>
    <DialogBody>
      <p>Conteúdo do diálogo aqui.</p>
    </DialogBody>
  </Dialog>
</DialogButton>

// Diálogo customizado
<DialogTrigger>
  <Button>Abrir</Button>
  <DialogModal isDismissable>
    <Dialog type="sheet">
      <DialogTitle>Configurações</DialogTitle>
      <DialogBody bleed>
        {/* Conteúdo sem padding */}
      </DialogBody>
      <DialogClose onPress={handleClose} />
    </Dialog>
  </DialogModal>
</DialogTrigger>
```

---

### Select

Componente de seleção dropdown.

#### Componentes

- `Select` - Container do select
- `SelectField` - Campo completo com label/descrição
- `SelectItem` - Item da lista de seleção

#### Props

```typescript
type SelectFieldProps<T> = {
  label?: string;
  description?: string;
  errorMessage?: string;
  items?: Iterable<T>;
  children: React.ReactNode | ((item: T) => React.ReactNode);
  selectedKey?: React.Key;
  onSelectionChange?: (key: React.Key) => void;
  isRequired?: boolean;
  isDisabled?: boolean;
  className?: string;
};

type SelectItemProps = {
  id: React.Key;
  children?: React.ReactNode;
  className?: string;
};
```

#### Exemplo

```tsx
const options = [
  { id: "1", name: "Opção 1" },
  { id: "2", name: "Opção 2" },
  { id: "3", name: "Opção 3" },
];

<SelectField
  label="Selecione uma opção"
  description="Escolha uma das opções disponíveis"
  items={options}
  selectedKey={selected}
  onSelectionChange={setSelected}
>
  {(item) => <SelectItem id={item.id}>{item.name}</SelectItem>}
</SelectField>
```

---

### Checkbox

Componente de checkbox.

#### Componentes

- `Checkbox` - Checkbox visual
- `CheckboxField` - Campo completo com label
- `CheckboxGroup` - Grupo de checkboxes

#### Props

```typescript
type CheckboxFieldProps = {
  label?: string;
  description?: string;
  errorMessage?: string;
  isSelected?: boolean;
  onChange?: (isSelected: boolean) => void;
  isIndeterminate?: boolean;
  isDisabled?: boolean;
  children?: React.ReactNode;
  className?: string;
};

type CheckboxGroupProps = {
  label?: string;
  description?: string;
  errorMessage?: string;
  value?: string[];
  onChange?: (value: string[]) => void;
  children?: React.ReactNode;
  className?: string;
};
```

#### Exemplos

```tsx
// Checkbox simples
<CheckboxField
  label="Aceito os termos"
  description="Você precisa aceitar para continuar"
  isSelected={accepted}
  onChange={setAccepted}
/>

// Grupo de checkboxes
<CheckboxGroup
  label="Interesses"
  value={interests}
  onChange={setInterests}
>
  <CheckboxField value="tech">Tecnologia</CheckboxField>
  <CheckboxField value="design">Design</CheckboxField>
  <CheckboxField value="business">Negócios</CheckboxField>
</CheckboxGroup>
```

---

### Outros Componentes Primitivos

#### Accordion

Componente de acordeão expansível/colapsável.

```typescript
type AccordionProps = {
  children?: React.ReactNode;
  className?: string;
  // ... outras props do DisclosureGroup do React Aria
};

type AccordionItemProps = {
  title: string;
  isExpanded?: boolean;
  isDisabled?: boolean;
  children?: React.ReactNode;
  className?: string;
  // ... outras props do Disclosure do React Aria
};
```

```tsx
import { Accordion, AccordionItem } from "primitives";

<Accordion>
  <AccordionItem title="Seção 1">
    Conteúdo da seção 1
  </AccordionItem>
  <AccordionItem title="Seção 2">
    Conteúdo da seção 2
  </AccordionItem>
</Accordion>
```

#### Avatar

```tsx
import { Avatar } from "primitives";

<Avatar src="/avatar.jpg" alt="Nome do usuário" />
```

#### IconButton

```tsx
import { IconButton } from "primitives";
import { IconSettings } from "icons";

<IconButton variant="subtle" size="small" aria-label="Configurações">
  <IconSettings />
</IconButton>
```

#### Link

```tsx
import { Link } from "primitives";

<Link href="/pagina">Ir para página</Link>
```

#### Menu

```tsx
import { Menu, MenuItem, MenuTrigger } from "primitives";

<MenuTrigger>
  <Button>Menu</Button>
  <Menu>
    <MenuItem id="1">Item 1</MenuItem>
    <MenuItem id="2">Item 2</MenuItem>
  </Menu>
</MenuTrigger>
```

#### Navigation

```tsx
import { Navigation, NavItem } from "primitives";

<Navigation>
  <NavItem href="/home">Home</NavItem>
  <NavItem href="/about">Sobre</NavItem>
</Navigation>
```

#### Notification

```tsx
import { Notification } from "primitives";

<Notification variant="success" title="Sucesso!" description="Operação realizada com sucesso." />
```

#### Pagination

```tsx
import { Pagination, PaginationButton } from "primitives";

<Pagination
  currentPage={currentPage}
  totalPages={10}
  onPageChange={setCurrentPage}
/>
```

#### Radio

Componente de seleção única (radio button).

```typescript
type RadioGroupProps = {
  label?: string;
  description?: string;
  errorMessage?: string;
  value?: string;
  onChange?: (value: string) => void;
  isRequired?: boolean;
  isDisabled?: boolean;
  children?: React.ReactNode;
  className?: string;
};

type RadioFieldProps = {
  label?: string;
  description?: string;
  errorMessage?: string;
  value: string;
  isDisabled?: boolean;
  children?: React.ReactNode;
  className?: string;
};
```

```tsx
import { RadioGroup, RadioField } from "primitives";

<RadioGroup
  label="Escolha uma opção"
  value={selected}
  onChange={setSelected}
>
  <RadioField value="option1">Opção 1</RadioField>
  <RadioField value="option2">Opção 2</RadioField>
  <RadioField value="option3">Opção 3</RadioField>
</RadioGroup>
```

#### Search

```tsx
import { SearchField } from "primitives";

<SearchField
  label="Buscar"
  placeholder="Digite sua busca..."
  value={query}
  onChange={setQuery}
/>
```

#### Slider

```tsx
import { Slider, SliderOutput, SliderTrack, SliderThumb } from "primitives";

<Slider
  label="Volume"
  minValue={0}
  maxValue={100}
  defaultValue={50}
  onChange={handleChange}
>
  <SliderOutput />
  <SliderTrack>
    <SliderThumb />
  </SliderTrack>
</Slider>
```

#### Switch

Componente de interruptor (toggle).

```typescript
type SwitchFieldProps = {
  label?: string;
  description?: string;
  errorMessage?: string;
  isSelected?: boolean;
  onChange?: (isSelected: boolean) => void;
  isDisabled?: boolean;
  children?: React.ReactNode;
  className?: string;
};

type SwitchGroupProps = {
  children?: React.ReactNode;
  className?: string;
};
```

```tsx
import { SwitchField, SwitchGroup } from "primitives";

// Switch simples
<SwitchField
  label="Notificações"
  description="Receber notificações por email"
  isSelected={enabled}
  onChange={setEnabled}
/>

// Grupo de switches
<SwitchGroup>
  <SwitchField label="Email" isSelected={emailEnabled} onChange={setEmailEnabled} />
  <SwitchField label="SMS" isSelected={smsEnabled} onChange={setSmsEnabled} />
</SwitchGroup>
```

#### Tab

```tsx
import { Tabs, TabList, Tab, TabPanel } from "primitives";

<Tabs selectedKey={selectedTab} onSelectionChange={setSelectedTab}>
  <TabList>
    <Tab id="tab1">Aba 1</Tab>
    <Tab id="tab2">Aba 2</Tab>
  </TabList>
  <TabPanel id="tab1">Conteúdo 1</TabPanel>
  <TabPanel id="tab2">Conteúdo 2</TabPanel>
</Tabs>
```

#### Table

```tsx
import { Table, TableHeader, TableBody, Row, Column } from "primitives";

<Table>
  <TableHeader>
    <Row>
      <Column>Nome</Column>
      <Column>Email</Column>
    </Row>
  </TableHeader>
  <TableBody>
    <Row>
      <Column>João</Column>
      <Column>joao@exemplo.com</Column>
    </Row>
  </TableBody>
</Table>
```

#### Tag

```tsx
import { Tag } from "primitives";

<Tag>Etiqueta</Tag>
```

#### Textarea

```tsx
import { TextareaField } from "primitives";

<TextareaField
  label="Mensagem"
  placeholder="Digite sua mensagem..."
  value={message}
  onChange={setMessage}
/>
```

#### Tooltip

```tsx
import { Tooltip, TooltipTrigger } from "primitives";

<TooltipTrigger>
  <Button>Hover me</Button>
  <Tooltip>Informação adicional</Tooltip>
</TooltipTrigger>
```

---

## Componentes de Layout

### Flex

Componente flexbox para layouts flexíveis.

#### Props

```typescript
type FlexProps = {
  direction?: "row" | "row-reverse" | "column" | "column-reverse";
  alignPrimary?: "start" | "end" | "center" | "stretch" | "space-between";
  alignSecondary?: "start" | "end" | "center" | "stretch" | "space-between";
  gap?: "100" | "200" | "300" | "400" | "600" | "800" | "1200" | "1600";
  type?: "quarter" | "third" | "half" | "auto";
  container?: boolean;
  wrap?: boolean;
  className?: string;
  children?: React.ReactNode;
};

type FlexItemProps = {
  size?: "full" | "major" | "minor" | "half" | "fill";
  className?: string;
  children?: React.ReactNode;
};
```

#### Exemplos

```tsx
// Layout horizontal
<Flex direction="row" gap="400" alignPrimary="center">
  <FlexItem size="fill">
    <Button>Botão 1</Button>
  </FlexItem>
  <FlexItem size="auto">
    <Button>Botão 2</Button>
  </FlexItem>
</Flex>

// Layout vertical com container
<Flex
  direction="column"
  container
  gap="600"
  alignPrimary="stretch"
>
  <div>Item 1</div>
  <div>Item 2</div>
</Flex>
```

---

### Grid

Componente CSS Grid para layouts em grade.

#### Props

```typescript
type GridProps = {
  columns?: string; // CSS grid-template-columns
  rows?: string; // CSS grid-template-rows
  gap?: "100" | "200" | "300" | "400" | "600" | "800" | "1200" | "1600";
  columnGap?: "100" | "200" | "300" | "400" | "600" | "800" | "1200" | "1600";
  rowGap?: "100" | "200" | "300" | "400" | "600" | "800" | "1200" | "1600";
  flow?: "row" | "column" | "row dense" | "column dense";
  container?: boolean;
  justifyItems?: "start" | "end" | "center" | "stretch";
  alignItems?: "start" | "end" | "center" | "stretch";
  className?: string;
  children?: React.ReactNode;
};

type GridItemProps = {
  column?: string; // CSS grid-column
  row?: string; // CSS grid-row
  area?: string; // CSS grid-area
  className?: string;
  children?: React.ReactNode;
};
```

#### Exemplos

```tsx
// Grid responsivo
<Grid
  columns="repeat(auto-fit, minmax(250px, 1fr))"
  gap="400"
  container
>
  <GridItem>Item 1</GridItem>
  <GridItem>Item 2</GridItem>
  <GridItem>Item 3</GridItem>
</Grid>

// Grid com áreas nomeadas
<Grid
  columns="200px 1fr 200px"
  rows="auto 1fr auto"
  gap="400"
>
  <GridItem area="header">Header</GridItem>
  <GridItem area="sidebar">Sidebar</GridItem>
  <GridItem area="main">Main</GridItem>
  <GridItem area="footer">Footer</GridItem>
</Grid>
```

---

### Section

Componente de seção com variantes de estilo e padding.

#### Props

```typescript
type SectionProps = {
  elementType?: "section" | "header" | "footer";
  padding?: "600" | "800" | "1200" | "1600" | "4000";
  paddingTop?: "600" | "800" | "1200" | "1600" | "4000";
  paddingBottom?: "600" | "800" | "1200" | "1600" | "4000";
  variant?: "brand" | "neutral" | "stroke" | "subtle" | "image";
  src?: string; // Obrigatório se variant="image"
  className?: string;
  children?: React.ReactNode;
};
```

#### Exemplos

```tsx
// Seção padrão
<Section variant="subtle" padding="800">
  <TextTitlePage>Título da Seção</TextTitlePage>
  <Text>Conteúdo da seção...</Text>
</Section>

// Seção com imagem de fundo
<Section variant="image" src="/background.jpg" padding="1200">
  <TextTitleHero>Hero Section</TextTitleHero>
</Section>

// Header customizado
<Section elementType="header" variant="brand" padding="600">
  <Navigation>...</Navigation>
</Section>
```

---

## Componentes de Composição

Os componentes de composição são exemplos de como combinar primitivos para criar layouts complexos. Eles estão localizados em `src/ui/compositions/` e incluem:

- `Cards` - Componentes de card
- `Footers` - Rodapés
- `Forms` - Formulários
- `Headers` - Cabeçalhos
- `Heroes` - Seções hero
- `Panels` - Painéis

Estes componentes servem principalmente como exemplos e referências. Consulte os arquivos fonte para ver implementações específicas.

---

## Hooks

### useMediaQuery

Hook para detectar breakpoints de tela responsivos.

#### Retorno

```typescript
type MediaQueryResult = {
  isMobile: boolean; // max-width: 599px
  isTablet: boolean; // 600px - 1023px
  isDesktop: boolean; // min-width: 1024px
  isTabletUp: boolean; // min-width: 600px
  isTabletDown: boolean; // max-width: 1023px
};
```

#### Exemplo

```tsx
import { useMediaQuery } from "hooks";

function ResponsiveComponent() {
  const { isMobile, isDesktop } = useMediaQuery();

  return (
    <div>
      {isMobile ? (
        <Text>Versão Mobile</Text>
      ) : isDesktop ? (
        <Text>Versão Desktop</Text>
      ) : (
        <Text>Versão Tablet</Text>
      )}
    </div>
  );
}
```

### useCustomMediaQuery

Hook para criar media queries customizadas.

#### Parâmetros

```typescript
function useCustomMediaQuery(mediaQuery: string): boolean;
```

#### Exemplo

```tsx
import { useCustomMediaQuery } from "hooks";

function CustomComponent() {
  const isLargeScreen = useCustomMediaQuery("(min-width: 1440px)");

  return isLargeScreen ? <LargeLayout /> : <StandardLayout />;
}
```

---

## Providers e Contextos

### AllProviders

Provider combinado que inclui todos os providers do SDS.

#### Uso

```tsx
import { AllProviders } from "data/providers";

function App() {
  return (
    <AllProviders>
      <YourApp />
    </AllProviders>
  );
}
```

Inclui:
- `AuthProvider`
- `PricingProvider`
- `ProductsProvider`

---

### AuthProvider

Provider para gerenciamento de autenticação.

#### Uso

```tsx
import { AuthProvider } from "data/providers";

function App() {
  return (
    <AuthProvider>
      <YourApp />
    </AuthProvider>
  );
}
```

#### useAuth Hook

```typescript
type AuthContextType = {
  user: User | null;
  isLoading: boolean;
  error: Error | null;
  login: (credentials: Credentials) => Promise<void>;
  logout: () => void;
  clearError: () => void;
};
```

#### Exemplo

```tsx
import { useAuth } from "data/hooks";

function LoginForm() {
  const { login, isLoading, error } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login({
        email: "user@example.com",
        password: "password",
      });
    } catch (err) {
      console.error("Erro no login:", err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Campos do formulário */}
      {error && <Text>{error.message}</Text>}
      <Button type="submit" isDisabled={isLoading}>
        {isLoading ? "Entrando..." : "Entrar"}
      </Button>
    </form>
  );
}
```

---

### ProductsProvider

Provider para gerenciamento de produtos e carrinho de compras.

#### Uso

```tsx
import { ProductsProvider } from "data/providers";

function App() {
  return (
    <ProductsProvider>
      <EcommerceApp />
    </ProductsProvider>
  );
}
```

#### useProducts Hook

```typescript
type ProductsContextType = {
  products: Product[];
  filteredProducts: Product[];
  searchParams: SearchParams;
  cart: ProductCart;
  favorites: string[];
  recentlyViewed: string[];
  isLoading: boolean;
  error: Error | null;
  search: (query: string) => void;
  setFilters: (filters: ProductFilter) => void;
  setSort: (sort: ProductSort) => void;
  setPage: (page: number) => void;
  addToCart: (productId: string, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  addToFavorites: (productId: string) => void;
  removeFromFavorites: (productId: string) => void;
  addToRecentlyViewed: (productId: string) => void;
  clearError: () => void;
};
```

#### Exemplo

```tsx
import { useProducts } from "data/hooks";

function ProductList() {
  const {
    filteredProducts,
    search,
    setFilters,
    addToCart,
    isLoading,
  } = useProducts();

  return (
    <div>
      <SearchField
        label="Buscar produtos"
        onChange={(value) => search(value)}
      />
      {isLoading ? (
        <Text>Carregando...</Text>
      ) : (
        <Grid columns="repeat(auto-fill, minmax(250px, 1fr))" gap="400">
          {filteredProducts.map((product) => (
            <Card key={product.id}>
              <TextHeading>{product.name}</TextHeading>
              <TextPrice
                currency={product.currency}
                price={product.price.toString()}
              />
              <Button onPress={() => addToCart(product.id)}>
                Adicionar ao carrinho
              </Button>
            </Card>
          ))}
        </Grid>
      )}
    </div>
  );
}
```

---

### PricingProvider

Provider para gerenciamento de planos de preços.

#### Uso

```tsx
import { PricingProvider } from "data/providers";

function App() {
  return (
    <PricingProvider>
      <SubscriptionApp />
    </PricingProvider>
  );
}
```

#### usePricing Hook

```typescript
type PricingContextType = {
  monthlyPlans: PricingPlan[];
  annualPlans: PricingPlan[];
  currentPlan?: PricingPlan;
  isLoading: boolean;
  setCurrentPlan: (plan: PricingPlan) => void;
};
```

#### Exemplo

```tsx
import { usePricing } from "data/hooks";

function PricingPage() {
  const { monthlyPlans, setCurrentPlan } = usePricing();

  return (
    <Grid columns="repeat(3, 1fr)" gap="600">
      {monthlyPlans.map((plan) => (
        <Card key={plan.id}>
          <TextHeading>{plan.name}</TextHeading>
          <TextPrice
            currency={plan.currency}
            price={plan.price.toString()}
            label={`/${plan.interval}`}
          />
          <Button onPress={() => setCurrentPlan(plan)}>
            Escolher Plano
          </Button>
        </Card>
      ))}
    </Grid>
  );
}
```

---

## Tipos TypeScript

### Auth Types

```typescript
type User = {
  name: string;
  avatar?: string;
  username?: string;
  email?: string;
  id?: string;
};

type Credentials = {
  email: string;
  password: string;
};

type AuthContextType = {
  user: User | null;
  isLoading: boolean;
  error: Error | null;
  login: (credentials: Credentials) => Promise<void>;
  logout: () => void;
  clearError: () => void;
};
```

### Product Types

```typescript
type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  rating: number;
  imageUrl: string;
  category: string;
  inStock: boolean;
  tags?: string[];
};

type ProductFilter = {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  inStock?: boolean;
  tags?: string[];
};

type ProductSort = "name" | "price" | "rating" | "newest";

type ProductCartItem = {
  product: Product;
  quantity: number;
};

type ProductCart = {
  items: ProductCartItem[];
  total: number;
  currency: string;
};

type SearchParams = {
  query: string;
  filters: ProductFilter;
  sort: ProductSort;
  page: number;
  limit: number;
};
```

### Pricing Types

```typescript
type PricingInterval = "month" | "year";

type PricingPlan = {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  interval: PricingInterval;
  features: string[];
  popular?: boolean;
  sku: string;
};
```

---

## Ícones

O SDS inclui uma biblioteca completa de ícones baseada em Feather Icons. Todos os ícones são componentes React que podem ser importados individualmente.

### Importação

```tsx
import { IconHome, IconUser, IconSettings } from "icons";
```

### Uso

```tsx
// Ícone simples
<IconHome />

// Ícone com tamanho customizado
<IconSettings size={24} />

// Ícone em botão
<IconButton aria-label="Configurações">
  <IconSettings />
</IconButton>
```

### Props Comuns

Todos os ícones aceitam as seguintes props:

```typescript
type IconProps = {
  size?: number | string; // Tamanho do ícone (padrão: 24)
  className?: string;
  // ... outras props padrão de SVG
};
```

### Ícones Disponíveis

O SDS inclui mais de 280 ícones. Alguns exemplos:

- **Navegação**: `IconHome`, `IconArrowLeft`, `IconArrowRight`, `IconChevronDown`, `IconChevronUp`
- **Ações**: `IconPlus`, `IconMinus`, `IconEdit`, `IconDelete`, `IconSave`, `IconDownload`
- **Interface**: `IconMenu`, `IconSearch`, `IconFilter`, `IconSettings`, `IconBell`
- **Status**: `IconCheck`, `IconX`, `IconAlertCircle`, `IconInfo`, `IconHelpCircle`
- **Mídia**: `IconPlay`, `IconPause`, `IconVolume`, `IconImage`, `IconVideo`
- **Social**: `IconGithub`, `IconTwitter`, `IconFacebook`, `IconInstagram`, `IconLinkedin`
- **E-commerce**: `IconShoppingCart`, `IconShoppingBag`, `IconCreditCard`, `IconTag`
- **Comunicação**: `IconMail`, `IconMessageCircle`, `IconPhone`, `IconSend`
- **Arquivos**: `IconFile`, `IconFolder`, `IconImage`, `IconFileText`
- **E muito mais...**

Para ver a lista completa de ícones disponíveis, consulte `src/ui/icons/index.ts` ou explore os componentes no Storybook.

### Exemplo Completo

```tsx
import { IconButton } from "primitives";
import { IconSettings, IconBell, IconUser } from "icons";

function HeaderActions() {
  return (
    <Flex direction="row" gap="200">
      <IconButton aria-label="Notificações">
        <IconBell />
      </IconButton>
      <IconButton aria-label="Configurações">
        <IconSettings />
      </IconButton>
      <IconButton aria-label="Perfil">
        <IconUser />
      </IconButton>
    </Flex>
  );
}
```

---

## Utilitários

### AnchorOrButton

Utilitário que renderiza um componente como `<a>` ou `<button>` baseado nas props.

```typescript
type AnchorOrButtonProps = (
  | ButtonProps
  | LinkProps
) & {
  children?: React.ReactNode;
  href?: string;
};
```

Este utilitário é usado internamente por componentes como `Button` para determinar o tipo de elemento a ser renderizado.

---

## Serviços

### authService

Serviço de autenticação mock (para desenvolvimento).

```typescript
const authService = {
  login: (credentials: Credentials) => Promise<User>;
  logout: () => Promise<void>;
  isAuthenticated: () => boolean;
  getCurrentUser: () => User | null;
  storeUser: (user: User) => void;
};
```

**Nota**: Este é um serviço mock para desenvolvimento. Em produção, substitua por uma implementação real que se comunique com sua API de autenticação.

---

## Padrões de Uso

### Formulários

```tsx
function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  return (
    <form>
      <InputField
        label="Nome"
        value={formData.name}
        onChange={(value) => setFormData({ ...formData, name: value })}
        isRequired
      />
      <InputField
        label="Email"
        type="email"
        value={formData.email}
        onChange={(value) => setFormData({ ...formData, email: value })}
        isRequired
      />
      <TextareaField
        label="Mensagem"
        value={formData.message}
        onChange={(value) => setFormData({ ...formData, message: value })}
        isRequired
      />
      <ButtonGroup align="end">
        <Button variant="neutral">Cancelar</Button>
        <Button variant="primary" type="submit">
          Enviar
        </Button>
      </ButtonGroup>
    </form>
  );
}
```

### Layouts Responsivos

```tsx
function ResponsiveLayout() {
  const { isMobile, isDesktop } = useMediaQuery();

  return (
    <Section padding="800">
      <Flex
        direction={isMobile ? "column" : "row"}
        gap="600"
        container
      >
        <FlexItem size={isMobile ? "full" : "third"}>
          <Sidebar />
        </FlexItem>
        <FlexItem size={isMobile ? "full" : "fill"}>
          <MainContent />
        </FlexItem>
      </Flex>
    </Section>
  );
}
```

### Tratamento de Erros

```tsx
function ErrorHandlingExample() {
  const { login, error, clearError } = useAuth();

  useEffect(() => {
    if (error) {
      // Exibir notificação de erro
      console.error("Erro de autenticação:", error);
    }
  }, [error]);

  return (
    <div>
      {error && (
        <Notification variant="error" title="Erro" description={error.message}>
          <Button onPress={clearError}>Fechar</Button>
        </Notification>
      )}
      {/* Resto do componente */}
    </div>
  );
}
```

---

## Acessibilidade

Todos os componentes do SDS são construídos sobre React Aria Components, garantindo:

- Suporte completo a leitores de tela
- Navegação por teclado
- Gerenciamento de foco
- ARIA attributes apropriados
- Conformidade com WCAG 2.1

### Boas Práticas

1. **Sempre forneça labels**: Use `label` prop em campos de formulário
2. **Use aria-label**: Para elementos sem texto visível (ex: IconButton)
3. **Mantenha ordem lógica**: A ordem dos elementos no DOM deve fazer sentido
4. **Gerencie foco**: Em diálogos e modais, o foco deve ser gerenciado adequadamente

---

## Estilização

O SDS utiliza CSS custom properties (variáveis CSS) para temas. Os tokens de design são sincronizados com o Figma através dos scripts em `scripts/tokens/`.

### Variáveis CSS Disponíveis

As variáveis seguem o padrão `--sds-*` e incluem:
- Cores (`--sds-color-*`)
- Espaçamentos (`--sds-size-space-*`)
- Tipografia (`--sds-font-*`)
- Outros tokens de design

Consulte `src/theme.css` para a lista completa de variáveis disponíveis.

---

## Recursos Adicionais

- **Storybook**: Visualize todos os componentes em `http://localhost:6006`
- **Figma**: Design file com Code Connect em [Figma Community](https://www.figma.com/community/file/1380235722331273046/simple-design-system)
- **Documentação do Figma**: Integração com Figma através do Code Connect

---

## Suporte

Para questões, problemas ou sugestões, consulte:
- Issues no repositório GitHub
- Documentação do Figma Code Connect
- Documentação do React Aria Components

---

**Última atualização**: Esta documentação reflete o estado atual do SDS. Para a versão mais recente, consulte o código-fonte e os exemplos no Storybook.

---

## Índice Rápido de Exportações

### Componentes Primitivos (`primitives`)

```tsx
// Formulários e Inputs
import {
  Input, InputField,
  Textarea, TextareaField,
  Select, SelectField, SelectItem,
  Checkbox, CheckboxField, CheckboxGroup,
  Radio, RadioField, RadioGroup,
  Switch, SwitchField, SwitchGroup,
  SearchField,
  Slider, SliderOutput, SliderTrack, SliderThumb,
} from "primitives";

// Botões e Ações
import {
  Button, ButtonDanger, ButtonGroup,
  IconButton,
  Link,
} from "primitives";

// Texto e Tipografia
import {
  Text, TextSmall, TextSmallStrong, TextStrong, TextEmphasis,
  TextLink, TextCode, TextInput,
  TextTitleHero, TextTitlePage, TextSubtitle,
  TextHeading, TextSubheading,
  TextPrice,
  TextList, TextListItem, TextLinkList,
  TextContentHeading, TextContentTitle,
} from "primitives";

// Diálogos e Overlays
import {
  Dialog, DialogModal, DialogTrigger, DialogButton,
  DialogClose, DialogTitle, DialogDescription, DialogBody,
} from "primitives";

// Navegação
import {
  Navigation, NavItem,
  Menu, MenuItem, MenuTrigger,
  Tab, Tabs, TabList, TabPanel,
  Accordion, AccordionItem,
  Pagination, PaginationButton,
} from "primitives";

// Feedback
import {
  Notification,
  Tooltip, TooltipTrigger,
} from "primitives";

// Outros
import {
  Avatar,
  Image,
  Tag,
  Table, TableHeader, TableBody, Row, Column,
  Fieldset,
  ListBox, ListBoxItem,
  Logo,
  Icon,
} from "primitives";
```

### Componentes de Layout (`layout`)

```tsx
import {
  Flex, FlexItem,
  Grid, GridItem,
  Section,
} from "layout";
```

### Hooks (`hooks`)

```tsx
import {
  useMediaQuery,
  useCustomMediaQuery,
} from "hooks";
```

### Hooks de Dados (`data/hooks`)

```tsx
import {
  useAuth,
  useProducts,
  usePricing,
} from "data/hooks";
```

### Providers (`data/providers`)

```tsx
import {
  AllProviders,
  AuthProvider,
  ProductsProvider,
  PricingProvider,
} from "data/providers";
```

### Tipos (`data/types`)

```tsx
import {
  User, Credentials, AuthContextType,
  Product, ProductFilter, ProductSort, ProductCart,
  PricingPlan, PricingInterval, PricingContextType,
} from "data/types";
```

### Ícones (`icons`)

```tsx
// Exemplos de importação
import {
  IconHome,
  IconUser,
  IconSettings,
  IconBell,
  IconSearch,
  IconArrowLeft,
  IconArrowRight,
  IconChevronDown,
  IconChevronUp,
  IconCheck,
  IconX,
  IconPlus,
  IconMinus,
  IconEdit,
  IconDelete,
  // ... mais de 280 ícones disponíveis
} from "icons";
```

### Utilitários (`utils`)

```tsx
import {
  AnchorOrButton,
} from "utils";
```

---

## Guia de Referência Rápida

### Padrões Comuns

#### Formulário Completo

```tsx
import { InputField, SelectField, TextareaField, Button, ButtonGroup } from "primitives";

function Form() {
  return (
    <form>
      <InputField label="Nome" isRequired />
      <InputField label="Email" type="email" isRequired />
      <SelectField label="País" items={countries}>
        {(item) => <SelectItem id={item.id}>{item.name}</SelectItem>}
      </SelectField>
      <TextareaField label="Mensagem" isRequired />
      <ButtonGroup align="end">
        <Button variant="neutral">Cancelar</Button>
        <Button variant="primary" type="submit">Enviar</Button>
      </ButtonGroup>
    </form>
  );
}
```

#### Layout Responsivo

```tsx
import { Flex, FlexItem, Section } from "layout";
import { useMediaQuery } from "hooks";

function ResponsiveLayout() {
  const { isMobile } = useMediaQuery();
  
  return (
    <Section padding="800">
      <Flex direction={isMobile ? "column" : "row"} gap="600">
        <FlexItem size={isMobile ? "full" : "third"}>Sidebar</FlexItem>
        <FlexItem size={isMobile ? "full" : "fill"}>Main</FlexItem>
      </Flex>
    </Section>
  );
}
```

#### Autenticação

```tsx
import { useAuth } from "data/hooks";
import { Button, Text } from "primitives";

function AuthButton() {
  const { user, login, logout } = useAuth();
  
  if (user) {
    return (
      <div>
        <Text>Olá, {user.name}</Text>
        <Button onPress={logout}>Sair</Button>
      </div>
    );
  }
  
  return <Button onPress={() => login({ email: "...", password: "..." })}>Entrar</Button>;
}
```

#### Carrinho de Compras

```tsx
import { useProducts } from "data/hooks";
import { Button, Text, TextPrice } from "primitives";

function Cart() {
  const { cart, addToCart, removeFromCart } = useProducts();
  
  return (
    <div>
      {cart.items.map((item) => (
        <div key={item.product.id}>
          <Text>{item.product.name}</Text>
          <TextPrice currency={item.product.currency} price={item.product.price.toString()} />
          <Button size="small" onPress={() => removeFromCart(item.product.id)}>Remover</Button>
        </div>
      ))}
      <TextPrice currency={cart.currency} price={cart.total.toString()} />
    </div>
  );
}
```

---

## Recursos Adicionais

- **Storybook**: Visualize todos os componentes em `http://localhost:6006`
- **Figma**: Design file com Code Connect em [Figma Community](https://www.figma.com/community/file/1380235722331273046/simple-design-system)
- **Documentação do Figma**: Integração com Figma através do Code Connect
- **React Aria Components**: Base de acessibilidade - [Documentação](https://react-spectrum.adobe.com/react-aria/)

---

## Suporte

Para questões, problemas ou sugestões, consulte:
- Issues no repositório GitHub
- Documentação do Figma Code Connect
- Documentação do React Aria Components

---

**Última atualização**: Esta documentação reflete o estado atual do SDS. Para a versão mais recente, consulte o código-fonte e os exemplos no Storybook.
