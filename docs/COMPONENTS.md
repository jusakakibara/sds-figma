# Guia de Componentes - Simple Design System

## Índice

- [Componentes de Texto](#componentes-de-texto)
- [Avatar](#avatar)
- [Table](#table)
- [Tabs](#tabs)
- [Tooltip](#tooltip)
- [Menu](#menu)
- [Navigation](#navigation)
- [Notification](#notification)
- [Pagination](#pagination)
- [Radio](#radio)
- [Search](#search)
- [Slider](#slider)
- [Switch](#switch)
- [Tag](#tag)
- [Textarea](#textarea)
- [IconButton](#iconbutton)
- [Image](#image)
- [Link](#link)
- [Logo](#logo)

---

## Componentes de Texto

O SDS oferece uma hierarquia completa de componentes de texto para todas as necessidades tipográficas.

### Hierarquia de Títulos

#### TextTitleHero

O maior nível de título, usado para títulos de hero sections.

```typescript
type TextTitleHeroProps = {
  elementType?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  lineClamp?: number; // Trunca após N linhas
}
```

```tsx
<TextTitleHero>
  Transforme seu negócio com tecnologia
</TextTitleHero>

// Título truncado em 2 linhas
<TextTitleHero lineClamp={2}>
  Este é um título muito longo que será truncado após duas linhas
</TextTitleHero>
```

#### TextTitlePage

Título de nível de página.

```tsx
<TextTitlePage elementType="h1">
  Bem-vindo à sua Dashboard
</TextTitlePage>
```

#### TextHeading

Cabeçalho de seção.

```tsx
<TextHeading>Produtos em Destaque</TextHeading>
```

#### TextSubheading

Sub-cabeçalho para conteúdo adicional.

```tsx
<TextSubheading>
  Explore nossa coleção de produtos premium
</TextSubheading>
```

### Componentes de Corpo de Texto

#### Text

Texto de corpo padrão.

```typescript
type TextProps = {
  elementType?: string; // padrão: 'p'
  lineHeight?: 'body' | 'single';
  lineClamp?: number;
}
```

```tsx
// Parágrafo padrão
<Text>
  Este é um parágrafo de texto normal com altura de linha padrão.
</Text>

// Com altura de linha compacta
<Text lineHeight="single">
  Texto com espaçamento reduzido entre linhas.
</Text>
```

#### TextSmall

Texto menor para informações secundárias.

```tsx
<TextSmall>Última atualização: 10 de dezembro de 2024</TextSmall>
```

#### TextStrong e TextSmallStrong

Texto em negrito para ênfase.

```tsx
<Text>
  Preço: <TextStrong>R$ 99,90</TextStrong>
</Text>

<TextSmall>
  Estoque: <TextSmallStrong>Limitado</TextSmallStrong>
</TextSmall>
```

#### TextEmphasis

Texto com ênfase visual (geralmente itálico).

```tsx
<TextEmphasis>
  Nota: Este produto está em promoção
</TextEmphasis>
```

#### TextCode

Texto formatado como código.

```tsx
<Text>
  Execute o comando <TextCode>npm install</TextCode> para instalar.
</Text>
```

#### TextLink

Link inline no corpo do texto.

```tsx
<Text>
  Para mais informações, visite{' '}
  <TextLink href="/docs">nossa documentação</TextLink>.
</Text>
```

### Componentes Especializados

#### TextPrice

Componente dedicado para exibição de preços.

```typescript
type TextPriceProps = {
  currency: string;
  price: string;
  label?: string;
  size?: 'small' | 'large';
}
```

```tsx
// Preço grande (padrão)
<TextPrice currency="R$" price="199,90" />

// Preço pequeno com label
<TextPrice
  currency="R$"
  price="49,90"
  label="por mês"
  size="small"
/>
```

#### TextList e TextLinkList

Listas de conteúdo ou links.

```tsx
// Lista padrão
<TextList title="Características">
  <TextListItem>Design responsivo</TextListItem>
  <TextListItem>Acessível</TextListItem>
  <TextListItem>Customizável</TextListItem>
</TextList>

// Lista de links
<TextLinkList title="Links Úteis" density="tight">
  <TextListItem>
    <Link href="/about">Sobre</Link>
  </TextListItem>
  <TextListItem>
    <Link href="/contact">Contato</Link>
  </TextListItem>
</TextLinkList>
```

#### TextContentHeading

Combinação de heading e subheading com espaçamento consistente.

```tsx
<TextContentHeading
  heading="Nossa Missão"
  subheading="Criar produtos que impactam positivamente a vida das pessoas"
  align="center"
/>
```

#### TextContentTitle

Combinação responsiva de título e subtítulo (adapta tamanho para mobile).

```tsx
<TextContentTitle
  title="Tecnologia que Transforma"
  subtitle="Soluções inovadoras para o mercado moderno"
  align="center"
/>
```

---

## Avatar

Componentes para exibição de avatares de usuários.

### Avatar Básico

```typescript
type AvatarProps = {
  src?: string | null;
  square?: boolean;
  initials?: string;
  alt?: string;
  size?: 'small' | 'medium' | 'large';
}
```

```tsx
// Avatar com imagem
<Avatar
  src="/user.jpg"
  alt="João Silva"
  size="medium"
/>

// Avatar com iniciais (fallback quando não há imagem)
<Avatar
  initials="JS"
  alt="João Silva"
/>

// Avatar quadrado
<Avatar
  src="/company.jpg"
  square
  size="large"
/>
```

### AvatarButton

Avatar interativo que funciona como botão ou link.

```tsx
// Avatar como botão
<AvatarButton
  src="/user.jpg"
  alt="Perfil"
  onClick={openProfile}
/>

// Avatar como link
<AvatarButton
  initials="JS"
  href="/profile"
  alt="Ver perfil"
/>
```

### AvatarBlock

Avatar com título e descrição.

```tsx
<AvatarBlock
  title="João Silva"
  description="Desenvolvedor Frontend"
>
  <Avatar src="/user.jpg" alt="João Silva" />
</AvatarBlock>
```

### AvatarGroup

Grupo de avatares com limite de exibição.

```tsx
<AvatarGroup max={3} spacing="negative-200">
  <Avatar src="/user1.jpg" alt="Usuário 1" />
  <Avatar src="/user2.jpg" alt="Usuário 2" />
  <Avatar src="/user3.jpg" alt="Usuário 3" />
  <Avatar src="/user4.jpg" alt="Usuário 4" />
  <Avatar src="/user5.jpg" alt="Usuário 5" />
</AvatarGroup>
// Exibe: 3 avatares + "+2"
```

Opções de espaçamento:
- `100`, `200`, `300`: Espaçamento positivo (avatares separados)
- `negative-100`, `negative-200`, `negative-300`: Sobreposição (avatares empilhados)

---

## Table

Componente de tabela com suporte a ordenação, seleção e drag & drop.

### Propriedades

```typescript
type TableProps = {
  bleed?: boolean;      // Remove padding lateral
  dense?: boolean;      // Reduz espaçamento
  grid?: boolean;       // Adiciona bordas de grid
  striped?: boolean;    // Linhas alternadas
  selectionMode?: 'none' | 'single' | 'multiple';
  sortDescriptor?: { column: string; direction: 'ascending' | 'descending' };
  onSortChange?: (descriptor) => void;
}
```

### Exemplo Básico

```tsx
<Table>
  <TableHead>
    <TableColumn>Nome</TableColumn>
    <TableColumn>Email</TableColumn>
    <TableColumn align="right">Status</TableColumn>
  </TableHead>
  <TableBody>
    <TableRow>
      <TableCell>João Silva</TableCell>
      <TableCell>joao@email.com</TableCell>
      <TableCell align="right">Ativo</TableCell>
    </TableRow>
    <TableRow>
      <TableCell>Maria Santos</TableCell>
      <TableCell>maria@email.com</TableCell>
      <TableCell align="right">Inativo</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

### Tabela com Ordenação

```tsx
function SortableTable() {
  const [sortDescriptor, setSortDescriptor] = useState({
    column: 'name',
    direction: 'ascending'
  });

  return (
    <Table
      sortDescriptor={sortDescriptor}
      onSortChange={setSortDescriptor}
    >
      <TableHead>
        <TableColumn id="name" allowsSorting>Nome</TableColumn>
        <TableColumn id="email" allowsSorting>Email</TableColumn>
        <TableColumn id="date" allowsSorting align="right">Data</TableColumn>
      </TableHead>
      <TableBody>
        {sortedData.map(item => (
          <TableRow key={item.id}>
            <TableCell>{item.name}</TableCell>
            <TableCell>{item.email}</TableCell>
            <TableCell align="right">{item.date}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
```

### Tabela com Seleção

```tsx
function SelectableTable() {
  const [selectedKeys, setSelectedKeys] = useState(new Set());

  return (
    <Table
      selectionMode="multiple"
      selectedKeys={selectedKeys}
      onSelectionChange={setSelectedKeys}
    >
      <TableHead>
        <TableColumn>Produto</TableColumn>
        <TableColumn align="right">Preço</TableColumn>
      </TableHead>
      <TableBody>
        <TableRow id="1">
          <TableCell>Produto A</TableCell>
          <TableCell align="right">R$ 99,90</TableCell>
        </TableRow>
        <TableRow id="2">
          <TableCell>Produto B</TableCell>
          <TableCell align="right">R$ 149,90</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}
```

### Estilos de Tabela

```tsx
// Tabela compacta com grid
<Table dense grid>
  {/* conteúdo */}
</Table>

// Tabela listrada sem padding lateral
<Table striped bleed>
  {/* conteúdo */}
</Table>
```

---

## Tabs

Sistema de abas para organização de conteúdo.

### Exemplo Básico

```tsx
<Tabs>
  <TabList>
    <Tab id="overview">Visão Geral</Tab>
    <Tab id="analytics">Análises</Tab>
    <Tab id="settings">Configurações</Tab>
  </TabList>
  
  <TabPanel id="overview">
    <Text>Conteúdo da visão geral...</Text>
  </TabPanel>
  
  <TabPanel id="analytics">
    <Text>Conteúdo de análises...</Text>
  </TabPanel>
  
  <TabPanel id="settings">
    <Text>Conteúdo de configurações...</Text>
  </TabPanel>
</Tabs>
```

### Tabs Controladas

```tsx
function ControlledTabs() {
  const [selected, setSelected] = useState('overview');

  return (
    <Tabs selectedKey={selected} onSelectionChange={setSelected}>
      <TabList>
        <Tab id="overview">Visão Geral</Tab>
        <Tab id="details">Detalhes</Tab>
      </TabList>
      
      <TabPanel id="overview">
        <TextHeading>Visão Geral</TextHeading>
        <Text>Conteúdo resumido...</Text>
      </TabPanel>
      
      <TabPanel id="details">
        <TextHeading>Detalhes</TextHeading>
        <Text>Informações detalhadas...</Text>
      </TabPanel>
    </Tabs>
  );
}
```

### Tabs com Conteúdo Dinâmico

```tsx
const categories = [
  { id: 'tech', name: 'Tecnologia', content: <TechContent /> },
  { id: 'design', name: 'Design', content: <DesignContent /> },
  { id: 'business', name: 'Negócios', content: <BusinessContent /> },
];

<Tabs>
  <TabList>
    {categories.map(cat => (
      <Tab key={cat.id} id={cat.id}>{cat.name}</Tab>
    ))}
  </TabList>
  
  {categories.map(cat => (
    <TabPanel key={cat.id} id={cat.id}>
      {cat.content}
    </TabPanel>
  ))}
</Tabs>
```

---

## Tooltip

Dicas contextuais que aparecem ao passar o mouse ou focar.

### Propriedades

```typescript
type TooltipProps = {
  children: React.ReactNode;
  offset?: number; // Distância do trigger (padrão: 16px)
  placement?: 'top' | 'bottom' | 'left' | 'right';
}
```

### Exemplos de Uso

```tsx
import { TooltipTrigger } from 'react-aria-components';

// Tooltip básico
<TooltipTrigger>
  <Button>Hover me</Button>
  <Tooltip>
    Esta é uma dica útil
  </Tooltip>
</TooltipTrigger>

// Tooltip em ícone
<TooltipTrigger>
  <IconButton aria-label="Ajuda">
    <IconHelp />
  </IconButton>
  <Tooltip placement="top">
    Clique para obter ajuda
  </Tooltip>
</TooltipTrigger>

// Tooltip com conteúdo rico
<TooltipTrigger>
  <Button variant="subtle">Informações</Button>
  <Tooltip>
    <TextStrong>Dica Pro:</TextStrong>
    <Text>Use atalhos de teclado para navegar mais rápido</Text>
  </Tooltip>
</TooltipTrigger>
```

---

## Outros Componentes Essenciais

### Menu

Sistema de menu dropdown.

```tsx
import { MenuTrigger, Menu, MenuItem } from 'primitives';

<MenuTrigger>
  <Button>Opções</Button>
  <Menu>
    <MenuItem onAction={() => handleEdit()}>Editar</MenuItem>
    <MenuItem onAction={() => handleDuplicate()}>Duplicar</MenuItem>
    <MenuItem onAction={() => handleDelete()}>Excluir</MenuItem>
  </Menu>
</MenuTrigger>
```

### Navigation

Componente de navegação principal.

```tsx
import { Navigation, NavigationItem } from 'primitives';

<Navigation>
  <NavigationItem href="/">Home</NavigationItem>
  <NavigationItem href="/products">Produtos</NavigationItem>
  <NavigationItem href="/about">Sobre</NavigationItem>
  <NavigationItem href="/contact">Contato</NavigationItem>
</Navigation>
```

### Notification

Sistema de notificações/alertas.

```tsx
import { Notification } from 'primitives';

<Notification variant="success">
  Operação realizada com sucesso!
</Notification>

<Notification variant="error">
  Erro ao processar solicitação.
</Notification>

<Notification variant="warning">
  Atenção: Algumas configurações precisam ser revisadas.
</Notification>

<Notification variant="info">
  Nova versão disponível.
</Notification>
```

### Pagination

Controles de paginação.

```tsx
import { Pagination } from 'primitives';

function PaginatedList() {
  const [page, setPage] = useState(1);
  const totalPages = 10;

  return (
    <>
      <List items={getCurrentPageItems(page)} />
      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </>
  );
}
```

### Radio

Botões de rádio para seleção única.

```tsx
import { RadioGroup, RadioField } from 'primitives';

<RadioGroup
  label="Escolha um plano"
  value={selectedPlan}
  onChange={setSelectedPlan}
>
  <RadioField value="basic">Básico - R$ 29/mês</RadioField>
  <RadioField value="pro">Pro - R$ 79/mês</RadioField>
  <RadioField value="enterprise">Enterprise - R$ 199/mês</RadioField>
</RadioGroup>
```

### Search

Campo de busca especializado.

```tsx
import { SearchField } from 'primitives';

<SearchField
  label="Buscar produtos"
  placeholder="Digite para buscar..."
  value={searchTerm}
  onChange={setSearchTerm}
  onSubmit={handleSearch}
/>
```

### Slider

Controle deslizante para seleção de valores.

```tsx
import { Slider } from 'primitives';

// Slider simples
<Slider
  label="Volume"
  minValue={0}
  maxValue={100}
  value={volume}
  onChange={setVolume}
/>

// Slider com range
<Slider
  label="Faixa de preço"
  minValue={0}
  maxValue={1000}
  defaultValue={[200, 800]}
  onChange={setPriceRange}
/>
```

### Switch

Interruptor de alternância (toggle).

```tsx
import { Switch } from 'primitives';

<Switch
  isSelected={isEnabled}
  onChange={setIsEnabled}
>
  Habilitar notificações
</Switch>

<Switch
  isSelected={darkMode}
  onChange={setDarkMode}
>
  Modo escuro
</Switch>
```

### Tag

Etiquetas para categorização e filtros.

```tsx
import { Tag, TagGroup } from 'primitives';

// Tags simples
<TagGroup>
  <Tag>React</Tag>
  <Tag>TypeScript</Tag>
  <Tag>Design System</Tag>
</TagGroup>

// Tags removíveis
<TagGroup onRemove={(key) => handleRemoveTag(key)}>
  <Tag id="tag1">Tecnologia</Tag>
  <Tag id="tag2">Design</Tag>
</TagGroup>
```

### Textarea

Campo de texto de múltiplas linhas.

```tsx
import { TextareaField } from 'primitives';

<TextareaField
  label="Comentários"
  placeholder="Digite seus comentários aqui..."
  rows={5}
  value={comments}
  onChange={setComments}
/>

// Com validação
<TextareaField
  label="Descrição"
  isRequired
  minLength={10}
  maxLength={500}
  errorMessage="A descrição deve ter entre 10 e 500 caracteres"
/>
```

### IconButton

Botão com apenas ícone.

```tsx
import { IconButton } from 'primitives';
import { IconTrash, IconEdit, IconPlus } from 'icons';

// Botão de ação
<IconButton aria-label="Adicionar item">
  <IconPlus />
</IconButton>

// Botão com variantes
<IconButton variant="subtle" aria-label="Editar">
  <IconEdit />
</IconButton>

<IconButton variant="danger" aria-label="Excluir">
  <IconTrash />
</IconButton>
```

### Image

Componente de imagem com carregamento otimizado.

```tsx
import { Image } from 'primitives';

<Image
  src="/product.jpg"
  alt="Produto em destaque"
  aspectRatio="16/9"
/>

// Com placeholder
<Image
  src="/hero-image.jpg"
  alt="Banner principal"
  loading="lazy"
  placeholder="/placeholder.jpg"
/>
```

### Link

Componente de link estilizado.

```tsx
import { Link } from 'primitives';

// Link padrão
<Link href="/about">Sobre nós</Link>

// Link externo
<Link href="https://example.com" target="_blank">
  Visite nosso site
</Link>

// Link com ícone
<Link href="/docs">
  <IconArrowRight /> Ver documentação
</Link>
```

### Logo

Componente de logo da aplicação.

```tsx
import { Logo } from 'primitives';

// Logo padrão
<Logo />

// Logo como link
<Logo href="/" />

// Logo com tamanho customizado
<Logo size="large" />
```

---

## Patterns Comuns de Composição

### Card de Produto

```tsx
function ProductCard({ product }) {
  return (
    <Flex direction="column" gap="400">
      <Image src={product.image} alt={product.name} aspectRatio="4/3" />
      <Flex direction="column" gap="200">
        <TextHeading lineClamp={2}>{product.name}</TextHeading>
        <TextSmall lineClamp={3}>{product.description}</TextSmall>
        <TextPrice currency="R$" price={product.price} />
        <ButtonGroup align="justify">
          <Button variant="subtle">Detalhes</Button>
          <Button variant="primary">Comprar</Button>
        </ButtonGroup>
      </Flex>
    </Flex>
  );
}
```

### Perfil de Usuário

```tsx
function UserProfile({ user }) {
  return (
    <Flex gap="400" alignSecondary="center">
      <Avatar src={user.avatar} size="large" alt={user.name} />
      <Flex direction="column" gap="200">
        <TextHeading>{user.name}</TextHeading>
        <Text>{user.role}</Text>
        <TagGroup>
          {user.skills.map(skill => (
            <Tag key={skill}>{skill}</Tag>
          ))}
        </TagGroup>
      </Flex>
    </Flex>
  );
}
```

### Lista com Ações

```tsx
function ItemList({ items, onEdit, onDelete }) {
  return (
    <Table>
      <TableHead>
        <TableColumn>Item</TableColumn>
        <TableColumn>Status</TableColumn>
        <TableColumn align="right">Ações</TableColumn>
      </TableHead>
      <TableBody>
        {items.map(item => (
          <TableRow key={item.id}>
            <TableCell>{item.name}</TableCell>
            <TableCell>
              <Tag>{item.status}</Tag>
            </TableCell>
            <TableCell align="right">
              <Flex gap="200" alignPrimary="end">
                <IconButton
                  aria-label="Editar"
                  onPress={() => onEdit(item.id)}
                >
                  <IconEdit />
                </IconButton>
                <IconButton
                  aria-label="Excluir"
                  variant="danger"
                  onPress={() => onDelete(item.id)}
                >
                  <IconTrash />
                </IconButton>
              </Flex>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
```

---

## Acessibilidade

Todos os componentes incluem suporte completo para:

- Navegação por teclado (Tab, Arrow Keys, Enter, Escape)
- Leitores de tela (ARIA labels e roles)
- Estados de foco visíveis
- Contraste de cores adequado (WCAG AA)

### Boas Práticas

```tsx
// Sempre forneça aria-label para botões de ícone
<IconButton aria-label="Fechar modal">
  <IconX />
</IconButton>

// Use labels descritivos em formulários
<InputField
  label="Endereço de email"
  type="email"
  autoComplete="email"
/>

// Indique estados de carregamento
<Button isDisabled={isLoading}>
  {isLoading ? 'Salvando...' : 'Salvar'}
</Button>
```

---

## Referências Adicionais

- [React Aria Components Documentation](https://react-spectrum.adobe.com/react-aria/)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [MDN Web Docs - Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)
