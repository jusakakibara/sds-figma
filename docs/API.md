# Documentação da API - Simple Design System (SDS)

## Índice

- [Visão Geral](#visão-geral)
- [Instalação e Configuração](#instalação-e-configuração)
- [Componentes Primitivos](#componentes-primitivos)
  - [Button](#button)
  - [Input](#input)
  - [Checkbox](#checkbox)
  - [Select](#select)
  - [Dialog](#dialog)
  - [Accordion](#accordion)
- [Componentes de Layout](#componentes-de-layout)
  - [Flex](#flex)
  - [Grid](#grid)
  - [Section](#section)
- [Hooks](#hooks)
  - [useMediaQuery](#usemediaquery)
- [Utilitários](#utilitários)
  - [AnchorOrButton](#anchororbutton)
- [Composições](#composições)
- [Temas e Customização](#temas-e-customização)

---

## Visão Geral

O Simple Design System (SDS) é um sistema de design base que demonstra como as Variáveis, Estilos, Componentes e Code Connect do Figma podem ser usados juntamente com uma base de código React para formar uma imagem completa de um sistema de design web responsivo.

### Características Principais

- **Baseado em React Aria Components**: Acessibilidade nativa e suporte a navegação por teclado
- **Design Tokens**: Totalmente customizável através de variáveis CSS
- **Responsivo**: Componentes adaptados para mobile, tablet e desktop
- **TypeScript First**: Totalmente tipado para melhor experiência de desenvolvimento
- **Code Connect**: Integração direta com componentes do Figma

---

## Instalação e Configuração

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run app:dev

# Iniciar Storybook
npm run storybook
```

### Importação de Componentes

```tsx
// Importar componentes primitivos
import { Button, Input, Checkbox } from 'primitives';

// Importar componentes de layout
import { Flex, Grid, Section } from 'layout';

// Importar hooks
import { useMediaQuery } from 'hooks';

// Importar ícones
import { IconCheck, IconX } from 'icons';
```

---

## Componentes Primitivos

### Button

Componente de botão versátil que pode renderizar como `<button>` ou `<a>` dependendo das props.

#### Propriedades (ButtonProps)

```typescript
type ButtonProps = {
  variant?: 'primary' | 'neutral' | 'subtle';
  size?: 'small' | 'medium';
  type?: 'button' | 'submit' | 'reset';
  href?: string; // Se fornecido, renderiza como link
  children: React.ReactNode;
} & (ButtonHTMLAttributes | AnchorHTMLAttributes);
```

#### Exemplos de Uso

```tsx
// Botão primário padrão
<Button variant="primary">
  Enviar
</Button>

// Botão como link
<Button variant="neutral" href="/about">
  Saiba mais
</Button>

// Botão pequeno
<Button size="small" variant="subtle">
  Cancelar
</Button>
```

#### ButtonDanger

Componente especializado para ações destrutivas.

```typescript
type ButtonDangerProps = {
  variant?: 'danger-primary' | 'danger-subtle';
  size?: 'small' | 'medium';
}
```

```tsx
// Botão de ação destrutiva
<ButtonDanger variant="danger-primary">
  Excluir
</ButtonDanger>
```

#### ButtonGroup

Agrupa múltiplos botões com alinhamento consistente.

```typescript
type ButtonGroupProps = {
  align?: 'start' | 'end' | 'center' | 'justify' | 'stack';
}
```

```tsx
<ButtonGroup align="end">
  <Button variant="subtle">Cancelar</Button>
  <Button variant="primary">Confirmar</Button>
</ButtonGroup>
```

---

### Input

Componente de campo de entrada de texto com suporte a labels, descrições e mensagens de erro.

#### Propriedades (InputFieldProps)

```typescript
type InputFieldProps = {
  label?: string;
  description?: string;
  errorMessage?: string | ((validation: ValidationResult) => string);
  placeholder?: string;
  isRequired?: boolean;
  isDisabled?: boolean;
  isReadOnly?: boolean;
} & TextFieldProps;
```

#### Exemplos de Uso

```tsx
// Campo básico
<InputField
  label="Nome"
  placeholder="Digite seu nome"
/>

// Campo com validação
<InputField
  label="Email"
  type="email"
  isRequired
  errorMessage="Email é obrigatório"
  description="Seu email não será compartilhado"
/>

// Campo controlado
const [value, setValue] = useState('');
<InputField
  label="Buscar"
  value={value}
  onChange={setValue}
/>
```

#### Input (componente base)

Para uso em composições customizadas sem wrapper de Field.

```tsx
<Input
  placeholder="Campo sem label"
  className="custom-input"
/>
```

---

### Checkbox

Componente de checkbox com suporte a estados indeterminados e grupos.

#### CheckboxField

Checkbox individual com label e descrição.

```typescript
type CheckboxFieldProps = {
  label?: string;
  description?: string;
  errorMessage?: string;
  isIndeterminate?: boolean;
  isDisabled?: boolean;
  children?: React.ReactNode;
}
```

```tsx
// Checkbox simples
<CheckboxField label="Aceito os termos" />

// Checkbox com descrição
<CheckboxField
  label="Receber notificações"
  description="Enviaremos atualizações importantes"
/>

// Checkbox controlado
const [checked, setChecked] = useState(false);
<CheckboxField
  label="Lembrar de mim"
  isSelected={checked}
  onChange={setChecked}
/>
```

#### CheckboxGroup

Agrupa múltiplos checkboxes relacionados.

```typescript
type CheckboxGroupProps = {
  label?: string;
  description?: string;
  errorMessage?: string;
  isDisabled?: boolean;
  value?: string[];
  onChange?: (value: string[]) => void;
}
```

```tsx
<CheckboxGroup
  label="Interesses"
  value={selectedInterests}
  onChange={setSelectedInterests}
>
  <CheckboxField value="tech">Tecnologia</CheckboxField>
  <CheckboxField value="design">Design</CheckboxField>
  <CheckboxField value="business">Negócios</CheckboxField>
</CheckboxGroup>
```

---

### Select

Componente dropdown com opções selecionáveis e suporte a busca.

#### Propriedades (SelectFieldProps)

```typescript
type SelectFieldProps<T> = {
  label?: string;
  description?: string;
  errorMessage?: string;
  items?: Iterable<T>;
  children: React.ReactNode | ((item: T) => React.ReactNode);
  placeholder?: string;
  isDisabled?: boolean;
}
```

#### Exemplos de Uso

```tsx
// Select básico
<SelectField label="País">
  <SelectItem>Brasil</SelectItem>
  <SelectItem>Portugal</SelectItem>
  <SelectItem>Estados Unidos</SelectItem>
</SelectField>

// Select com dados dinâmicos
const countries = [
  { id: 1, name: 'Brasil' },
  { id: 2, name: 'Portugal' },
];

<SelectField
  label="Selecione um país"
  items={countries}
>
  {(item) => <SelectItem id={item.id}>{item.name}</SelectItem>}
</SelectField>

// Select controlado
const [selected, setSelected] = useState('');
<SelectField
  label="Categoria"
  selectedKey={selected}
  onSelectionChange={setSelected}
>
  <SelectItem id="tech">Tecnologia</SelectItem>
  <SelectItem id="design">Design</SelectItem>
</SelectField>
```

---

### Dialog

Sistema de diálogos modais acessíveis com múltiplas variantes.

#### Componentes

- **Dialog**: Container principal do diálogo
- **DialogTrigger**: Controla abertura/fechamento
- **DialogModal**: Overlay e container modal
- **DialogTitle**: Título do diálogo
- **DialogDescription**: Descrição/conteúdo
- **DialogBody**: Área de conteúdo principal
- **DialogClose**: Botão de fechar
- **DialogButton**: Botão com diálogo integrado

#### Propriedades (DialogProps)

```typescript
type DialogProps = {
  type?: 'sheet' | 'card'; // card = modal centralizado, sheet = slide-in
}
```

#### Exemplos de Uso

```tsx
// Diálogo simples
<DialogTrigger>
  <Button>Abrir Diálogo</Button>
  <DialogModal isDismissable>
    <Dialog>
      <DialogTitle>Título do Diálogo</DialogTitle>
      <DialogDescription>
        Conteúdo do diálogo aqui.
      </DialogDescription>
    </Dialog>
  </DialogModal>
</DialogTrigger>

// Diálogo com corpo customizado
<DialogTrigger>
  <Button>Configurações</Button>
  <DialogModal>
    <Dialog type="sheet">
      <DialogClose onPress={() => {}} />
      <DialogTitle>Configurações</DialogTitle>
      <DialogBody>
        <InputField label="Nome" />
        <InputField label="Email" />
      </DialogBody>
      <ButtonGroup align="end">
        <Button variant="subtle">Cancelar</Button>
        <Button variant="primary">Salvar</Button>
      </ButtonGroup>
    </Dialog>
  </DialogModal>
</DialogTrigger>

// Diálogo com botão integrado
<DialogButton
  label="Confirmar exclusão"
  variant="primary"
  type="card"
>
  <DialogTitle>Tem certeza?</DialogTitle>
  <DialogDescription>
    Esta ação não pode ser desfeita.
  </DialogDescription>
  <ButtonGroup align="end">
    <Button variant="subtle">Cancelar</Button>
    <ButtonDanger>Excluir</ButtonDanger>
  </ButtonGroup>
</DialogButton>
```

---

### Accordion

Componente de acordeão para mostrar/ocultar conteúdo.

#### Propriedades

```typescript
type AccordionProps = {
  allowsMultiple?: boolean; // Permite múltiplos itens abertos
  defaultExpandedKeys?: string[];
}

type AccordionItemProps = {
  title: string;
  isExpanded?: boolean;
  isDisabled?: boolean;
}
```

#### Exemplos de Uso

```tsx
// Acordeão básico
<Accordion>
  <AccordionItem title="Seção 1">
    Conteúdo da seção 1
  </AccordionItem>
  <AccordionItem title="Seção 2">
    Conteúdo da seção 2
  </AccordionItem>
</Accordion>

// Múltiplos itens expandidos
<Accordion allowsMultiple defaultExpandedKeys={['section1', 'section2']}>
  <AccordionItem id="section1" title="Informações Gerais">
    <Text>Detalhes gerais aqui...</Text>
  </AccordionItem>
  <AccordionItem id="section2" title="Configurações Avançadas">
    <Text>Configurações avançadas...</Text>
  </AccordionItem>
</Accordion>
```

---

## Componentes de Layout

### Flex

Sistema flexbox simplificado com props intuitivas.

#### Propriedades (FlexProps)

```typescript
type FlexProps = {
  // Alinhamento no eixo principal
  alignPrimary?: 'start' | 'end' | 'center' | 'stretch' | 'space-between';
  
  // Alinhamento no eixo secundário
  alignSecondary?: 'start' | 'end' | 'center' | 'stretch' | 'space-between';
  
  // Direção do flex
  direction?: 'row' | 'row-reverse' | 'column' | 'column-reverse';
  
  // Espaçamento entre itens
  gap?: '100' | '200' | '300' | '400' | '600' | '800' | '1200' | '1600';
  
  // Tipo de dimensionamento dos filhos
  type?: 'quarter' | 'third' | 'half' | 'auto';
  
  // Aplica max-width container
  container?: boolean;
  
  // Permite quebra de linha
  wrap?: boolean;
}
```

#### Exemplos de Uso

```tsx
// Layout horizontal com espaçamento
<Flex direction="row" gap="400" alignPrimary="center">
  <Button>Botão 1</Button>
  <Button>Botão 2</Button>
  <Button>Botão 3</Button>
</Flex>

// Layout vertical centralizado
<Flex
  direction="column"
  alignPrimary="center"
  alignSecondary="center"
  gap="600"
>
  <Text>Conteúdo centralizado</Text>
  <Button>Ação</Button>
</Flex>

// Container com itens responsivos
<Flex container wrap gap="400">
  <FlexItem size="half">Coluna 1</FlexItem>
  <FlexItem size="half">Coluna 2</FlexItem>
</Flex>

// Distribuição com espaçamento uniforme
<Flex alignPrimary="space-between" alignSecondary="center">
  <Logo />
  <Navigation />
  <Button>Login</Button>
</Flex>
```

#### FlexItem

Controla o comportamento de itens individuais no flex container.

```typescript
type FlexItemProps = {
  size?: 'full' | 'major' | 'minor' | 'half' | 'fill';
}
```

```tsx
<Flex>
  <FlexItem size="major">Conteúdo principal (2/3)</FlexItem>
  <FlexItem size="minor">Sidebar (1/3)</FlexItem>
</Flex>
```

---

### Grid

Sistema de grid CSS com configuração simplificada.

#### Propriedades (GridProps)

```typescript
type GridProps = {
  // Template de colunas (CSS grid-template-columns)
  columns?: string;
  
  // Template de linhas (CSS grid-template-rows)
  rows?: string;
  
  // Espaçamento uniforme
  gap?: '100' | '200' | '300' | '400' | '600' | '800' | '1200' | '1600';
  
  // Espaçamento de colunas
  columnGap?: '100' | '200' | '300' | '400' | '600' | '800' | '1200' | '1600';
  
  // Espaçamento de linhas
  rowGap?: '100' | '200' | '300' | '400' | '600' | '800' | '1200' | '1600';
  
  // Direção do fluxo automático
  flow?: 'row' | 'column' | 'row dense' | 'column dense';
  
  // Aplica max-width container
  container?: boolean;
  
  // Alinhamento dos itens
  justifyItems?: 'start' | 'end' | 'center' | 'stretch';
  alignItems?: 'start' | 'end' | 'center' | 'stretch';
}
```

#### Exemplos de Uso

```tsx
// Grid simples de 3 colunas
<Grid columns="repeat(3, 1fr)" gap="400">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</Grid>

// Grid responsivo com minmax
<Grid
  columns="repeat(auto-fit, minmax(250px, 1fr))"
  gap="600"
  container
>
  {items.map(item => (
    <Card key={item.id}>{item.content}</Card>
  ))}
</Grid>

// Layout complexo com áreas nomeadas
<Grid
  columns="200px 1fr"
  rows="auto 1fr auto"
  gap="400"
>
  <GridItem area="1 / 1 / 2 / 3">Header</GridItem>
  <GridItem area="2 / 1 / 3 / 2">Sidebar</GridItem>
  <GridItem area="2 / 2 / 3 / 3">Main Content</GridItem>
  <GridItem area="3 / 1 / 4 / 3">Footer</GridItem>
</Grid>

// Grid com controle fino de gaps
<Grid
  columns="repeat(4, 1fr)"
  columnGap="400"
  rowGap="800"
  alignItems="center"
>
  <Image />
  <Text />
  <Button />
  <Icon />
</Grid>
```

#### GridItem

Posiciona itens individuais no grid.

```typescript
type GridItemProps = {
  // Posição da coluna (ex: "1 / 3", "span 2")
  column?: string;
  
  // Posição da linha
  row?: string;
  
  // Área nomeada do grid
  area?: string;
}
```

```tsx
<Grid columns="repeat(12, 1fr)" gap="400">
  <GridItem column="1 / 7">
    Ocupa 6 colunas
  </GridItem>
  <GridItem column="span 3">
    Ocupa 3 colunas
  </GridItem>
  <GridItem column="span 3">
    Ocupa 3 colunas
  </GridItem>
</Grid>
```

---

### Section

Container semântico para seções da página com espaçamento consistente.

```tsx
<Section>
  <Text variant="heading">Seção de Conteúdo</Text>
  <Text>Conteúdo da seção...</Text>
</Section>
```

---

## Hooks

### useMediaQuery

Hook para detecção de breakpoints responsivos.

#### Valores de Retorno

```typescript
type MediaQueryResult = {
  isMobile: boolean;    // < 600px
  isTablet: boolean;    // 600px - 1023px
  isDesktop: boolean;   // >= 1024px
  isTabletUp: boolean;  // >= 600px
  isTabletDown: boolean; // < 1024px
}
```

#### Exemplos de Uso

```tsx
import { useMediaQuery } from 'hooks';

function ResponsiveComponent() {
  const { isMobile, isDesktop } = useMediaQuery();

  return (
    <div>
      {isMobile && <MobileNav />}
      {isDesktop && <DesktopNav />}
      
      <Flex direction={isMobile ? 'column' : 'row'}>
        <Content />
        {isDesktop && <Sidebar />}
      </Flex>
    </div>
  );
}
```

#### useCustomMediaQuery

Para queries customizadas.

```tsx
import { useCustomMediaQuery } from 'hooks';

function CustomBreakpoint() {
  const isLarge = useCustomMediaQuery('(min-width: 1440px)');
  const isPortrait = useCustomMediaQuery('(orientation: portrait)');
  
  return <div>{isLarge && isPortrait && <SpecialLayout />}</div>;
}
```

---

## Utilitários

### AnchorOrButton

Componente utilitário que renderiza `<button>` ou `<a>` baseado nas props fornecidas.

```typescript
type AnchorOrButtonProps = {
  href?: string; // Se presente, renderiza como <a>
  children?: React.ReactNode;
} & (ButtonHTMLAttributes | AnchorHTMLAttributes);
```

#### Uso

```tsx
import { AnchorOrButton } from 'utils';

// Renderiza como botão
<AnchorOrButton onClick={handleClick}>
  Clique aqui
</AnchorOrButton>

// Renderiza como link
<AnchorOrButton href="/page">
  Ir para página
</AnchorOrButton>
```

Este utilitário é usado internamente pelos componentes Button e IconButton.

---

## Composições

As composições são exemplos de arranjos dos componentes primitivos para demonstrar casos de uso comuns.

### Cards

Exemplos de layouts de cartões para produtos, perfis, artigos, etc.

```tsx
import { Cards } from 'compositions';

<Cards.ProductCard
  image="/product.jpg"
  title="Nome do Produto"
  price="R$ 99,90"
  onAddToCart={() => {}}
/>
```

### Headers

Cabeçalhos responsivos com navegação.

```tsx
import { Headers } from 'compositions';

<Headers.MainHeader
  logo={<Logo />}
  navigation={<Navigation />}
  actions={<Button>Login</Button>}
/>
```

### Footers

Rodapés com múltiplas colunas e links.

```tsx
import { Footers } from 'compositions';

<Footers.SiteFooter
  sections={footerSections}
  copyright="© 2024 Empresa"
/>
```

### Forms

Layouts de formulários complexos.

```tsx
import { Forms } from 'compositions';

<Forms.ContactForm
  onSubmit={handleSubmit}
  fields={formFields}
/>
```

### Sections (Heroes e Panels)

Seções de hero e painéis de conteúdo.

```tsx
import { Heroes, Panels } from 'compositions';

<Heroes.MainHero
  title="Bem-vindo"
  description="Descrição do serviço"
  cta={<Button>Começar</Button>}
/>

<Panels.FeaturePanel
  features={featureList}
/>
```

---

## Temas e Customização

O SDS utiliza Design Tokens através de variáveis CSS para customização total.

### Estrutura de Tokens

Todos os tokens estão definidos em `src/theme.css` e são organizados em categorias:

- **Colors**: `--sds-color-*`
- **Spacing**: `--sds-size-space-*`
- **Typography**: `--sds-font-*`
- **Border Radius**: `--sds-border-radius-*`
- **Shadows**: `--sds-shadow-*`

### Customizando Tokens

```css
/* Sobrescrever tokens globalmente */
:root {
  --sds-color-primary: #0066cc;
  --sds-color-secondary: #ff6600;
  --sds-size-space-400: 1rem;
  --sds-font-family-base: 'Inter', sans-serif;
}

/* Customizar para dark mode */
[data-theme="dark"] {
  --sds-color-background: #1a1a1a;
  --sds-color-text: #ffffff;
}
```

### Escala de Espaçamento

```
100:  4px   (0.25rem)
200:  8px   (0.5rem)
300:  12px  (0.75rem)
400:  16px  (1rem)
600:  24px  (1.5rem)
800:  32px  (2rem)
1200: 48px  (3rem)
1600: 64px  (4rem)
```

### Aplicando Classes Customizadas

Todos os componentes aceitam a prop `className` para estilos adicionais:

```tsx
<Button className="custom-button">
  Botão Customizado
</Button>
```

```css
.custom-button {
  background: linear-gradient(45deg, var(--sds-color-primary), var(--sds-color-secondary));
  border-radius: var(--sds-border-radius-full);
}
```

---

## Acessibilidade

Todos os componentes do SDS são construídos com React Aria Components, garantindo:

- Navegação por teclado completa
- Suporte a leitores de tela (ARIA)
- Gestão de foco adequada
- Estados visuais para foco, hover e disabled

### Boas Práticas

```tsx
// Sempre forneça labels descritivos
<InputField
  label="Email do usuário"
  aria-describedby="email-hint"
/>

// Use aria-label para ícones
<IconButton aria-label="Fechar diálogo">
  <IconX />
</IconButton>

// Indique estados de loading
<Button isDisabled={isLoading}>
  {isLoading ? 'Carregando...' : 'Enviar'}
</Button>
```

---

## Padrões de Uso Comuns

### Formulário Completo

```tsx
function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: '',
    message: '',
    subscribe: false,
  });

  return (
    <form onSubmit={handleSubmit}>
      <Flex direction="column" gap="600">
        <InputField
          label="Nome"
          value={formData.name}
          onChange={(value) => setFormData(prev => ({ ...prev, name: value }))}
          isRequired
        />
        
        <InputField
          label="Email"
          type="email"
          value={formData.email}
          onChange={(value) => setFormData(prev => ({ ...prev, email: value }))}
          isRequired
        />
        
        <SelectField
          label="Categoria"
          selectedKey={formData.category}
          onSelectionChange={(value) => setFormData(prev => ({ ...prev, category: value }))}
        >
          <SelectItem id="support">Suporte</SelectItem>
          <SelectItem id="sales">Vendas</SelectItem>
          <SelectItem id="feedback">Feedback</SelectItem>
        </SelectField>
        
        <TextareaField
          label="Mensagem"
          value={formData.message}
          onChange={(value) => setFormData(prev => ({ ...prev, message: value }))}
          rows={5}
        />
        
        <CheckboxField
          label="Quero receber notícias por email"
          isSelected={formData.subscribe}
          onChange={(checked) => setFormData(prev => ({ ...prev, subscribe: checked }))}
        />
        
        <ButtonGroup align="end">
          <Button type="button" variant="subtle">Cancelar</Button>
          <Button type="submit" variant="primary">Enviar</Button>
        </ButtonGroup>
      </Flex>
    </form>
  );
}
```

### Layout de Página Responsivo

```tsx
function PageLayout() {
  const { isMobile } = useMediaQuery();

  return (
    <Flex direction="column" style={{ minHeight: '100vh' }}>
      <Header />
      
      <Flex
        direction={isMobile ? 'column' : 'row'}
        gap="600"
        container
        style={{ flex: 1 }}
      >
        {!isMobile && (
          <FlexItem size="minor">
            <Sidebar />
          </FlexItem>
        )}
        
        <FlexItem size={isMobile ? 'full' : 'major'}>
          <MainContent />
        </FlexItem>
      </Flex>
      
      <Footer />
    </Flex>
  );
}
```

### Galeria de Produtos

```tsx
function ProductGallery({ products }) {
  return (
    <Section>
      <Text variant="heading">Nossos Produtos</Text>
      
      <Grid
        columns="repeat(auto-fill, minmax(280px, 1fr))"
        gap="600"
      >
        {products.map(product => (
          <div key={product.id}>
            <Image src={product.image} alt={product.name} />
            <Flex direction="column" gap="200">
              <Text variant="subheading">{product.name}</Text>
              <Text variant="body">{product.price}</Text>
              <Button variant="primary">Adicionar ao Carrinho</Button>
            </Flex>
          </div>
        ))}
      </Grid>
    </Section>
  );
}
```

---

## Referências

- [Storybook do SDS](https://figma.github.io/sds/storybook)
- [Arquivo do Figma](https://www.figma.com/community/file/1380235722331273046/simple-design-system)
- [React Aria Components](https://react-spectrum.adobe.com/react-aria/index.html)
- [Documentação do Code Connect](https://github.com/figma/code-connect)

---

## Contribuindo

Para contribuir com novos componentes ou melhorias:

1. Siga o padrão de estrutura de diretórios existente
2. Adicione stories no Storybook em `src/stories/`
3. Crie documentação Code Connect em `src/figma/`
4. Garanta acessibilidade e responsividade
5. Adicione testes quando apropriado

---

## Suporte

Para questões e suporte:

- Abra uma issue no repositório
- Consulte o Storybook para exemplos interativos
- Revise o arquivo do Figma para especificações de design
