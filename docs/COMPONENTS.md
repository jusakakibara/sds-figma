# Referencia Rapida de Componentes

Lista completa de todos os componentes do Simple Design System.

## Componentes Primitivos

| Componente | Descricao | Import |
|------------|-----------|--------|
| **Accordion** | Lista expansivel | `import { Accordion, AccordionItem } from 'primitives'` |
| **Avatar** | Imagem de perfil/iniciais | `import { Avatar, AvatarButton, AvatarBlock, AvatarGroup } from 'primitives'` |
| **Button** | Botao de acao | `import { Button, ButtonDanger, ButtonGroup } from 'primitives'` |
| **Checkbox** | Caixa de selecao | `import { Checkbox, CheckboxField, CheckboxGroup } from 'primitives'` |
| **Dialog** | Modal/overlay | `import { Dialog, DialogTrigger, DialogModal, DialogTitle, DialogDescription, DialogBody, DialogClose, DialogButton } from 'primitives'` |
| **Fieldset** | Agrupamento de formulario | `import { Fieldset, Legend, FieldGroup, Field, Form, Label, Description, FieldError, Keyboard } from 'primitives'` |
| **Icon** | Base para icones SVG | `import { Icon } from 'primitives'` |
| **IconButton** | Botao com icone | `import { IconButton, DestructiveIconButton } from 'primitives'` |
| **Image** | Imagem com loading state | `import { Image, Picture, PictureSource } from 'primitives'` |
| **Input** | Campo de texto | `import { Input, InputField } from 'primitives'` |
| **Link** | Link estilizado | `import { Link } from 'primitives'` |
| **ListBox** | Lista selecionavel | `import { ListBox, ListBoxItem } from 'primitives'` |
| **Logo** | Logo clicavel | `import { Logo } from 'primitives'` |
| **Menu** | Menu dropdown | `import { Menu, MenuTrigger, MenuButton, MenuPopover, MenuItem, MenuHeader, MenuSection, MenuHeading, MenuSeparator, MenuLabel, MenuDescription, MenuShortcut } from 'primitives'` |
| **Navigation** | Navegacao | `import { Navigation, NavigationPill, NavigationButton } from 'primitives'` |
| **Notification** | Alerta/notificacao | `import { Notification } from 'primitives'` |
| **Pagination** | Paginacao | `import { Pagination, PaginationPrevious, PaginationNext, PaginationList, PaginationPage, PaginationGap } from 'primitives'` |
| **Radio** | Radio button | `import { Radio, RadioField, RadioGroup } from 'primitives'` |
| **Search** | Campo de busca | `import { Search } from 'primitives'` |
| **Select** | Dropdown de selecao | `import { Select, SelectField, SelectItem } from 'primitives'` |
| **Slider** | Controle deslizante | `import { Slider, SliderField, SliderTrack, SliderThumb, SliderOutput } from 'primitives'` |
| **Switch** | Toggle on/off | `import { Switch, SwitchField, SwitchGroup } from 'primitives'` |
| **Tab** | Abas | `import { Tabs, TabList, Tab, TabPanel } from 'primitives'` |
| **Table** | Tabela de dados | `import { Table, TableHead, TableBody, TableRow, TableColumn, TableCell } from 'primitives'` |
| **Tag** | Etiqueta/badge | `import { Tag, TagButton, TagToggle, TagToggleGroup, TagToggleList } from 'primitives'` |
| **Text** | Tipografia | `import { Text, TextSmall, TextSmallStrong, TextStrong, TextEmphasis, TextLink, TextCode, TextInput, TextTitleHero, TextTitlePage, TextSubtitle, TextHeading, TextSubheading, TextPrice, TextList, TextListItem, TextLinkList, TextContentHeading, TextContentTitle } from 'primitives'` |
| **Textarea** | Campo multilinhas | `import { Textarea, TextareaField } from 'primitives'` |
| **Tooltip** | Tooltip/popover | `import { Tooltip, TooltipOverlayArrow } from 'primitives'` |

## Componentes de Layout

| Componente | Descricao | Import |
|------------|-----------|--------|
| **Flex** | Container flexbox | `import { Flex, FlexItem } from 'layout'` |
| **Grid** | Container CSS Grid | `import { Grid, GridItem } from 'layout'` |
| **Section** | Secao de pagina | `import { Section } from 'layout'` |

## Composicoes

| Componente | Descricao | Import |
|------------|-----------|--------|
| **Card** | Card generico | `import { Card } from 'compositions'` |
| **PricingCard** | Card de plano de preco | `import { PricingCard, PricingCardSkeleton, pricingPlanToPricingCardProps } from 'compositions'` |
| **ProductInfoCard** | Card de produto | `import { ProductInfoCard, ProductInfoCardSkeleton, productToProductInfoCardProps } from 'compositions'` |
| **ReviewCard** | Card de review | `import { ReviewCard } from 'compositions'` |
| **StatsCard** | Card de estatistica | `import { StatsCard } from 'compositions'` |
| **TestimonialCard** | Card de depoimento | `import { TestimonialCard } from 'compositions'` |
| **FormBox** | Container de formulario | `import { FormBox } from 'compositions'` |
| **Header** | Cabecalho de pagina | `import { Header, HeaderAuth } from 'compositions'` |
| **Footer** | Rodape | `import { Footer, SocialButtons } from 'compositions'` |
| **Hero** | Secao hero | `import { Hero } from 'compositions'` |
| **Panel** | Container de painel | `import { Panel } from 'compositions'` |

## Hooks

| Hook | Descricao | Import |
|------|-----------|--------|
| **useMediaQuery** | Breakpoints responsivos | `import { useMediaQuery } from 'hooks'` |
| **useCustomMediaQuery** | Media query personalizada | `import { useCustomMediaQuery } from 'hooks'` |
| **useAuth** | Autenticacao | `import { useAuth } from 'data'` |
| **usePricing** | Planos de preco | `import { usePricing } from 'data'` |
| **useProducts** | Produtos e carrinho | `import { useProducts } from 'data'` |

## Utilitarios

| Utilitario | Descricao | Import |
|------------|-----------|--------|
| **AnchorOrButton** | Componente hibrido link/botao | `import { AnchorOrButton } from 'utils'` |
| **formEventTargetToFormData** | Converte FormData para objeto | `import { formEventTargetToFormData } from 'primitives'` |

## Providers

| Provider | Descricao | Import |
|----------|-----------|--------|
| **AllProviders** | Todos os providers combinados | `import { AllProviders } from 'data'` |
| **AuthProvider** | Provider de autenticacao | `import { AuthProvider } from 'data'` |
| **PricingProvider** | Provider de precos | `import { PricingProvider } from 'data'` |
| **ProductsProvider** | Provider de produtos | `import { ProductsProvider } from 'data'` |

## Icones

Todos os icones estao disponivel em `icons`:

```tsx
import { 
  IconArrowLeft,
  IconArrowRight,
  IconCheck,
  IconChevronDown,
  IconChevronUp,
  IconMenu,
  IconPlus,
  IconMinus,
  IconSearch,
  IconStar,
  IconX,
  // ... e muitos outros
} from 'icons';
```

**Props de Icones:**

| Prop | Tipo | Padrao |
|------|------|--------|
| `size` | `"14" \| "16" \| "20" \| "24" \| "32" \| "40" \| "48"` | `"16"` |
| `className` | `string` | - |

## Types Principais

```typescript
// Autenticacao
type User = { name: string; avatar?: string; email?: string; };
type Credentials = { email: string; password: string; };

// Precos
type PricingPlan = { 
  id: string; 
  name: string; 
  price: number; 
  interval: "month" | "year"; 
  features: string[]; 
};

// Produtos
type Product = { 
  id: string; 
  name: string; 
  price: number; 
  rating: number; 
  imageUrl: string; 
  inStock: boolean; 
};

type ProductFilter = { 
  category?: string; 
  minPrice?: number; 
  maxPrice?: number; 
};

type ProductSort = "name" | "price" | "rating" | "newest";
```

## Breakpoints

| Nome | Tamanho | Hook |
|------|---------|------|
| mobile | < 600px | `isMobile` |
| tablet | 600px - 1023px | `isTablet` |
| desktop | >= 1024px | `isDesktop` |
| tabletUp | >= 600px | `isTabletUp` |
| tabletDown | < 1024px | `isTabletDown` |

## Espacamentos (Gap/Padding)

| Token | Valor |
|-------|-------|
| `100` | 4px |
| `200` | 8px |
| `300` | 12px |
| `400` | 16px |
| `600` | 24px |
| `800` | 32px |
| `1200` | 48px |
| `1600` | 64px |
| `4000` | 160px |
