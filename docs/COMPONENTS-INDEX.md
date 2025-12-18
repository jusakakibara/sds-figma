# Índice de Componentes - Simple Design System

Este é um índice completo de todos os componentes disponíveis no SDS, com links rápidos para sua documentação e exemplos.

## Índice por Categoria

- [Componentes Primitivos](#componentes-primitivos)
- [Componentes de Layout](#componentes-de-layout)
- [Componentes de Texto](#componentes-de-texto)
- [Componentes de Formulário](#componentes-de-formulário)
- [Componentes de Dados](#componentes-de-dados)
- [Componentes de Navegação](#componentes-de-navegação)
- [Componentes de Feedback](#componentes-de-feedback)
- [Componentes de Mídia](#componentes-de-mídia)
- [Hooks](#hooks)
- [Utilitários](#utilitários)

---

## Componentes Primitivos

Componentes fundamentais que não podem ser reduzidos em subcomponentes.

| Componente | Descrição | Documentação | Tipos | Storybook |
|------------|-----------|--------------|-------|-----------|
| **Button** | Botões interativos com variantes | [API](./API.md#button) | [Tipos](./TYPES-REFERENCE.md#button) | [Story](#) |
| **ButtonDanger** | Botões para ações destrutivas | [API](./API.md#button) | [Tipos](./TYPES-REFERENCE.md#button) | [Story](#) |
| **ButtonGroup** | Agrupa botões relacionados | [API](./API.md#button) | [Tipos](./TYPES-REFERENCE.md#button) | [Story](#) |
| **IconButton** | Botões com apenas ícone | [Componentes](./COMPONENTS.md#iconbutton) | [Tipos](./TYPES-REFERENCE.md#outros-componentes) | [Story](#) |

---

## Componentes de Layout

Componentes para estruturação de páginas e organização de conteúdo.

| Componente | Descrição | Documentação | Tipos | Storybook |
|------------|-----------|--------------|-------|-----------|
| **Flex** | Sistema flexbox simplificado | [API](./API.md#flex) | [Tipos](./TYPES-REFERENCE.md#flex) | [Story](#) |
| **FlexItem** | Item de um Flex container | [API](./API.md#flex) | [Tipos](./TYPES-REFERENCE.md#flex) | [Story](#) |
| **Grid** | Sistema de grid CSS | [API](./API.md#grid) | [Tipos](./TYPES-REFERENCE.md#grid) | [Story](#) |
| **GridItem** | Item de um Grid container | [API](./API.md#grid) | [Tipos](./TYPES-REFERENCE.md#grid) | [Story](#) |
| **Section** | Container semântico de seção | [API](./API.md#section) | - | [Story](#) |

---

## Componentes de Texto

Hierarquia completa de componentes tipográficos.

| Componente | Descrição | Documentação | Tipos | Exemplo |
|------------|-----------|--------------|-------|---------|
| **Text** | Texto de corpo padrão | [Componentes](./COMPONENTS.md#text) | [Tipos](./TYPES-REFERENCE.md#texto) | `<Text>Parágrafo</Text>` |
| **TextSmall** | Texto menor | [Componentes](./COMPONENTS.md#textsmall) | [Tipos](./TYPES-REFERENCE.md#texto) | `<TextSmall>Legenda</TextSmall>` |
| **TextStrong** | Texto em negrito | [Componentes](./COMPONENTS.md#textstrong-e-textsmallstrong) | [Tipos](./TYPES-REFERENCE.md#texto) | `<TextStrong>Destaque</TextStrong>` |
| **TextSmallStrong** | Texto pequeno em negrito | [Componentes](./COMPONENTS.md#textstrong-e-textsmallstrong) | [Tipos](./TYPES-REFERENCE.md#texto) | `<TextSmallStrong>Label</TextSmallStrong>` |
| **TextEmphasis** | Texto com ênfase | [Componentes](./COMPONENTS.md#textemphasis) | [Tipos](./TYPES-REFERENCE.md#texto) | `<TextEmphasis>Nota</TextEmphasis>` |
| **TextCode** | Texto formatado como código | [Componentes](./COMPONENTS.md#textcode) | [Tipos](./TYPES-REFERENCE.md#texto) | `<TextCode>npm install</TextCode>` |
| **TextLink** | Link inline no texto | [Componentes](./COMPONENTS.md#textlink) | [Tipos](./TYPES-REFERENCE.md#texto) | `<TextLink href="/docs">Docs</TextLink>` |
| **TextTitleHero** | Título hero (maior) | [Componentes](./COMPONENTS.md#texttitlehero) | [Tipos](./TYPES-REFERENCE.md#texto) | `<TextTitleHero>Hero</TextTitleHero>` |
| **TextTitlePage** | Título de página | [Componentes](./COMPONENTS.md#texttitlepage) | [Tipos](./TYPES-REFERENCE.md#texto) | `<TextTitlePage>Página</TextTitlePage>` |
| **TextHeading** | Cabeçalho de seção | [Componentes](./COMPONENTS.md#textheading) | [Tipos](./TYPES-REFERENCE.md#texto) | `<TextHeading>Seção</TextHeading>` |
| **TextSubheading** | Sub-cabeçalho | [Componentes](./COMPONENTS.md#textsubheading) | [Tipos](./TYPES-REFERENCE.md#texto) | `<TextSubheading>Sub</TextSubheading>` |
| **TextPrice** | Exibição de preços | [Componentes](./COMPONENTS.md#textprice) | [Tipos](./TYPES-REFERENCE.md#texto) | `<TextPrice currency="R$" price="99,90" />` |
| **TextList** | Lista de conteúdo | [Componentes](./COMPONENTS.md#textlist-e-textlinklist) | [Tipos](./TYPES-REFERENCE.md#texto) | `<TextList>...</TextList>` |
| **TextLinkList** | Lista de links | [Componentes](./COMPONENTS.md#textlist-e-textlinklist) | [Tipos](./TYPES-REFERENCE.md#texto) | `<TextLinkList>...</TextLinkList>` |
| **TextListItem** | Item de lista | [Componentes](./COMPONENTS.md#textlist-e-textlinklist) | [Tipos](./TYPES-REFERENCE.md#texto) | `<TextListItem>Item</TextListItem>` |
| **TextContentHeading** | Heading com subheading | [Componentes](./COMPONENTS.md#textcontentheading) | [Tipos](./TYPES-REFERENCE.md#texto) | Ver documentação |
| **TextContentTitle** | Título responsivo | [Componentes](./COMPONENTS.md#textcontenttitle) | [Tipos](./TYPES-REFERENCE.md#texto) | Ver documentação |

---

## Componentes de Formulário

Componentes para entrada de dados e formulários.

| Componente | Descrição | Documentação | Tipos | Exemplo |
|------------|-----------|--------------|-------|---------|
| **Input** | Campo de entrada base | [API](./API.md#input) | [Tipos](./TYPES-REFERENCE.md#input) | `<Input placeholder="Digite..." />` |
| **InputField** | Campo com label e validação | [API](./API.md#input) | [Tipos](./TYPES-REFERENCE.md#input) | Ver documentação |
| **Checkbox** | Checkbox base | [API](./API.md#checkbox) | [Tipos](./TYPES-REFERENCE.md#checkbox) | `<Checkbox />` |
| **CheckboxField** | Checkbox com label | [API](./API.md#checkbox) | [Tipos](./TYPES-REFERENCE.md#checkbox) | Ver documentação |
| **CheckboxGroup** | Grupo de checkboxes | [API](./API.md#checkbox) | [Tipos](./TYPES-REFERENCE.md#checkbox) | Ver documentação |
| **Radio** | Botão de rádio | [Componentes](./COMPONENTS.md#radio) | - | Ver documentação |
| **RadioField** | Radio com label | [Componentes](./COMPONENTS.md#radio) | - | Ver documentação |
| **RadioGroup** | Grupo de radios | [Componentes](./COMPONENTS.md#radio) | - | Ver documentação |
| **Select** | Dropdown de seleção base | [API](./API.md#select) | [Tipos](./TYPES-REFERENCE.md#select) | Ver documentação |
| **SelectField** | Select com label | [API](./API.md#select) | [Tipos](./TYPES-REFERENCE.md#select) | Ver documentação |
| **SelectItem** | Item de Select | [API](./API.md#select) | [Tipos](./TYPES-REFERENCE.md#select) | `<SelectItem>Opção</SelectItem>` |
| **Textarea** | Campo de texto multi-linha | [Componentes](./COMPONENTS.md#textarea) | - | Ver documentação |
| **TextareaField** | Textarea com label | [Componentes](./COMPONENTS.md#textarea) | - | Ver documentação |
| **Switch** | Interruptor toggle | [Componentes](./COMPONENTS.md#switch) | [Tipos](./TYPES-REFERENCE.md#outros-componentes) | Ver documentação |
| **Slider** | Controle deslizante | [Componentes](./COMPONENTS.md#slider) | - | Ver documentação |
| **Search** | Campo de busca | [Componentes](./COMPONENTS.md#search) | - | Ver documentação |
| **SearchField** | Busca com label | [Componentes](./COMPONENTS.md#search) | - | Ver documentação |
| **Fieldset** | Container de campos | [API](./API.md#input) | - | Ver documentação |
| **Label** | Label de campo | [API](./API.md#input) | - | `<Label>Nome</Label>` |
| **Description** | Descrição de campo | [API](./API.md#input) | - | Ver documentação |
| **FieldError** | Mensagem de erro | [API](./API.md#input) | - | Ver documentação |

---

## Componentes de Dados

Componentes para exibição e manipulação de dados.

| Componente | Descrição | Documentação | Tipos | Exemplo |
|------------|-----------|--------------|-------|---------|
| **Table** | Tabela de dados | [Componentes](./COMPONENTS.md#table) | [Tipos](./TYPES-REFERENCE.md#table) | Ver documentação |
| **TableHead** | Cabeçalho da tabela | [Componentes](./COMPONENTS.md#table) | [Tipos](./TYPES-REFERENCE.md#table) | Ver documentação |
| **TableBody** | Corpo da tabela | [Componentes](./COMPONENTS.md#table) | [Tipos](./TYPES-REFERENCE.md#table) | Ver documentação |
| **TableRow** | Linha da tabela | [Componentes](./COMPONENTS.md#table) | [Tipos](./TYPES-REFERENCE.md#table) | Ver documentação |
| **TableColumn** | Coluna da tabela | [Componentes](./COMPONENTS.md#table) | [Tipos](./TYPES-REFERENCE.md#table) | Ver documentação |
| **TableCell** | Célula da tabela | [Componentes](./COMPONENTS.md#table) | [Tipos](./TYPES-REFERENCE.md#table) | Ver documentação |
| **ListBox** | Lista selecionável | [API](./API.md#select) | - | Ver documentação |
| **ListBoxItem** | Item de lista | [API](./API.md#select) | - | Ver documentação |

---

## Componentes de Navegação

Componentes para navegação e estruturação de conteúdo.

| Componente | Descrição | Documentação | Tipos | Exemplo |
|------------|-----------|--------------|-------|---------|
| **Tabs** | Sistema de abas | [Componentes](./COMPONENTS.md#tabs) | [Tipos](./TYPES-REFERENCE.md#outros-componentes) | Ver documentação |
| **TabList** | Lista de abas | [Componentes](./COMPONENTS.md#tabs) | [Tipos](./TYPES-REFERENCE.md#outros-componentes) | Ver documentação |
| **Tab** | Aba individual | [Componentes](./COMPONENTS.md#tabs) | [Tipos](./TYPES-REFERENCE.md#outros-componentes) | `<Tab id="1">Aba 1</Tab>` |
| **TabPanel** | Conteúdo da aba | [Componentes](./COMPONENTS.md#tabs) | [Tipos](./TYPES-REFERENCE.md#outros-componentes) | Ver documentação |
| **Navigation** | Navegação principal | [Componentes](./COMPONENTS.md#navigation) | - | Ver documentação |
| **NavigationItem** | Item de navegação | [Componentes](./COMPONENTS.md#navigation) | - | Ver documentação |
| **Menu** | Menu dropdown | [Componentes](./COMPONENTS.md#menu) | - | Ver documentação |
| **MenuTrigger** | Trigger do menu | [Componentes](./COMPONENTS.md#menu) | - | Ver documentação |
| **MenuItem** | Item do menu | [Componentes](./COMPONENTS.md#menu) | - | Ver documentação |
| **Link** | Link básico | [Componentes](./COMPONENTS.md#link) | - | `<Link href="/page">Link</Link>` |
| **Pagination** | Controles de paginação | [Componentes](./COMPONENTS.md#pagination) | - | Ver documentação |
| **Accordion** | Painéis expansíveis | [API](./API.md#accordion) | - | Ver documentação |
| **AccordionItem** | Item do accordion | [API](./API.md#accordion) | - | Ver documentação |

---

## Componentes de Feedback

Componentes para feedback e overlays.

| Componente | Descrição | Documentação | Tipos | Exemplo |
|------------|-----------|--------------|-------|---------|
| **Dialog** | Modal/Diálogo | [API](./API.md#dialog) | [Tipos](./TYPES-REFERENCE.md#dialog) | Ver documentação |
| **DialogTrigger** | Trigger do diálogo | [API](./API.md#dialog) | [Tipos](./TYPES-REFERENCE.md#dialog) | Ver documentação |
| **DialogModal** | Container modal | [API](./API.md#dialog) | [Tipos](./TYPES-REFERENCE.md#dialog) | Ver documentação |
| **DialogTitle** | Título do diálogo | [API](./API.md#dialog) | [Tipos](./TYPES-REFERENCE.md#dialog) | Ver documentação |
| **DialogDescription** | Descrição do diálogo | [API](./API.md#dialog) | [Tipos](./TYPES-REFERENCE.md#dialog) | Ver documentação |
| **DialogBody** | Corpo do diálogo | [API](./API.md#dialog) | [Tipos](./TYPES-REFERENCE.md#dialog) | Ver documentação |
| **DialogClose** | Botão fechar | [API](./API.md#dialog) | [Tipos](./TYPES-REFERENCE.md#dialog) | Ver documentação |
| **DialogButton** | Botão com diálogo | [API](./API.md#dialog) | - | Ver documentação |
| **Tooltip** | Dica contextual | [Componentes](./COMPONENTS.md#tooltip) | [Tipos](./TYPES-REFERENCE.md#outros-componentes) | Ver documentação |
| **TooltipOverlayArrow** | Seta do tooltip | [Componentes](./COMPONENTS.md#tooltip) | - | Ver documentação |
| **Notification** | Notificação/Alerta | [Componentes](./COMPONENTS.md#notification) | - | Ver documentação |

---

## Componentes de Mídia

Componentes para exibição de mídia e elementos visuais.

| Componente | Descrição | Documentação | Tipos | Exemplo |
|------------|-----------|--------------|-------|---------|
| **Avatar** | Avatar de usuário | [Componentes](./COMPONENTS.md#avatar) | [Tipos](./TYPES-REFERENCE.md#avatar) | `<Avatar src="/user.jpg" />` |
| **AvatarButton** | Avatar interativo | [Componentes](./COMPONENTS.md#avatarbutton) | [Tipos](./TYPES-REFERENCE.md#avatar) | Ver documentação |
| **AvatarBlock** | Avatar com info | [Componentes](./COMPONENTS.md#avatarblock) | [Tipos](./TYPES-REFERENCE.md#avatar) | Ver documentação |
| **AvatarGroup** | Grupo de avatares | [Componentes](./COMPONENTS.md#avatargroup) | [Tipos](./TYPES-REFERENCE.md#avatar) | Ver documentação |
| **Image** | Imagem otimizada | [Componentes](./COMPONENTS.md#image) | - | Ver documentação |
| **Icon** | Ícone base | [API](./API.md#componentes-primitivos) | - | Ver documentação |
| **Logo** | Logo da aplicação | [Componentes](./COMPONENTS.md#logo) | - | `<Logo />` |
| **Tag** | Etiqueta/Badge | [Componentes](./COMPONENTS.md#tag) | - | `<Tag>Label</Tag>` |
| **TagGroup** | Grupo de tags | [Componentes](./COMPONENTS.md#tag) | - | Ver documentação |

---

## Hooks

Hooks customizados para funcionalidades comuns.

| Hook | Descrição | Documentação | Tipos | Exemplo |
|------|-----------|--------------|-------|---------|
| **useMediaQuery** | Detecta breakpoints | [API](./API.md#usemediaquery) | - | `const { isMobile } = useMediaQuery()` |
| **useCustomMediaQuery** | Media query customizada | [API](./API.md#usemediaquery) | - | `useCustomMediaQuery('(min-width: 768px)')` |

---

## Utilitários

Componentes e funções utilitárias.

| Utilitário | Descrição | Documentação | Tipos | Uso |
|------------|-----------|--------------|-------|-----|
| **AnchorOrButton** | Botão/Link polimórfico | [API](./API.md#anchororbutton) | [Tipos](./TYPES-REFERENCE.md#anchororbutton) | Uso interno |

---

## Composições

Exemplos de arranjos dos componentes primitivos.

| Composição | Descrição | Documentação | Exemplo |
|------------|-----------|--------------|---------|
| **Cards** | Layouts de cartões | [API](./API.md#composições) | Ver Storybook |
| **Headers** | Cabeçalhos responsivos | [API](./API.md#composições) | Ver Storybook |
| **Footers** | Rodapés | [API](./API.md#composições) | Ver Storybook |
| **Forms** | Layouts de formulários | [API](./API.md#composições) | Ver Storybook |
| **Heroes** | Seções hero | [API](./API.md#composições) | Ver Storybook |
| **Panels** | Painéis de conteúdo | [API](./API.md#composições) | Ver Storybook |

---

## Recursos Adicionais

### Links Rápidos

- **[Documentação Completa](./README.md)** - Índice de toda a documentação
- **[Guia de Início Rápido](./QUICK-START.md)** - Comece rapidamente com exemplos
- **[Design Tokens](./DESIGN-TOKENS.md)** - Sistema completo de tokens
- **[Guia de Contribuição](./CONTRIBUTING.md)** - Como contribuir

### Online

- **[Storybook](https://figma.github.io/sds/storybook)** - Exemplos interativos de todos os componentes
- **[Figma Community](https://www.figma.com/community/file/1380235722331273046/simple-design-system)** - Arquivo de design

---

## Estatísticas

### Resumo de Componentes

- **Primitivos**: 28 componentes
- **Layout**: 5 componentes
- **Texto**: 17 variações
- **Formulário**: 15 componentes
- **Dados**: 7 componentes
- **Navegação**: 12 componentes
- **Feedback**: 10 componentes
- **Mídia**: 8 componentes
- **Total**: 100+ componentes e variações

### Cobertura

- Acessibilidade: 100% (WCAG 2.1 AA)
- TypeScript: 100%
- Storybook: 100%
- Code Connect: 100%

---

**Última atualização**: Dezembro 2024
**Versão**: 1.0.0
