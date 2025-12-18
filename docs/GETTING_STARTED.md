# Guia de Inicio Rapido - Simple Design System (SDS)

Este guia fornece instrucoes passo a passo para comecar a usar o Simple Design System.

## Pre-requisitos

- Node.js 18 ou superior
- npm ou yarn

## Instalacao

```bash
# Clone o repositorio
git clone <repository-url>
cd sds

# Instale as dependencias
npm install
```

## Executando o Projeto

### Modo Desenvolvimento

```bash
npm run app:dev
```

A aplicacao estara disponivel em [http://localhost:8000](http://localhost:8000).

### Storybook

```bash
npm run storybook
```

O Storybook estara disponivel em [http://localhost:6006](http://localhost:6006).

## Estrutura do Projeto

```
src/
├── ui/
│   ├── primitives/     # Componentes basicos (Button, Input, etc.)
│   ├── layout/         # Componentes de layout (Flex, Grid, Section)
│   ├── compositions/   # Composicoes de componentes (Cards, Headers)
│   ├── hooks/          # Hooks personalizados
│   ├── icons/          # Biblioteca de icones
│   └── utils/          # Utilitarios
├── data/
│   ├── providers/      # Context Providers
│   ├── hooks/          # Hooks de dados
│   ├── services/       # Servicos mock
│   └── types/          # Definicoes de tipos
├── stories/            # Storybook stories
├── figma/              # Figma Code Connect
└── examples/           # Exemplos de uso
```

## Primeiro Componente

### 1. Configurar Providers

Envolva sua aplicacao com os providers necessarios:

```tsx
// src/App.tsx
import { AllProviders } from './data';
import { MyComponent } from './MyComponent';

function App() {
  return (
    <AllProviders>
      <MyComponent />
    </AllProviders>
  );
}

export default App;
```

### 2. Criar um Componente

```tsx
// src/MyComponent.tsx
import { Flex, Section } from './ui/layout';
import { 
  Button, 
  TextTitleHero, 
  TextSubtitle, 
  InputField 
} from './ui/primitives';

export function MyComponent() {
  const handleSubmit = () => {
    console.log('Form submitted!');
  };

  return (
    <Section variant="subtle" padding="1600">
      <Flex 
        container 
        direction="column" 
        alignSecondary="center" 
        gap="600"
      >
        <TextTitleHero>Welcome to SDS</TextTitleHero>
        <TextSubtitle>Start building beautiful interfaces</TextSubtitle>
        
        <Flex direction="column" gap="400">
          <InputField 
            label="Email" 
            type="email" 
            placeholder="Enter your email" 
          />
          <Button onPress={handleSubmit}>
            Get Started
          </Button>
        </Flex>
      </Flex>
    </Section>
  );
}
```

## Importando Componentes

O projeto usa path aliases configurados no `tsconfig.json`:

```tsx
// Importar de primitives
import { Button, Text, Input } from 'primitives';

// Importar de layout
import { Flex, Grid, Section } from 'layout';

// Importar de compositions
import { Card, Header, Footer } from 'compositions';

// Importar hooks
import { useMediaQuery } from 'hooks';

// Importar icones
import { IconSearch, IconMenu } from 'icons';

// Importar utilitarios
import { AnchorOrButton } from 'utils';

// Importar dados
import { useAuth, usePricing, useProducts } from 'data';
```

## Responsividade

Use o hook `useMediaQuery` para criar layouts responsivos:

```tsx
import { useMediaQuery } from 'hooks';
import { Flex } from 'layout';
import { Navigation, NavigationPill } from 'primitives';

function ResponsiveNav() {
  const { isMobile, isDesktop } = useMediaQuery();

  return (
    <Flex 
      direction={isMobile ? 'column' : 'row'}
      gap={isMobile ? '200' : '400'}
    >
      <Navigation direction={isMobile ? 'column' : 'row'}>
        <NavigationPill href="/">Home</NavigationPill>
        <NavigationPill href="/about">About</NavigationPill>
        {isDesktop && (
          <NavigationPill href="/contact">Contact</NavigationPill>
        )}
      </Navigation>
    </Flex>
  );
}
```

## Theming

Os tokens de design estao em `src/theme.css`. Para personalizar:

1. Edite as variaveis CSS em `theme.css`
2. Ou use o script de tokens para sincronizar com Figma:

```bash
npm run script:tokens
```

## Proximos Passos

1. Explore o [Storybook](http://localhost:6006) para ver todos os componentes
2. Leia a [Documentacao da API](./API.md) para referencia completa
3. Veja os [Exemplos de Componentes](./EXAMPLES.md) para casos de uso comuns
4. Consulte o [Guia de Arquitetura](./ARCHITECTURE.md) para entender a estrutura

## Recursos Adicionais

- [Figma Community File](https://www.figma.com/community/file/1380235722331273046/simple-design-system)
- [React Aria Components](https://react-spectrum.adobe.com/react-aria/components.html)
- [Storybook Online](https://figma.github.io/sds/storybook)
