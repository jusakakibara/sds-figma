# Guia de Início Rápido - Simple Design System

## Índice

- [Instalação](#instalação)
- [Configuração Inicial](#configuração-inicial)
- [Primeiro Componente](#primeiro-componente)
- [Exemplos Práticos](#exemplos-práticos)
  - [Formulário de Login](#formulário-de-login)
  - [Dashboard](#dashboard)
  - [Lista de Produtos](#lista-de-produtos)
  - [Perfil de Usuário](#perfil-de-usuário)
- [Integração com Figma](#integração-com-figma)
- [Temas e Customização](#temas-e-customização)
- [Próximos Passos](#próximos-passos)

---

## Instalação

### Pré-requisitos

- Node.js 16+ instalado
- npm ou yarn

### Clonar o Repositório

```bash
# Clone o repositório
git clone https://github.com/figma/sds.git
cd sds

# Instale as dependências
npm install
```

### Scripts Disponíveis

```bash
# Iniciar servidor de desenvolvimento
npm run app:dev

# Iniciar Storybook
npm run storybook

# Build de produção
npm run build

# Linter
npm run app:lint
```

---

## Configuração Inicial

### Estrutura Básica

Crie um arquivo `App.tsx` básico:

```tsx
import { Button, Text, Flex } from 'primitives';

function App() {
  return (
    <Flex direction="column" gap="400" container>
      <Text variant="heading">Minha Aplicação</Text>
      <Button variant="primary">Começar</Button>
    </Flex>
  );
}

export default App;
```

### Importar Estilos

Certifique-se de importar o arquivo de tema CSS:

```tsx
// main.tsx ou index.tsx
import './theme.css';
import App from './App';
```

---

## Primeiro Componente

Vamos criar um componente de card simples:

```tsx
import { Flex, Text, TextHeading, Button, Image } from 'primitives';

interface CardProps {
  title: string;
  description: string;
  imageUrl: string;
  onAction: () => void;
}

function Card({ title, description, imageUrl, onAction }: CardProps) {
  return (
    <Flex
      direction="column"
      gap="400"
      style={{
        border: '1px solid var(--sds-color-border-default)',
        borderRadius: 'var(--sds-border-radius-medium)',
        padding: 'var(--sds-size-space-600)',
        maxWidth: '400px',
      }}
    >
      <Image src={imageUrl} alt={title} aspectRatio="16/9" />
      
      <Flex direction="column" gap="200">
        <TextHeading>{title}</TextHeading>
        <Text>{description}</Text>
      </Flex>
      
      <Button variant="primary" onPress={onAction}>
        Saiba Mais
      </Button>
    </Flex>
  );
}

export default Card;
```

### Uso do Card

```tsx
function App() {
  return (
    <Flex gap="600" wrap container>
      <Card
        title="Produto 1"
        description="Descrição do produto incrível"
        imageUrl="/product1.jpg"
        onAction={() => console.log('Produto 1 clicado')}
      />
      <Card
        title="Produto 2"
        description="Outro produto fantástico"
        imageUrl="/product2.jpg"
        onAction={() => console.log('Produto 2 clicado')}
      />
    </Flex>
  );
}
```

---

## Exemplos Práticos

### Formulário de Login

```tsx
import { useState } from 'react';
import {
  Flex,
  InputField,
  Button,
  ButtonGroup,
  CheckboxField,
  TextHeading,
  TextLink,
  Text,
} from 'primitives';

function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simular chamada de API
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    console.log('Login:', { email, password, rememberMe });
    setIsLoading(false);
  };

  return (
    <Flex
      direction="column"
      gap="600"
      alignSecondary="center"
      style={{ minHeight: '100vh' }}
    >
      <Flex
        direction="column"
        gap="600"
        style={{
          width: '100%',
          maxWidth: '400px',
          padding: 'var(--sds-size-space-800)',
          border: '1px solid var(--sds-color-border-default)',
          borderRadius: 'var(--sds-border-radius-large)',
        }}
      >
        <TextHeading elementType="h1">Entrar na Conta</TextHeading>
        
        <form onSubmit={handleSubmit}>
          <Flex direction="column" gap="600">
            <InputField
              label="Email"
              type="email"
              value={email}
              onChange={setEmail}
              isRequired
              autoComplete="email"
            />
            
            <InputField
              label="Senha"
              type="password"
              value={password}
              onChange={setPassword}
              isRequired
              autoComplete="current-password"
            />
            
            <Flex alignPrimary="space-between" alignSecondary="center">
              <CheckboxField
                isSelected={rememberMe}
                onChange={setRememberMe}
              >
                Lembrar de mim
              </CheckboxField>
              
              <TextLink href="/forgot-password">
                Esqueceu a senha?
              </TextLink>
            </Flex>
            
            <Button
              type="submit"
              variant="primary"
              isDisabled={isLoading}
            >
              {isLoading ? 'Entrando...' : 'Entrar'}
            </Button>
          </Flex>
        </form>
        
        <Flex gap="200" alignSecondary="center">
          <Text>Não tem uma conta?</Text>
          <TextLink href="/signup">Criar conta</TextLink>
        </Flex>
      </Flex>
    </Flex>
  );
}

export default LoginForm;
```

---

### Dashboard

```tsx
import {
  Flex,
  Grid,
  TextHeading,
  Text,
  TextPrice,
  Button,
  Avatar,
} from 'primitives';
import { IconTrendingUp, IconUsers, IconDollar } from 'icons';

function StatCard({ icon, label, value, trend }: any) {
  return (
    <Flex
      direction="column"
      gap="400"
      style={{
        padding: 'var(--sds-size-space-600)',
        border: '1px solid var(--sds-color-border-default)',
        borderRadius: 'var(--sds-border-radius-medium)',
      }}
    >
      <Flex alignPrimary="space-between" alignSecondary="center">
        <Text>{label}</Text>
        {icon}
      </Flex>
      <TextHeading>{value}</TextHeading>
      {trend && (
        <Flex gap="200" alignSecondary="center">
          <IconTrendingUp size="16" />
          <Text style={{ color: 'var(--sds-color-success)' }}>
            {trend}
          </Text>
        </Flex>
      )}
    </Flex>
  );
}

function Dashboard() {
  return (
    <Flex direction="column" gap="800" container>
      {/* Header */}
      <Flex alignPrimary="space-between" alignSecondary="center">
        <Flex direction="column" gap="200">
          <TextHeading elementType="h1">Dashboard</TextHeading>
          <Text>Bem-vindo de volta! Aqui está um resumo da sua conta.</Text>
        </Flex>
        <Avatar
          src="/user.jpg"
          alt="Perfil"
          size="large"
        />
      </Flex>
      
      {/* Estatísticas */}
      <Grid columns="repeat(auto-fit, minmax(250px, 1fr))" gap="600">
        <StatCard
          icon={<IconDollar />}
          label="Receita Total"
          value="R$ 45.250"
          trend="+12.5%"
        />
        <StatCard
          icon={<IconUsers />}
          label="Usuários Ativos"
          value="1.234"
          trend="+5.2%"
        />
        <StatCard
          icon={<IconTrendingUp />}
          label="Taxa de Conversão"
          value="3.24%"
          trend="+0.8%"
        />
      </Grid>
      
      {/* Gráfico Placeholder */}
      <Flex
        direction="column"
        gap="400"
        style={{
          padding: 'var(--sds-size-space-600)',
          border: '1px solid var(--sds-color-border-default)',
          borderRadius: 'var(--sds-border-radius-medium)',
          minHeight: '400px',
        }}
      >
        <Flex alignPrimary="space-between" alignSecondary="center">
          <TextHeading>Vendas nos Últimos 30 Dias</TextHeading>
          <Button variant="subtle">Ver Relatório</Button>
        </Flex>
        {/* Adicionar gráfico aqui */}
        <Flex
          alignPrimary="center"
          alignSecondary="center"
          style={{ flex: 1 }}
        >
          <Text>Gráfico será renderizado aqui</Text>
        </Flex>
      </Flex>
    </Flex>
  );
}

export default Dashboard;
```

---

### Lista de Produtos

```tsx
import { useState } from 'react';
import {
  Flex,
  Grid,
  TextHeading,
  Text,
  TextPrice,
  Button,
  Image,
  SearchField,
  SelectField,
  SelectItem,
  Tag,
} from 'primitives';

interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  category: string;
  image: string;
  inStock: boolean;
}

const products: Product[] = [
  {
    id: 1,
    name: 'Laptop Pro 15"',
    description: 'Notebook profissional com processador de última geração',
    price: '4.999',
    category: 'Eletrônicos',
    image: '/laptop.jpg',
    inStock: true,
  },
  {
    id: 2,
    name: 'Mouse Wireless',
    description: 'Mouse ergonômico sem fio com bateria de longa duração',
    price: '149',
    category: 'Acessórios',
    image: '/mouse.jpg',
    inStock: true,
  },
  {
    id: 3,
    name: 'Teclado Mecânico',
    description: 'Teclado mecânico com iluminação RGB',
    price: '599',
    category: 'Acessórios',
    image: '/keyboard.jpg',
    inStock: false,
  },
];

function ProductCard({ product, onAddToCart }: any) {
  return (
    <Flex
      direction="column"
      gap="400"
      style={{
        border: '1px solid var(--sds-color-border-default)',
        borderRadius: 'var(--sds-border-radius-medium)',
        overflow: 'hidden',
      }}
    >
      <Image src={product.image} alt={product.name} aspectRatio="4/3" />
      
      <Flex direction="column" gap="400" style={{ padding: 'var(--sds-size-space-600)' }}>
        <Flex direction="column" gap="200">
          <Flex alignPrimary="space-between" alignSecondary="start">
            <TextHeading lineClamp={2}>{product.name}</TextHeading>
            <Tag>{product.category}</Tag>
          </Flex>
          <Text lineClamp={3}>{product.description}</Text>
        </Flex>
        
        <Flex alignPrimary="space-between" alignSecondary="end">
          <TextPrice currency="R$" price={product.price} size="small" />
          <Button
            variant="primary"
            size="small"
            isDisabled={!product.inStock}
            onPress={() => onAddToCart(product)}
          >
            {product.inStock ? 'Adicionar' : 'Esgotado'}
          </Button>
        </Flex>
      </Flex>
    </Flex>
  );
}

function ProductList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddToCart = (product: Product) => {
    console.log('Adicionar ao carrinho:', product);
    // Implementar lógica do carrinho
  };

  return (
    <Flex direction="column" gap="800" container>
      <TextHeading elementType="h1">Nossos Produtos</TextHeading>
      
      {/* Filtros */}
      <Flex gap="400" wrap>
        <SearchField
          placeholder="Buscar produtos..."
          value={searchTerm}
          onChange={setSearchTerm}
          style={{ flex: '1 1 300px' }}
        />
        
        <SelectField
          label="Categoria"
          selectedKey={selectedCategory}
          onSelectionChange={setSelectedCategory}
          style={{ flex: '0 1 200px' }}
        >
          <SelectItem id="all">Todas</SelectItem>
          <SelectItem id="Eletrônicos">Eletrônicos</SelectItem>
          <SelectItem id="Acessórios">Acessórios</SelectItem>
        </SelectField>
      </Flex>
      
      {/* Grid de Produtos */}
      <Grid columns="repeat(auto-fill, minmax(280px, 1fr))" gap="600">
        {filteredProducts.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={handleAddToCart}
          />
        ))}
      </Grid>
      
      {filteredProducts.length === 0 && (
        <Flex
          alignPrimary="center"
          alignSecondary="center"
          style={{ minHeight: '200px' }}
        >
          <Text>Nenhum produto encontrado.</Text>
        </Flex>
      )}
    </Flex>
  );
}

export default ProductList;
```

---

### Perfil de Usuário

```tsx
import { useState } from 'react';
import {
  Flex,
  Grid,
  TextHeading,
  Text,
  Avatar,
  Button,
  ButtonGroup,
  InputField,
  TextareaField,
  Switch,
  Tabs,
  TabList,
  Tab,
  TabPanel,
} from 'primitives';
import { IconEdit, IconCheck } from 'icons';

function UserProfile() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: 'João Silva',
    email: 'joao@example.com',
    bio: 'Desenvolvedor frontend apaixonado por criar experiências incríveis.',
    location: 'São Paulo, Brasil',
  });
  
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: false,
    darkMode: false,
  });

  const handleSave = () => {
    setIsEditing(false);
    console.log('Perfil salvo:', profile);
  };

  return (
    <Flex direction="column" gap="800" container>
      {/* Header */}
      <Flex alignPrimary="space-between" alignSecondary="start" wrap>
        <Flex gap="600" alignSecondary="center">
          <Avatar
            src="/user.jpg"
            alt={profile.name}
            size="large"
          />
          <Flex direction="column" gap="200">
            <TextHeading elementType="h1">{profile.name}</TextHeading>
            <Text>{profile.location}</Text>
          </Flex>
        </Flex>
        
        <Button
          variant={isEditing ? 'primary' : 'subtle'}
          onPress={() => setIsEditing(!isEditing)}
        >
          {isEditing ? (
            <>
              <IconCheck /> Salvar
            </>
          ) : (
            <>
              <IconEdit /> Editar
            </>
          )}
        </Button>
      </Flex>
      
      {/* Tabs */}
      <Tabs>
        <TabList>
          <Tab id="profile">Perfil</Tab>
          <Tab id="settings">Configurações</Tab>
          <Tab id="activity">Atividade</Tab>
        </TabList>
        
        {/* Aba de Perfil */}
        <TabPanel id="profile">
          <Flex direction="column" gap="600">
            <InputField
              label="Nome"
              value={profile.name}
              onChange={(value) => setProfile({ ...profile, name: value })}
              isReadOnly={!isEditing}
            />
            
            <InputField
              label="Email"
              type="email"
              value={profile.email}
              onChange={(value) => setProfile({ ...profile, email: value })}
              isReadOnly={!isEditing}
            />
            
            <InputField
              label="Localização"
              value={profile.location}
              onChange={(value) => setProfile({ ...profile, location: value })}
              isReadOnly={!isEditing}
            />
            
            <TextareaField
              label="Biografia"
              value={profile.bio}
              onChange={(value) => setProfile({ ...profile, bio: value })}
              isReadOnly={!isEditing}
              rows={4}
            />
            
            {isEditing && (
              <ButtonGroup align="end">
                <Button
                  variant="subtle"
                  onPress={() => setIsEditing(false)}
                >
                  Cancelar
                </Button>
                <Button variant="primary" onPress={handleSave}>
                  Salvar Alterações
                </Button>
              </ButtonGroup>
            )}
          </Flex>
        </TabPanel>
        
        {/* Aba de Configurações */}
        <TabPanel id="settings">
          <Flex direction="column" gap="600">
            <TextHeading>Notificações</TextHeading>
            
            <Switch
              isSelected={settings.emailNotifications}
              onChange={(checked) =>
                setSettings({ ...settings, emailNotifications: checked })
              }
            >
              Notificações por email
            </Switch>
            
            <Switch
              isSelected={settings.pushNotifications}
              onChange={(checked) =>
                setSettings({ ...settings, pushNotifications: checked })
              }
            >
              Notificações push
            </Switch>
            
            <TextHeading>Aparência</TextHeading>
            
            <Switch
              isSelected={settings.darkMode}
              onChange={(checked) =>
                setSettings({ ...settings, darkMode: checked })
              }
            >
              Modo escuro
            </Switch>
          </Flex>
        </TabPanel>
        
        {/* Aba de Atividade */}
        <TabPanel id="activity">
          <Flex direction="column" gap="400">
            <Text>Suas atividades recentes aparecerão aqui.</Text>
          </Flex>
        </TabPanel>
      </Tabs>
    </Flex>
  );
}

export default UserProfile;
```

---

## Integração com Figma

### Configurar Code Connect

1. Instale o Figma CLI:

```bash
npm install -g @figma/code-connect
```

2. Configure o token de acesso:

```bash
# Crie um .env na raiz do projeto
FIGMA_ACCESS_TOKEN=seu_token_aqui
FIGMA_FILE_KEY=sua_chave_do_arquivo
```

3. Publique as conexões:

```bash
npx figma connect publish
```

### Criar Conexões Customizadas

Crie um arquivo `Button.figma.tsx`:

```tsx
import figma from '@figma/code-connect';
import { Button } from './Button';

figma.connect(Button, '<FIGMA_BUTTON_URL>', {
  example: (props) => (
    <Button variant={props.variant} size={props.size}>
      {props.label}
    </Button>
  ),
  props: {
    variant: figma.enum('Variant', {
      Primary: 'primary',
      Neutral: 'neutral',
      Subtle: 'subtle',
    }),
    size: figma.enum('Size', {
      Small: 'small',
      Medium: 'medium',
    }),
    label: figma.string('Label'),
  },
});
```

---

## Temas e Customização

### Customizar Cores

Crie um arquivo `custom-theme.css`:

```css
:root {
  /* Cores Primárias */
  --sds-color-primary: #0066cc;
  --sds-color-primary-hover: #0052a3;
  --sds-color-primary-active: #003d7a;
  
  /* Cores Secundárias */
  --sds-color-secondary: #ff6600;
  
  /* Cores de Estado */
  --sds-color-success: #00c853;
  --sds-color-warning: #ffd600;
  --sds-color-error: #d32f2f;
  
  /* Cores de Superfície */
  --sds-color-background: #ffffff;
  --sds-color-surface: #f5f5f5;
  --sds-color-border-default: #e0e0e0;
}

/* Dark Mode */
[data-theme="dark"] {
  --sds-color-background: #121212;
  --sds-color-surface: #1e1e1e;
  --sds-color-text: #ffffff;
  --sds-color-border-default: #333333;
}
```

### Implementar Dark Mode

```tsx
import { useState, useEffect } from 'react';

function ThemeToggle() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  return (
    <Switch isSelected={theme === 'dark'} onChange={toggleTheme}>
      Modo Escuro
    </Switch>
  );
}
```

---

## Próximos Passos

### Aprofunde-se na Documentação

- [Documentação Completa da API](./API.md)
- [Guia de Componentes](./COMPONENTS.md)
- [Storybook](https://figma.github.io/sds/storybook)

### Explore os Scripts

- Scripts de ícones para sincronizar com Figma
- Scripts de tokens para gerar variáveis CSS
- Scripts de dev resources para Code Connect

### Junte-se à Comunidade

- Reporte bugs e solicite features no GitHub
- Compartilhe seus projetos usando SDS
- Contribua com novos componentes

---

## Recursos Adicionais

- [Figma Community File](https://www.figma.com/community/file/1380235722331273046/simple-design-system)
- [React Aria Components](https://react-spectrum.adobe.com/react-aria/)
- [Design Tokens Specification](https://design-tokens.github.io/community-group/)

---

## Suporte

Precisa de ajuda? Entre em contato:

- GitHub Issues: [figma/sds/issues](https://github.com/figma/sds/issues)
- Documentação: [docs/](./README.md)
- Storybook: Exemplos interativos de todos os componentes
