# Simple Design System (SDS) - Documentacao da API

Esta documentacao abrange todas as APIs publicas, funcoes e componentes do Simple Design System (SDS).

## Indice

- [Instalacao e Configuracao](#instalacao-e-configuracao)
- [Componentes Primitivos](#componentes-primitivos)
  - [Accordion](#accordion)
  - [Avatar](#avatar)
  - [Button](#button)
  - [Checkbox](#checkbox)
  - [Dialog](#dialog)
  - [Fieldset](#fieldset)
  - [Icon](#icon)
  - [IconButton](#iconbutton)
  - [Image](#image)
  - [Input](#input)
  - [Link](#link)
  - [ListBox](#listbox)
  - [Logo](#logo)
  - [Menu](#menu)
  - [Navigation](#navigation)
  - [Notification](#notification)
  - [Pagination](#pagination)
  - [Radio](#radio)
  - [Search](#search)
  - [Select](#select)
  - [Slider](#slider)
  - [Switch](#switch)
  - [Tab](#tab)
  - [Table](#table)
  - [Tag](#tag)
  - [Text](#text)
  - [Textarea](#textarea)
  - [Tooltip](#tooltip)
- [Componentes de Layout](#componentes-de-layout)
  - [Flex](#flex)
  - [Grid](#grid)
  - [Section](#section)
- [Composicoes](#composicoes)
  - [Cards](#cards)
  - [Forms](#forms)
  - [Headers](#headers)
  - [Footers](#footers)
  - [Heroes](#heroes)
  - [Panels](#panels)
- [Hooks](#hooks)
  - [useMediaQuery](#usemediaquery)
  - [useCustomMediaQuery](#usecustommediaquery)
- [Utilitarios](#utilitarios)
  - [AnchorOrButton](#anchororbutton)
- [Camada de Dados](#camada-de-dados)
  - [Providers](#providers)
  - [Hooks de Dados](#hooks-de-dados)
  - [Types](#types)
  - [Services](#services)

---

## Instalacao e Configuracao

### Instalacao

```bash
npm install
```

### Scripts Disponiveis

```bash
# Executar servidor de desenvolvimento
npm run app:dev

# Executar Storybook
npm run storybook

# Build da aplicacao
npm run app:build
```

### Uso Basico

```tsx
import { Button, Text, Flex } from './ui/primitives';
import { AllProviders } from './data';

function App() {
  return (
    <AllProviders>
      <Flex direction="column" gap="400">
        <Text>Hello, World!</Text>
        <Button onPress={() => console.log('Clicked!')}>
          Click Me
        </Button>
      </Flex>
    </AllProviders>
  );
}
```

---

## Componentes Primitivos

### Accordion

Componente expansivel para mostrar/ocultar conteudo.

#### Accordion

```tsx
import { Accordion, AccordionItem } from 'primitives';
```

**Props (AccordionProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `className` | `string` | - | Classes CSS adicionais |
| `...props` | `DisclosureGroupProps` | - | Props do React Aria DisclosureGroup |

**Exemplo:**

```tsx
<Accordion>
  <AccordionItem title="Secao 1">
    Conteudo da secao 1
  </AccordionItem>
  <AccordionItem title="Secao 2">
    Conteudo da secao 2
  </AccordionItem>
</Accordion>
```

#### AccordionItem

**Props (AccordionItemProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `title` | `string` | **Obrigatorio** | Titulo do item |
| `isExpanded` | `boolean` | - | Estado controlado de expansao |
| `isDisabled` | `boolean` | - | Desabilita o item |
| `children` | `ReactNode` | - | Conteudo do item |

---

### Avatar

Exibe uma imagem de perfil ou iniciais do usuario.

```tsx
import { Avatar, AvatarButton, AvatarBlock, AvatarGroup } from 'primitives';
```

#### Avatar

**Props (AvatarProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `src` | `string \| null` | `null` | URL da imagem |
| `initials` | `string` | - | Iniciais a exibir quando nao ha imagem |
| `alt` | `string` | `""` | Texto alternativo |
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | Tamanho do avatar |
| `square` | `boolean` | `false` | Se o avatar deve ser quadrado |

**Exemplo:**

```tsx
// Avatar com imagem
<Avatar src="https://example.com/avatar.jpg" alt="John Doe" />

// Avatar com iniciais
<Avatar initials="JD" size="large" />

// Avatar quadrado
<Avatar src="https://example.com/avatar.jpg" square />
```

#### AvatarButton

Avatar clicavel que pode ser um botao ou link.

**Props (AvatarButtonProps):** Mesmas props do Avatar + `AnchorOrButtonProps`

```tsx
<AvatarButton 
  src="https://example.com/avatar.jpg" 
  onPress={() => console.log('Avatar clicked')} 
/>
```

#### AvatarBlock

Combinacao de avatar com titulo e descricao.

**Props (AvatarBlockProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `title` | `string` | **Obrigatorio** | Nome/titulo |
| `description` | `string` | - | Descricao secundaria |
| `children` | `ReactNode` | - | Componente Avatar |

```tsx
<AvatarBlock title="John Doe" description="john@example.com">
  <Avatar src="https://example.com/avatar.jpg" />
</AvatarBlock>
```

#### AvatarGroup

Agrupa multiplos avatares com contador de overflow.

**Props (AvatarGroupProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `max` | `number` | `3` | Numero maximo de avatares visiveis |
| `spacing` | `"100" \| "200" \| "300" \| "negative-100" \| "negative-200" \| "negative-300"` | `"200"` | Espacamento entre avatares |

```tsx
<AvatarGroup max={3} spacing="negative-200">
  <Avatar initials="A" />
  <Avatar initials="B" />
  <Avatar initials="C" />
  <Avatar initials="D" />
</AvatarGroup>
// Exibe: A, B, C, +1
```

---

### Button

Componente de botao versatil que pode renderizar como botao ou link.

```tsx
import { Button, ButtonDanger, ButtonGroup } from 'primitives';
```

#### Button

**Props (ButtonProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `variant` | `"primary" \| "neutral" \| "subtle"` | `"primary"` | Variante visual |
| `size` | `"small" \| "medium"` | `"medium"` | Tamanho do botao |
| `href` | `string` | - | Se fornecido, renderiza como link |
| `onPress` | `() => void` | - | Handler de clique |
| `isDisabled` | `boolean` | - | Desabilita o botao |
| `type` | `"button" \| "submit" \| "reset"` | - | Tipo do botao HTML |

**Exemplo:**

```tsx
// Botao primario
<Button onPress={() => alert('Clicked!')}>Click Me</Button>

// Botao como link
<Button href="/about" variant="subtle">About Us</Button>

// Botao pequeno
<Button size="small" variant="neutral">Small Button</Button>
```

#### ButtonDanger

Botao para acoes destrutivas.

**Props (ButtonDangerProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `variant` | `"danger-primary" \| "danger-subtle"` | `"danger-primary"` | Variante de perigo |

```tsx
<ButtonDanger onPress={() => deleteItem()}>Delete</ButtonDanger>
```

#### ButtonGroup

Container para agrupar botoes.

**Props (ButtonGroupProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `align` | `"start" \| "end" \| "center" \| "justify" \| "stack"` | `"start"` | Alinhamento dos botoes |

```tsx
<ButtonGroup align="end">
  <Button variant="subtle">Cancel</Button>
  <Button>Submit</Button>
</ButtonGroup>
```

---

### Checkbox

Componentes de checkbox para selecao.

```tsx
import { Checkbox, CheckboxField, CheckboxGroup } from 'primitives';
```

#### CheckboxGroup

Container para grupo de checkboxes.

**Props (CheckboxGroupProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `label` | `string` | - | Label do grupo |
| `description` | `string` | - | Descricao auxiliar |
| `errorMessage` | `string` | - | Mensagem de erro |
| `children` | `ReactNode` | - | Checkboxes filhos |

#### CheckboxField

Campo de checkbox individual.

**Props (CheckboxFieldProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `label` | `string` | - | Label do checkbox |
| `description` | `string` | - | Descricao auxiliar |
| `errorMessage` | `string` | - | Mensagem de erro |
| `isSelected` | `boolean` | - | Estado controlado |
| `onChange` | `(isSelected: boolean) => void` | - | Handler de mudanca |

**Exemplo:**

```tsx
<CheckboxGroup label="Select options">
  <CheckboxField label="Option 1" />
  <CheckboxField label="Option 2" />
  <CheckboxField label="Option 3" />
</CheckboxGroup>
```

---

### Dialog

Componente modal para dialogos e overlays.

```tsx
import { 
  Dialog, 
  DialogTrigger, 
  DialogModal, 
  DialogTitle, 
  DialogDescription,
  DialogBody,
  DialogClose,
  DialogButton 
} from 'primitives';
```

#### Dialog

**Props (DialogProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `type` | `"sheet" \| "card"` | `"card"` | Tipo de dialog |

#### DialogButton

Botao que abre um dialog automaticamente.

**Props (DialogButtonProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `label` | `string` | **Obrigatorio** | Texto do botao |
| `variant` | `ButtonProps["variant"]` | - | Variante do botao |
| `icon` | `ReactNode` | - | Icone opcional |

#### DialogBody

**Props (DialogBodyProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `bleed` | `boolean` | - | Remove padding interno |

**Exemplo Completo:**

```tsx
<DialogTrigger>
  <Button>Open Dialog</Button>
  <DialogModal isDismissable>
    <Dialog>
      <DialogClose onPress={() => {}} />
      <DialogTitle>Confirm Action</DialogTitle>
      <DialogDescription>
        Are you sure you want to proceed?
      </DialogDescription>
      <DialogBody>
        <Text>Additional content here...</Text>
      </DialogBody>
      <ButtonGroup align="end">
        <Button variant="subtle">Cancel</Button>
        <Button>Confirm</Button>
      </ButtonGroup>
    </Dialog>
  </DialogModal>
</DialogTrigger>
```

---

### Fieldset

Componentes para agrupamento e estrutura de formularios.

```tsx
import { 
  Fieldset, 
  Legend, 
  FieldGroup, 
  Field, 
  Form,
  Label, 
  Description, 
  FieldError,
  Keyboard 
} from 'primitives';
```

#### Form

**Props (FormProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `singleLine` | `boolean` | - | Layout de linha unica |
| `onSubmit` | `(e: FormEvent) => void` | - | Handler de submit |

#### SharedFieldProps

Props compartilhadas por campos de formulario:

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `label` | `string` | - | Label do campo |
| `description` | `string` | - | Descricao auxiliar |
| `placeholder` | `string` | - | Texto placeholder |
| `errorMessage` | `string \| ((validation: ValidationResult) => string)` | - | Mensagem de erro |

#### Funcao Utilitaria: formEventTargetToFormData

```tsx
function formEventTargetToFormData(target: HTMLFormElement): {
  [k: string]: FormDataValue;
}
```

Converte dados de formulario em objeto:

```tsx
const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  const data = formEventTargetToFormData(e.currentTarget);
  console.log(data);
};
```

---

### Icon

Componente base para icones SVG.

```tsx
import { Icon } from 'primitives';
```

**Props (IconProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `size` | `"14" \| "16" \| "20" \| "24" \| "32" \| "40" \| "48"` | `"16"` | Tamanho do icone |
| `children` | `ReactNode` | - | Paths SVG |
| `className` | `string` | - | Classes CSS |

**Exemplo:**

```tsx
<Icon size="24">
  <path d="M8 0L16 16H0L8 0Z" fill="currentColor" />
</Icon>
```

### Icones Pre-definidos

O projeto inclui uma biblioteca extensa de icones em `src/ui/icons/`:

```tsx
import { 
  IconArrowLeft, 
  IconArrowRight, 
  IconCheck, 
  IconChevronDown,
  IconX,
  IconSearch,
  IconMenu,
  IconStar,
  // ... e muitos outros
} from 'icons';

<IconCheck size="20" />
```

---

### IconButton

Botao com apenas icone.

```tsx
import { IconButton, DestructiveIconButton } from 'primitives';
```

**Props (IconButtonProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `aria-label` | `string` | **Obrigatorio** | Label acessivel |
| `variant` | `"primary" \| "neutral" \| "subtle"` | - | Variante visual |
| `size` | `"small" \| "medium"` | - | Tamanho |
| `onPress` | `() => void` | - | Handler de clique |

**Exemplo:**

```tsx
<IconButton aria-label="Close" onPress={handleClose} variant="subtle">
  <IconX />
</IconButton>
```

---

### Image

Componente de imagem com loading state e aspect ratios.

```tsx
import { Image, Picture, PictureSource } from 'primitives';
```

**Props (ImageProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `alt` | `string` | **Obrigatorio** | Texto alternativo |
| `src` | `string` | - | URL da imagem |
| `aspectRatio` | `"1-1" \| "16-9" \| "4-3" \| "fill" \| "natural"` | `"natural"` | Proporcao |
| `size` | `"small" \| "medium" \| "large" \| "fill" \| "natural"` | `"natural"` | Tamanho |
| `variant` | `"default" \| "rounded"` | `"rounded"` | Estilo visual |

**Exemplo:**

```tsx
<Image 
  src="https://example.com/image.jpg" 
  alt="Product image"
  aspectRatio="16-9"
  size="large"
/>
```

---

### Input

Campo de entrada de texto.

```tsx
import { Input, InputField } from 'primitives';
```

#### InputField

Campo de input completo com label e validacao.

**Props (InputFieldProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `label` | `string` | - | Label do campo |
| `description` | `string` | - | Texto auxiliar |
| `placeholder` | `string` | - | Placeholder |
| `errorMessage` | `string` | - | Mensagem de erro |
| `type` | `string` | - | Tipo do input (text, email, etc) |
| `isRequired` | `boolean` | - | Campo obrigatorio |

**Exemplo:**

```tsx
<InputField
  label="Email"
  type="email"
  placeholder="Enter your email"
  description="We'll never share your email"
  isRequired
/>
```

---

### Link

Componente de link estilizado.

```tsx
import { Link } from 'primitives';
```

**Props (LinkProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `href` | `string` | **Obrigatorio** | URL de destino |

**Exemplo:**

```tsx
<Link href="/about">About Us</Link>
```

---

### ListBox

Lista de itens selecionaveis.

```tsx
import { ListBox, ListBoxItem } from 'primitives';
```

**Props (ListBoxProps<T>):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `items` | `Iterable<T>` | - | Colecao de itens |
| `selectionMode` | `"single" \| "multiple"` | - | Modo de selecao |
| `onSelectionChange` | `(keys: Set<Key>) => void` | - | Handler de selecao |

**Exemplo:**

```tsx
<ListBox selectionMode="single">
  <ListBoxItem id="1">Option 1</ListBoxItem>
  <ListBoxItem id="2">Option 2</ListBoxItem>
  <ListBoxItem id="3">Option 3</ListBoxItem>
</ListBox>
```

---

### Logo

Componente de logo clicavel.

```tsx
import { Logo } from 'primitives';
```

**Props (LogoProps):** `AnchorOrButtonProps`

**Exemplo:**

```tsx
<Logo href="/" />
```

---

### Menu

Menu dropdown com itens selecionaveis.

```tsx
import { 
  Menu, 
  MenuTrigger, 
  MenuButton,
  MenuPopover,
  MenuItem, 
  MenuHeader,
  MenuSection,
  MenuHeading,
  MenuSeparator,
  MenuLabel,
  MenuDescription,
  MenuShortcut
} from 'primitives';
```

#### MenuButton

Botao que abre menu automaticamente.

**Props (MenuButtonProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `label` | `string` | **Obrigatorio** | Texto do botao |
| `variant` | `ButtonProps["variant"]` | - | Variante visual |
| `placement` | `PopoverProps["placement"]` | - | Posicao do menu |
| `icon` | `ReactNode` | - | Icone (transforma em IconButton) |

**Exemplo Completo:**

```tsx
// Menu simples
<MenuButton label="Options">
  <MenuItem onAction={() => console.log('Edit')}>Edit</MenuItem>
  <MenuItem onAction={() => console.log('Delete')}>Delete</MenuItem>
</MenuButton>

// Menu avancado
<MenuTrigger>
  <Button>Open Menu</Button>
  <MenuPopover placement="bottom">
    <Menu>
      <MenuSection>
        <MenuHeading>Actions</MenuHeading>
        <MenuItem>
          <MenuLabel>Edit</MenuLabel>
          <MenuShortcut>Cmd+E</MenuShortcut>
        </MenuItem>
        <MenuItem>
          <MenuLabel>Copy</MenuLabel>
          <MenuDescription>Copy to clipboard</MenuDescription>
        </MenuItem>
      </MenuSection>
      <MenuSeparator />
      <MenuItem>Delete</MenuItem>
    </Menu>
  </MenuPopover>
</MenuTrigger>
```

---

### Navigation

Componentes de navegacao.

```tsx
import { Navigation, NavigationPill, NavigationButton } from 'primitives';
```

#### Navigation

**Props (NavigationProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `direction` | `"column" \| "row"` | `"row"` | Direcao do layout |

#### NavigationPill

**Props (NavigationPillProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `isSelected` | `boolean` | - | Estado selecionado |
| `href` | `string` | - | Link de navegacao |
| `onPress` | `() => void` | - | Handler de clique |

#### NavigationButton

**Props (NavigationButtonProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `isSelected` | `boolean` | - | Estado selecionado |
| `icon` | `ReactNode` | - | Icone |
| `size` | `"small" \| "medium"` | `"medium"` | Tamanho |
| `direction` | `"column" \| "row"` | `"column"` | Direcao interna |

**Exemplo:**

```tsx
<Navigation direction="row">
  <NavigationPill href="/home" isSelected>Home</NavigationPill>
  <NavigationPill href="/about">About</NavigationPill>
  <NavigationPill href="/contact">Contact</NavigationPill>
</Navigation>
```

---

### Notification

Componente de notificacao/alerta.

```tsx
import { Notification } from 'primitives';
```

**Props (NotificationProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `variant` | `"message" \| "alert"` | `"message"` | Tipo visual |
| `isDismissible` | `boolean` | - | Pode ser fechada |
| `icon` | `ReactNode` | - | Icone |

**Exemplo:**

```tsx
<Notification variant="alert" isDismissible icon={<IconWarning />}>
  This is an important alert message!
</Notification>
```

---

### Pagination

Componentes para navegacao paginada.

```tsx
import { 
  Pagination, 
  PaginationPrevious, 
  PaginationNext, 
  PaginationList,
  PaginationPage,
  PaginationGap
} from 'primitives';
```

**Exemplo:**

```tsx
<Pagination aria-label="Page navigation">
  <PaginationPrevious href="/page/1" />
  <PaginationList>
    <PaginationPage href="/page/1">1</PaginationPage>
    <PaginationPage href="/page/2" current>2</PaginationPage>
    <PaginationPage href="/page/3">3</PaginationPage>
    <PaginationGap />
    <PaginationPage href="/page/10">10</PaginationPage>
  </PaginationList>
  <PaginationNext href="/page/3" />
</Pagination>
```

---

### Radio

Componentes de radio button.

```tsx
import { Radio, RadioField, RadioGroup } from 'primitives';
```

**Exemplo:**

```tsx
<RadioGroup label="Choose an option" name="option">
  <RadioField value="a" label="Option A" />
  <RadioField value="b" label="Option B" />
  <RadioField value="c" label="Option C" />
</RadioGroup>
```

---

### Search

Campo de busca com autocomplete.

```tsx
import { Search } from 'primitives';
```

**Props (SearchProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `results` | `string[]` | - | Resultados de autocomplete |
| `onSearch` | `(search: string) => void` | - | Handler de busca |
| `placeholder` | `string` | - | Placeholder |
| `aria-label` | `string` | `"Search"` | Label acessivel |

**Exemplo:**

```tsx
const [results, setResults] = useState<string[]>([]);

<Search 
  placeholder="Search products..."
  onSearch={(query) => {
    // Fetch results
    setResults(['Result 1', 'Result 2']);
  }}
  results={results}
/>
```

---

### Select

Campo de selecao dropdown.

```tsx
import { Select, SelectField, SelectItem } from 'primitives';
```

**Props (SelectFieldProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `label` | `string` | - | Label do campo |
| `description` | `string` | - | Texto auxiliar |
| `errorMessage` | `string` | - | Mensagem de erro |
| `items` | `Iterable<T>` | - | Colecao de itens |
| `children` | `ReactNode \| ((item: T) => ReactNode)` | - | Renderizador de itens |

**Exemplo:**

```tsx
<SelectField label="Country" name="country">
  <SelectItem id="br">Brazil</SelectItem>
  <SelectItem id="us">United States</SelectItem>
  <SelectItem id="uk">United Kingdom</SelectItem>
</SelectField>
```

---

### Slider

Controle deslizante para valores numericos.

```tsx
import { 
  Slider, 
  SliderField, 
  SliderTrack, 
  SliderThumb, 
  SliderOutput 
} from 'primitives';
```

**Props (SliderFieldProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `name` | `string` | - | Nome do campo |
| `label` | `string` | - | Label |
| `description` | `string` | - | Texto auxiliar |
| `showOutput` | `boolean` | - | Exibe valor atual |
| `thumbLabels` | `string[]` | - | Labels dos thumbs (para range) |
| `minValue` | `number` | - | Valor minimo |
| `maxValue` | `number` | - | Valor maximo |
| `step` | `number` | - | Incremento |
| `defaultValue` | `number \| number[]` | - | Valor inicial |

**Exemplo:**

```tsx
// Slider simples
<SliderField 
  label="Volume" 
  showOutput 
  minValue={0} 
  maxValue={100} 
  defaultValue={50}
/>

// Slider de range
<SliderField 
  label="Price Range" 
  showOutput
  minValue={0} 
  maxValue={1000} 
  defaultValue={[200, 800]}
  thumbLabels={["min", "max"]}
/>
```

---

### Switch

Componente toggle on/off.

```tsx
import { Switch, SwitchField, SwitchGroup } from 'primitives';
```

**Props (SwitchFieldProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `label` | `string` | - | Label |
| `description` | `string` | - | Texto auxiliar |
| `errorMessage` | `string` | - | Mensagem de erro |
| `isSelected` | `boolean` | - | Estado controlado |
| `onChange` | `(isSelected: boolean) => void` | - | Handler de mudanca |

**Exemplo:**

```tsx
<SwitchGroup>
  <SwitchField label="Enable notifications" />
  <SwitchField label="Dark mode" />
</SwitchGroup>
```

---

### Tab

Componentes de abas.

```tsx
import { Tabs, TabList, Tab, TabPanel } from 'primitives';
```

**Exemplo:**

```tsx
<Tabs>
  <TabList>
    <Tab id="tab1">Overview</Tab>
    <Tab id="tab2">Features</Tab>
    <Tab id="tab3">Pricing</Tab>
  </TabList>
  <TabPanel id="tab1">
    Overview content...
  </TabPanel>
  <TabPanel id="tab2">
    Features content...
  </TabPanel>
  <TabPanel id="tab3">
    Pricing content...
  </TabPanel>
</Tabs>
```

---

### Table

Componente de tabela com suporte a selecao e ordenacao.

```tsx
import { 
  Table, 
  TableHead, 
  TableBody, 
  TableRow, 
  TableColumn, 
  TableCell 
} from 'primitives';
```

**Props (TableProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `bleed` | `boolean` | `false` | Remove padding lateral |
| `dense` | `boolean` | `false` | Linhas compactas |
| `grid` | `boolean` | `false` | Exibe bordas de grid |
| `striped` | `boolean` | `false` | Linhas alternadas |
| `selectionMode` | `"single" \| "multiple" \| "none"` | - | Modo de selecao |

**Props (TableColumnProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `align` | `"start" \| "center" \| "right"` | `"start"` | Alinhamento |
| `allowsSorting` | `boolean` | - | Permite ordenacao |

**Exemplo:**

```tsx
<Table striped>
  <TableHead>
    <TableColumn>Name</TableColumn>
    <TableColumn align="right">Price</TableColumn>
    <TableColumn align="center">Status</TableColumn>
  </TableHead>
  <TableBody>
    <TableRow>
      <TableCell>Product A</TableCell>
      <TableCell align="right">$99.00</TableCell>
      <TableCell align="center">In Stock</TableCell>
    </TableRow>
    <TableRow>
      <TableCell>Product B</TableCell>
      <TableCell align="right">$149.00</TableCell>
      <TableCell align="center">Out of Stock</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

---

### Tag

Componentes de etiquetas e badges.

```tsx
import { Tag, TagButton, TagToggle, TagToggleGroup, TagToggleList } from 'primitives';
```

**Props (TagProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `scheme` | `"brand" \| "danger" \| "positive" \| "warning" \| "neutral"` | `"brand"` | Esquema de cor |
| `variant` | `"primary" \| "secondary"` | `"primary"` | Variante |
| `onRemove` | `(e: PressEvent) => void` | - | Handler de remocao |

**Exemplo:**

```tsx
// Tag simples
<Tag scheme="positive">Active</Tag>

// Tag removivel
<Tag scheme="neutral" onRemove={() => console.log('Remove')}>
  Removable
</Tag>

// Grupo de tags toggle
<TagToggleGroup selectionMode="multiple">
  <TagToggleList>
    <TagToggle id="1">Tag 1</TagToggle>
    <TagToggle id="2">Tag 2</TagToggle>
    <TagToggle id="3">Tag 3</TagToggle>
  </TagToggleList>
</TagToggleGroup>
```

---

### Text

Familia de componentes tipograficos.

```tsx
import { 
  Text,
  TextSmall,
  TextSmallStrong,
  TextStrong,
  TextEmphasis,
  TextLink,
  TextCode,
  TextInput,
  TextTitleHero,
  TextTitlePage,
  TextSubtitle,
  TextHeading,
  TextSubheading,
  TextPrice,
  TextList,
  TextListItem,
  TextLinkList,
  TextContentHeading,
  TextContentTitle
} from 'primitives';
```

**Props Comuns:**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `lineClamp` | `number` | - | Numero de linhas antes de truncar |
| `lineHeight` | `"body" \| "single"` | `"body"` | Altura de linha |
| `elementType` | `string` | varia | Elemento HTML a renderizar |

#### TextPrice

**Props (TextPriceProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `currency` | `string` | **Obrigatorio** | Simbolo da moeda |
| `price` | `string` | **Obrigatorio** | Valor do preco |
| `label` | `string` | - | Texto auxiliar (ex: "/ mo") |
| `size` | `"small" \| "large"` | `"large"` | Tamanho |

#### TextContentTitle

**Props (TextContentTitleProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `title` | `ReactNode` | **Obrigatorio** | Titulo |
| `subtitle` | `ReactNode` | - | Subtitulo |
| `align` | `"start" \| "center"` | `"start"` | Alinhamento |

**Exemplos:**

```tsx
// Tipografia basica
<TextTitleHero>Welcome to SDS</TextTitleHero>
<TextSubtitle>A simple design system</TextSubtitle>
<Text>Body text content goes here.</Text>
<TextSmall>Small helper text</TextSmall>

// Preco
<TextPrice currency="$" price="99" label="/ month" />

// Lista
<TextList title={<TextStrong>Features</TextStrong>}>
  <TextListItem>Feature 1</TextListItem>
  <TextListItem>Feature 2</TextListItem>
</TextList>

// Content heading
<TextContentTitle 
  title="Page Title" 
  subtitle="Description text" 
  align="center"
/>
```

---

### Textarea

Campo de texto multilinhas.

```tsx
import { Textarea, TextareaField } from 'primitives';
```

**Props (TextareaFieldProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `label` | `string` | - | Label |
| `description` | `string` | - | Texto auxiliar |
| `placeholder` | `string` | - | Placeholder |
| `errorMessage` | `string` | - | Mensagem de erro |
| `isResizable` | `boolean` | `true` | Permite redimensionar |

**Exemplo:**

```tsx
<TextareaField
  label="Message"
  placeholder="Type your message..."
  description="Maximum 500 characters"
/>
```

---

### Tooltip

Componente de tooltip/popover.

```tsx
import { Tooltip, TooltipOverlayArrow } from 'primitives';
```

**Props (TooltipProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `children` | `ReactNode` | **Obrigatorio** | Conteudo do tooltip |
| `offset` | `number` | `16` | Distancia do trigger |
| `placement` | `"top" \| "bottom" \| "left" \| "right"` | - | Posicao |

**Exemplo:**

```tsx
import { DialogTrigger } from 'react-aria-components';

<DialogTrigger>
  <Button>Hover me</Button>
  <Tooltip>This is helpful information</Tooltip>
</DialogTrigger>
```

---

## Componentes de Layout

### Flex

Container flexbox para layouts.

```tsx
import { Flex, FlexItem } from 'layout';
```

**Props (FlexProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `direction` | `"row" \| "row-reverse" \| "column" \| "column-reverse"` | `"row"` | Direcao do flex |
| `alignPrimary` | `"start" \| "end" \| "center" \| "stretch" \| "space-between"` | `"start"` | Justificacao (main axis) |
| `alignSecondary` | `"start" \| "end" \| "center" \| "stretch" \| "space-between"` | `"start"` | Alinhamento (cross axis) |
| `gap` | `"100" \| "200" \| "300" \| "400" \| "600" \| "800" \| "1200" \| "1600"` | - | Espacamento |
| `wrap` | `boolean` | `false` | Quebra de linha |
| `container` | `boolean` | `false` | Aplica max-width container |
| `type` | `"quarter" \| "third" \| "half" \| "auto"` | `"auto"` | Tipo de divisao de itens |

**Props (FlexItemProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `size` | `"full" \| "major" \| "minor" \| "half" \| "fill"` | - | Tamanho relativo |

**Exemplo:**

```tsx
<Flex 
  direction="row" 
  alignPrimary="space-between" 
  alignSecondary="center"
  gap="400"
  container
>
  <FlexItem size="minor">
    <Logo />
  </FlexItem>
  <FlexItem size="major">
    <Navigation />
  </FlexItem>
</Flex>
```

---

### Grid

Container CSS Grid para layouts complexos.

```tsx
import { Grid, GridItem } from 'layout';
```

**Props (GridProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `columns` | `string` | `"none"` | Template de colunas (CSS) |
| `rows` | `string` | `"none"` | Template de linhas (CSS) |
| `gap` | `"100" \| "200" \| "300" \| "400" \| "600" \| "800" \| "1200" \| "1600"` | - | Espacamento geral |
| `columnGap` | `string` | - | Espacamento entre colunas |
| `rowGap` | `string` | - | Espacamento entre linhas |
| `flow` | `"row" \| "column" \| "row dense" \| "column dense"` | - | Auto-flow direction |
| `justifyItems` | `"start" \| "end" \| "center" \| "stretch"` | `"stretch"` | Alinhamento inline |
| `alignItems` | `"start" \| "end" \| "center" \| "stretch"` | `"stretch"` | Alinhamento block |
| `container` | `boolean` | `false` | Aplica max-width |

**Props (GridItemProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `column` | `CSSProperties["gridColumn"]` | - | Posicao de coluna |
| `row` | `CSSProperties["gridRow"]` | - | Posicao de linha |
| `area` | `CSSProperties["gridArea"]` | - | Nome da area |

**Exemplo:**

```tsx
<Grid 
  columns="repeat(3, 1fr)" 
  gap="400"
>
  <GridItem column="span 2">Wide item</GridItem>
  <GridItem>Normal item</GridItem>
  <GridItem>Normal item</GridItem>
  <GridItem>Normal item</GridItem>
</Grid>
```

---

### Section

Container de secao com variantes de fundo.

```tsx
import { Section } from 'layout';
```

**Props (SectionProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `elementType` | `"section" \| "header" \| "footer"` | `"section"` | Elemento HTML |
| `variant` | `"brand" \| "neutral" \| "stroke" \| "subtle" \| "image"` | `"subtle"` | Variante visual |
| `padding` | `"600" \| "800" \| "1200" \| "1600" \| "4000"` | `"600"` | Padding geral |
| `paddingTop` | `string` | - | Padding superior |
| `paddingBottom` | `string` | - | Padding inferior |
| `src` | `string` | - | URL da imagem (quando variant="image") |

**Exemplo:**

```tsx
<Section variant="brand" padding="1600">
  <Flex container direction="column" alignSecondary="center" gap="400">
    <TextTitleHero>Hero Section</TextTitleHero>
    <TextSubtitle>With brand background</TextSubtitle>
  </Flex>
</Section>
```

---

## Composicoes

### Cards

Componentes de card para diferentes casos de uso.

```tsx
import { 
  Card, 
  PricingCard, 
  PricingCardSkeleton,
  ProductInfoCard,
  ProductInfoCardSkeleton,
  ReviewCard,
  StatsCard,
  TestimonialCard,
  pricingPlanToPricingCardProps,
  productToProductInfoCardProps
} from 'compositions';
```

#### Card

Card generico base.

**Props (CardProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `align` | `"start" \| "center" \| "end"` | `"start"` | Alinhamento do conteudo |
| `direction` | `"horizontal" \| "vertical"` | `"vertical"` | Direcao do layout |
| `variant` | `"default" \| "stroke" \| "brand"` | `"default"` | Variante visual |
| `padding` | `"600" \| "800"` | - | Padding interno |
| `asset` | `ReactNode` | - | Imagem ou icone |
| `interactionProps` | `AnchorOrButtonProps` | - | Torna o card clicavel |

#### PricingCard

Card de plano de precos.

**Props (PricingCardProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `sku` | `string` | **Obrigatorio** | SKU do plano |
| `interval` | `"month" \| "year"` | **Obrigatorio** | Intervalo de cobranca |
| `heading` | `string` | **Obrigatorio** | Nome do plano |
| `price` | `string` | **Obrigatorio** | Valor |
| `priceCurrency` | `string` | **Obrigatorio** | Moeda |
| `priceLabel` | `string` | `"/ mo"` | Label do periodo |
| `size` | `"small" \| "large"` | `"large"` | Tamanho |
| `variant` | `CardProps["variant"]` | `"stroke"` | Variante |
| `action` | `string` | **Obrigatorio** | Texto do botao |
| `actionVariant` | `ButtonProps["variant"]` | `"primary"` | Variante do botao |
| `actionDisabled` | `boolean` | - | Desabilita o botao |
| `onAction` | `() => void` | **Obrigatorio** | Handler do botao |
| `list` | `string[]` | - | Lista de features |

#### ProductInfoCard

Card de informacoes de produto.

**Props (ProductInfoCardProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `asset` | `ReactNode` | - | Imagem do produto |
| `heading` | `string` | **Obrigatorio** | Nome do produto |
| `price` | `string` | **Obrigatorio** | Preco |
| `description` | `string` | **Obrigatorio** | Descricao |
| `rating` | `number` | **Obrigatorio** | Avaliacao |

#### ReviewCard

Card de avaliacao/review.

**Props (ReviewCardProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `stars` | `number` | **Obrigatorio** | Numero de estrelas (1-5) |
| `title` | `string` | **Obrigatorio** | Titulo da review |
| `body` | `string` | **Obrigatorio** | Texto da review |
| `name` | `string` | **Obrigatorio** | Nome do autor |
| `date` | `string` | **Obrigatorio** | Data |
| `src` | `string` | - | Avatar do autor |

#### StatsCard

Card de estatistica/metrica.

**Props (StatsCardProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `icon` | `ReactNode` | - | Icone |
| `stat` | `string` | **Obrigatorio** | Valor da estatistica |
| `description` | `string` | **Obrigatorio** | Descricao |

#### TestimonialCard

Card de depoimento.

**Props (TestimonialCardProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `heading` | `string` | **Obrigatorio** | Citacao |
| `name` | `string` | **Obrigatorio** | Nome do autor |
| `username` | `string` | **Obrigatorio** | Username |
| `initials` | `string` | - | Iniciais do avatar |
| `src` | `string` | - | URL do avatar |

**Funcoes Utilitarias:**

```tsx
// Converte PricingPlan para PricingCardProps
const cardProps = pricingPlanToPricingCardProps(plan, index, currentPlan, setCurrentPlan);

// Converte Product para ProductInfoCardProps
const productCardProps = productToProductInfoCardProps(product);
```

---

### Forms

Componentes de formulario estilizados.

```tsx
import { FormBox } from 'compositions';
```

#### FormBox

Container de formulario com estilo de caixa.

**Props (FormBoxProps):** Mesmas props de `FormProps`

```tsx
<FormBox onSubmit={handleSubmit}>
  <InputField label="Email" type="email" />
  <InputField label="Password" type="password" />
  <Button type="submit">Login</Button>
</FormBox>
```

---

### Headers

Componentes de cabecalho.

```tsx
import { Header, HeaderAuth } from 'compositions';
```

#### Header

Cabecalho completo com logo e navegacao.

**Props (HeaderProps):** Mesmas props de `SectionProps` (exceto variant, padding, src)

#### HeaderAuth

Secao de autenticacao do header (navegacao + login/logout).

```tsx
<Header>
  {/* Automaticamente inclui Logo, Navigation e HeaderAuth */}
</Header>
```

---

### Footers

Componentes de rodape.

```tsx
import { Footer, SocialButtons } from 'compositions';
```

#### Footer

Rodape completo com links e redes sociais.

#### SocialButtons

Grupo de botoes de redes sociais.

```tsx
<Footer />

// Ou personalizado
<Section elementType="footer" variant="brand">
  <Flex container>
    <Logo />
    <SocialButtons />
  </Flex>
</Section>
```

---

### Heroes

Secoes hero para landing pages.

```tsx
import { Hero } from 'compositions';
```

**Props (HeroProps):**

| Prop | Tipo | Padrao | Descricao |
|------|------|--------|-----------|
| `...sectionProps` | `SectionProps` | - | Props de Section |
| `flexProps` | `FlexProps` | - | Props do Flex interno |

```tsx
<Hero variant="brand">
  <TextContentTitle 
    title="Welcome to SDS"
    subtitle="Build beautiful interfaces"
    align="center"
  />
  <ButtonGroup align="center">
    <Button>Get Started</Button>
    <Button variant="subtle">Learn More</Button>
  </ButtonGroup>
</Hero>
```

---

### Panels

Container de painel para conteudo.

```tsx
import { Panel } from 'compositions';
```

**Props (PanelProps):** Mesmas props de `FlexProps` (exceto container e wrap)

```tsx
<Panel gap="600" direction="row">
  <Card>Card 1</Card>
  <Card>Card 2</Card>
  <Card>Card 3</Card>
</Panel>
```

---

## Hooks

### useMediaQuery

Hook para deteccao de breakpoints responsivos.

```tsx
import { useMediaQuery } from 'hooks';
```

**Retorno:**

| Propriedade | Tipo | Descricao |
|-------------|------|-----------|
| `isMobile` | `boolean` | Tela < 600px |
| `isTablet` | `boolean` | Tela >= 600px e < 1024px |
| `isDesktop` | `boolean` | Tela >= 1024px |
| `isTabletUp` | `boolean` | Tela >= 600px |
| `isTabletDown` | `boolean` | Tela < 1024px |

**Exemplo:**

```tsx
function ResponsiveComponent() {
  const { isMobile, isDesktop } = useMediaQuery();

  return (
    <Flex direction={isMobile ? "column" : "row"}>
      {isDesktop && <Sidebar />}
      <MainContent />
    </Flex>
  );
}
```

### useCustomMediaQuery

Hook para media queries personalizadas.

```tsx
import { useCustomMediaQuery } from 'hooks';
```

**Parametros:**

| Parametro | Tipo | Descricao |
|-----------|------|-----------|
| `mediaQuery` | `string` | Media query CSS |

**Retorno:** `boolean`

**Exemplo:**

```tsx
const isLargeScreen = useCustomMediaQuery('(min-width: 1440px)');
const prefersReducedMotion = useCustomMediaQuery('(prefers-reduced-motion: reduce)');
```

---

## Utilitarios

### AnchorOrButton

Componente que renderiza como anchor ou button baseado nas props.

```tsx
import { AnchorOrButton } from 'utils';
```

**Props (AnchorOrButtonProps):**

| Prop | Tipo | Descricao |
|------|------|-----------|
| `href` | `string` | Se fornecido, renderiza como `<a>` |
| `onPress` | `() => void` | Handler de clique |
| `children` | `ReactNode` | Conteudo |

**Comportamento:**
- Com `href`: renderiza `<RACLink>` (link acessivel)
- Sem `href`: renderiza `<RACButton>` (botao acessivel)

```tsx
// Como link
<AnchorOrButton href="/about">Go to About</AnchorOrButton>

// Como botao
<AnchorOrButton onPress={() => console.log('clicked')}>
  Click Me
</AnchorOrButton>
```

---

## Camada de Dados

O SDS inclui uma camada de dados completa para prototipagem e demonstracao.

### Providers

#### AllProviders

Wrapper que inclui todos os providers na ordem correta.

```tsx
import { AllProviders } from 'data';

function App() {
  return (
    <AllProviders>
      <YourApp />
    </AllProviders>
  );
}
```

#### AuthProvider

Provider de autenticacao.

```tsx
import { AuthProvider } from 'data';

<AuthProvider>
  <AppWithAuth />
</AuthProvider>
```

#### PricingProvider

Provider de planos de precos.

```tsx
import { PricingProvider } from 'data';

<PricingProvider>
  <PricingPage />
</PricingProvider>
```

#### ProductsProvider

Provider de produtos e carrinho.

```tsx
import { ProductsProvider } from 'data';

<ProductsProvider>
  <EcommerceApp />
</ProductsProvider>
```

---

### Hooks de Dados

#### useAuth

Hook para acessar contexto de autenticacao.

```tsx
import { useAuth } from 'data';
```

**Retorno (AuthContextType):**

| Propriedade | Tipo | Descricao |
|-------------|------|-----------|
| `user` | `User \| null` | Usuario atual |
| `isLoading` | `boolean` | Operacao em andamento |
| `error` | `Error \| null` | Erro de autenticacao |
| `login` | `(credentials: Credentials) => Promise<void>` | Fazer login |
| `logout` | `() => void` | Fazer logout |
| `clearError` | `() => void` | Limpar erros |

**Exemplo:**

```tsx
function LoginButton() {
  const { user, login, logout, isLoading } = useAuth();

  if (user) {
    return <Button onPress={logout}>Logout ({user.name})</Button>;
  }

  return (
    <Button 
      onPress={() => login({ email: 'user@example.com', password: '123' })}
      isDisabled={isLoading}
    >
      {isLoading ? 'Loading...' : 'Login'}
    </Button>
  );
}
```

#### usePricing

Hook para acessar contexto de precos.

```tsx
import { usePricing } from 'data';
```

**Retorno (PricingContextType):**

| Propriedade | Tipo | Descricao |
|-------------|------|-----------|
| `monthlyPlans` | `PricingPlan[]` | Planos mensais |
| `annualPlans` | `PricingPlan[]` | Planos anuais |
| `currentPlan` | `PricingPlan \| undefined` | Plano selecionado |
| `isLoading` | `boolean` | Carregando planos |
| `setCurrentPlan` | `(plan: PricingPlan) => void` | Selecionar plano |

**Exemplo:**

```tsx
function PricingTable() {
  const { monthlyPlans, currentPlan, setCurrentPlan, isLoading } = usePricing();

  if (isLoading) return <PricingCardSkeleton size="large" />;

  return (
    <Grid columns="repeat(3, 1fr)" gap="400">
      {monthlyPlans.map((plan, index) => (
        <PricingCard 
          key={plan.id}
          {...pricingPlanToPricingCardProps(plan, index, currentPlan, setCurrentPlan)}
        />
      ))}
    </Grid>
  );
}
```

#### useProducts

Hook para acessar contexto de produtos.

```tsx
import { useProducts } from 'data';
```

**Retorno (ProductsContextType):**

| Propriedade | Tipo | Descricao |
|-------------|------|-----------|
| `products` | `Product[]` | Todos os produtos |
| `filteredProducts` | `Product[]` | Produtos filtrados |
| `searchParams` | `SearchParams` | Parametros de busca |
| `cart` | `ProductCart` | Carrinho de compras |
| `favorites` | `string[]` | IDs dos favoritos |
| `recentlyViewed` | `string[]` | IDs visualizados |
| `isLoading` | `boolean` | Carregando |
| `error` | `Error \| null` | Erro |
| `search` | `(query: string) => void` | Buscar |
| `setFilters` | `(filters: ProductFilter) => void` | Aplicar filtros |
| `setSort` | `(sort: ProductSort) => void` | Ordenar |
| `setPage` | `(page: number) => void` | Paginar |
| `addToCart` | `(productId: string, quantity?: number) => void` | Adicionar ao carrinho |
| `removeFromCart` | `(productId: string) => void` | Remover do carrinho |
| `updateCartQuantity` | `(productId: string, quantity: number) => void` | Atualizar quantidade |
| `clearCart` | `() => void` | Limpar carrinho |
| `addToFavorites` | `(productId: string) => void` | Adicionar aos favoritos |
| `removeFromFavorites` | `(productId: string) => void` | Remover dos favoritos |
| `addToRecentlyViewed` | `(productId: string) => void` | Marcar como visualizado |
| `clearError` | `() => void` | Limpar erros |

**Exemplo:**

```tsx
function ProductList() {
  const { 
    filteredProducts, 
    isLoading, 
    search, 
    setFilters,
    addToCart 
  } = useProducts();

  if (isLoading) return <Spinner />;

  return (
    <>
      <Search onSearch={search} placeholder="Search products..." />
      
      <SelectField 
        label="Category" 
        onChange={(value) => setFilters({ category: value })}
      >
        <SelectItem id="electronics">Electronics</SelectItem>
        <SelectItem id="clothing">Clothing</SelectItem>
      </SelectField>

      <Grid columns="repeat(3, 1fr)" gap="400">
        {filteredProducts.map(product => (
          <ProductInfoCard 
            key={product.id}
            {...productToProductInfoCardProps(product)}
          />
        ))}
      </Grid>
    </>
  );
}
```

---

### Types

#### User

```typescript
type User = {
  name: string;
  avatar?: string;
  username?: string;
  email?: string;
  id?: string;
};
```

#### Credentials

```typescript
type Credentials = {
  email: string;
  password: string;
};
```

#### PricingPlan

```typescript
type PricingPlan = {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  interval: "month" | "year";
  features: string[];
  popular?: boolean;
  sku: string;
};
```

#### Product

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
```

#### ProductFilter

```typescript
type ProductFilter = {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  inStock?: boolean;
  tags?: string[];
};
```

#### ProductSort

```typescript
type ProductSort = "name" | "price" | "rating" | "newest";
```

#### ProductCart

```typescript
type ProductCart = {
  items: ProductCartItem[];
  total: number;
  currency: string;
};

type ProductCartItem = {
  product: Product;
  quantity: number;
};
```

---

### Services

Servicos mock para simulacao de APIs.

#### authService

```typescript
const authService = {
  login(credentials: Credentials): Promise<User>;
  logout(): Promise<void>;
  isAuthenticated(): boolean;
  getCurrentUser(): User | null;
  storeUser(user: User): void;
};
```

#### pricingService

```typescript
const pricingService = {
  getPlans(): Promise<{ monthly: PricingPlan[]; annual: PricingPlan[] }>;
  calculateTotal(plans: PricingPlan[]): number;
};
```

#### productsService

```typescript
const productsService = {
  getProducts(): Promise<Product[]>;
  filterProducts(products: Product[], filters: ProductFilter): Product[];
  sortProducts(products: Product[], sort: ProductSort): Product[];
  searchProducts(products: Product[], query: string): Product[];
  calculateCartTotal(products: Product[], quantities: Record<string, number>): number;
};
```

---

## Breakpoints

O SDS utiliza os seguintes breakpoints:

| Breakpoint | Tamanho | Uso |
|------------|---------|-----|
| mobile | < 600px | `isMobile` |
| tablet | 600px - 1023px | `isTablet` |
| desktop | >= 1024px | `isDesktop` |

---

## Design Tokens

Os tokens de design estao definidos em `src/theme.css`. Os principais grupos sao:

- **Colors**: Cores semanticas e de marca
- **Typography**: Tamanhos de fonte e line heights
- **Spacing**: Sistema de espacamento (100, 200, 300, 400, 600, 800, 1200, 1600)
- **Border Radius**: Raios de borda
- **Shadows**: Sombras

Exemplo de uso no CSS:

```css
.my-component {
  color: var(--sds-color-text-default);
  padding: var(--sds-size-space-400);
  border-radius: var(--sds-size-radius-medium);
}
```

---

## Acessibilidade

Todos os componentes do SDS sao construidos sobre React Aria Components, garantindo:

- Navegacao por teclado
- Suporte a leitores de tela
- Labels ARIA apropriados
- Estados de foco visiveis
- Roles semanticos corretos

---

## Storybook

Para ver exemplos interativos de todos os componentes:

```bash
npm run storybook
```

Acesse [http://localhost:6006](http://localhost:6006)

---

## Licenca

Este projeto esta sob licenca MIT. Veja o arquivo [LICENSE](../LICENSE) para detalhes.
