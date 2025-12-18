# Design Tokens - Simple Design System

## Índice

- [Visão Geral](#visão-geral)
- [Estrutura de Tokens](#estrutura-de-tokens)
- [Categorias de Tokens](#categorias-de-tokens)
  - [Cores](#cores)
  - [Espaçamento](#espaçamento)
  - [Tipografia](#tipografia)
  - [Bordas](#bordas)
  - [Sombras](#sombras)
  - [Transições](#transições)
- [Uso de Tokens](#uso-de-tokens)
- [Temas Customizados](#temas-customizados)
- [Dark Mode](#dark-mode)
- [Sincronização com Figma](#sincronização-com-figma)

---

## Visão Geral

Design Tokens são os átomos visuais do design system. Eles definem valores reutilizáveis para cores, espaçamentos, tipografia e outros atributos de estilo, garantindo consistência em toda a aplicação.

### Benefícios

- **Consistência**: Um único lugar para definir valores de design
- **Manutenibilidade**: Fácil atualização de temas
- **Escalabilidade**: Suporte a múltiplos temas (light/dark, marcas)
- **Sincronização**: Integração direta com variáveis do Figma

---

## Estrutura de Tokens

Todos os tokens são definidos como variáveis CSS no arquivo `src/theme.css`:

```css
:root {
  /* Token básico */
  --sds-color-primary: #0066cc;
  
  /* Token semântico */
  --sds-color-button-primary-background: var(--sds-color-primary);
}
```

### Nomenclatura

Seguimos uma convenção hierárquica:

```
--sds-[categoria]-[subcategoria]-[propriedade]-[estado]
```

Exemplos:
- `--sds-color-text-primary` (categoria: color, subcategoria: text, propriedade: primary)
- `--sds-size-space-400` (categoria: size, subcategoria: space, propriedade: 400)
- `--sds-color-button-primary-hover` (categoria: color, subcategoria: button, propriedade: primary, estado: hover)

---

## Categorias de Tokens

### Cores

#### Cores Principais

Cores de marca e ações principais:

```css
:root {
  /* Primary - Cor principal da marca */
  --sds-color-primary: #0066cc;
  --sds-color-primary-hover: #0052a3;
  --sds-color-primary-active: #003d7a;
  
  /* Secondary - Cor secundária */
  --sds-color-secondary: #6366f1;
  --sds-color-secondary-hover: #4f46e5;
  --sds-color-secondary-active: #4338ca;
}
```

#### Cores Semânticas

Cores com significado contextual:

```css
:root {
  /* Success - Estados positivos */
  --sds-color-success: #10b981;
  --sds-color-success-hover: #059669;
  --sds-color-success-background: #d1fae5;
  --sds-color-success-text: #065f46;
  
  /* Warning - Alertas */
  --sds-color-warning: #f59e0b;
  --sds-color-warning-hover: #d97706;
  --sds-color-warning-background: #fef3c7;
  --sds-color-warning-text: #92400e;
  
  /* Error - Erros e ações destrutivas */
  --sds-color-error: #ef4444;
  --sds-color-error-hover: #dc2626;
  --sds-color-error-background: #fee2e2;
  --sds-color-error-text: #991b1b;
  
  /* Info - Informações neutras */
  --sds-color-info: #3b82f6;
  --sds-color-info-hover: #2563eb;
  --sds-color-info-background: #dbeafe;
  --sds-color-info-text: #1e40af;
}
```

#### Cores de Superfície

Cores de fundo e superfícies:

```css
:root {
  /* Backgrounds */
  --sds-color-background: #ffffff;
  --sds-color-background-secondary: #f9fafb;
  --sds-color-surface: #ffffff;
  --sds-color-surface-hover: #f3f4f6;
  --sds-color-surface-active: #e5e7eb;
  
  /* Overlays */
  --sds-color-overlay: rgba(0, 0, 0, 0.5);
  --sds-color-scrim: rgba(0, 0, 0, 0.32);
}
```

#### Cores de Texto

```css
:root {
  /* Text */
  --sds-color-text-primary: #111827;
  --sds-color-text-secondary: #6b7280;
  --sds-color-text-tertiary: #9ca3af;
  --sds-color-text-disabled: #d1d5db;
  --sds-color-text-inverse: #ffffff;
  --sds-color-text-link: var(--sds-color-primary);
  --sds-color-text-link-hover: var(--sds-color-primary-hover);
}
```

#### Cores de Borda

```css
:root {
  /* Borders */
  --sds-color-border-default: #e5e7eb;
  --sds-color-border-hover: #d1d5db;
  --sds-color-border-focus: var(--sds-color-primary);
  --sds-color-border-error: var(--sds-color-error);
  --sds-color-border-disabled: #f3f4f6;
}
```

### Exemplo de Uso de Cores

```tsx
// Em componentes
<div style={{
  color: 'var(--sds-color-text-primary)',
  backgroundColor: 'var(--sds-color-surface)',
  borderColor: 'var(--sds-color-border-default)',
}}>
  Conteúdo
</div>
```

```css
/* Em CSS */
.card {
  background: var(--sds-color-surface);
  border: 1px solid var(--sds-color-border-default);
  color: var(--sds-color-text-primary);
}

.card:hover {
  background: var(--sds-color-surface-hover);
  border-color: var(--sds-color-border-hover);
}
```

---

### Espaçamento

Sistema de espaçamento baseado em escala de 4px:

```css
:root {
  /* Base: 4px */
  --sds-size-space-100: 0.25rem;  /* 4px */
  --sds-size-space-200: 0.5rem;   /* 8px */
  --sds-size-space-300: 0.75rem;  /* 12px */
  --sds-size-space-400: 1rem;     /* 16px */
  --sds-size-space-600: 1.5rem;   /* 24px */
  --sds-size-space-800: 2rem;     /* 32px */
  --sds-size-space-1200: 3rem;    /* 48px */
  --sds-size-space-1600: 4rem;    /* 64px */
  --sds-size-space-2400: 6rem;    /* 96px */
}
```

#### Guia de Uso

| Token | Valor | Uso Recomendado |
|-------|-------|-----------------|
| `100` | 4px | Espaçamento mínimo, gaps internos |
| `200` | 8px | Espaçamento entre elementos relacionados |
| `300` | 12px | Padding de componentes pequenos |
| `400` | 16px | Espaçamento padrão, padding de botões |
| `600` | 24px | Seções de componentes |
| `800` | 32px | Margens entre seções |
| `1200` | 48px | Grandes separações |
| `1600` | 64px | Espaçamento de página |
| `2400` | 96px | Seções hero, espaçamento máximo |

#### Exemplos

```tsx
// Em componentes
<Flex gap="400">  {/* 16px */}
  <Button>Ação 1</Button>
  <Button>Ação 2</Button>
</Flex>

<Grid gap="800" columnGap="600"> {/* 32px e 24px */}
  {items}
</Grid>
```

```css
/* Em CSS */
.section {
  padding: var(--sds-size-space-800); /* 32px */
  margin-bottom: var(--sds-size-space-1200); /* 48px */
}

.card {
  padding: var(--sds-size-space-600); /* 24px */
  gap: var(--sds-size-space-400); /* 16px */
}
```

---

### Tipografia

#### Famílias de Fonte

```css
:root {
  /* Fontes do sistema */
  --sds-font-family-base: -apple-system, BlinkMacSystemFont, "Segoe UI", 
    Roboto, "Helvetica Neue", Arial, sans-serif;
  --sds-font-family-display: var(--sds-font-family-base);
  --sds-font-family-mono: "SF Mono", Monaco, "Cascadia Code", "Courier New", 
    monospace;
}
```

#### Tamanhos de Fonte

```css
:root {
  /* Escala tipográfica */
  --sds-font-size-small: 0.875rem;    /* 14px */
  --sds-font-size-base: 1rem;         /* 16px */
  --sds-font-size-medium: 1.125rem;   /* 18px */
  --sds-font-size-large: 1.25rem;     /* 20px */
  --sds-font-size-xl: 1.5rem;         /* 24px */
  --sds-font-size-2xl: 2rem;          /* 32px */
  --sds-font-size-3xl: 2.5rem;        /* 40px */
  --sds-font-size-4xl: 3rem;          /* 48px */
  --sds-font-size-5xl: 4rem;          /* 64px */
}
```

#### Pesos de Fonte

```css
:root {
  --sds-font-weight-regular: 400;
  --sds-font-weight-medium: 500;
  --sds-font-weight-semibold: 600;
  --sds-font-weight-bold: 700;
}
```

#### Altura de Linha

```css
:root {
  --sds-font-line-height-tight: 1.25;
  --sds-font-line-height-normal: 1.5;
  --sds-font-line-height-relaxed: 1.75;
}
```

#### Exemplos

```css
.text-body {
  font-family: var(--sds-font-family-base);
  font-size: var(--sds-font-size-base);
  font-weight: var(--sds-font-weight-regular);
  line-height: var(--sds-font-line-height-normal);
}

.text-heading {
  font-family: var(--sds-font-family-display);
  font-size: var(--sds-font-size-xl);
  font-weight: var(--sds-font-weight-bold);
  line-height: var(--sds-font-line-height-tight);
}
```

---

### Bordas

#### Raio de Borda

```css
:root {
  --sds-border-radius-none: 0;
  --sds-border-radius-small: 0.25rem;   /* 4px */
  --sds-border-radius-medium: 0.5rem;   /* 8px */
  --sds-border-radius-large: 0.75rem;   /* 12px */
  --sds-border-radius-xl: 1rem;         /* 16px */
  --sds-border-radius-full: 9999px;     /* Circular */
}
```

#### Largura de Borda

```css
:root {
  --sds-border-width-thin: 1px;
  --sds-border-width-medium: 2px;
  --sds-border-width-thick: 4px;
}
```

#### Exemplos

```css
.card {
  border-radius: var(--sds-border-radius-medium);
  border: var(--sds-border-width-thin) solid var(--sds-color-border-default);
}

.avatar {
  border-radius: var(--sds-border-radius-full);
}
```

---

### Sombras

```css
:root {
  /* Elevações */
  --sds-shadow-small: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --sds-shadow-medium: 0 4px 6px -1px rgba(0, 0, 0, 0.1),
                       0 2px 4px -1px rgba(0, 0, 0, 0.06);
  --sds-shadow-large: 0 10px 15px -3px rgba(0, 0, 0, 0.1),
                      0 4px 6px -2px rgba(0, 0, 0, 0.05);
  --sds-shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1),
                   0 10px 10px -5px rgba(0, 0, 0, 0.04);
  
  /* Sombras de foco */
  --sds-shadow-focus: 0 0 0 3px rgba(0, 102, 204, 0.3);
  --sds-shadow-focus-error: 0 0 0 3px rgba(239, 68, 68, 0.3);
}
```

#### Exemplos

```css
.card {
  box-shadow: var(--sds-shadow-small);
}

.card:hover {
  box-shadow: var(--sds-shadow-medium);
}

.dialog {
  box-shadow: var(--sds-shadow-xl);
}

.input:focus {
  box-shadow: var(--sds-shadow-focus);
}
```

---

### Transições

```css
:root {
  /* Duração */
  --sds-transition-fast: 150ms;
  --sds-transition-base: 200ms;
  --sds-transition-slow: 300ms;
  
  /* Easing */
  --sds-transition-ease-in: cubic-bezier(0.4, 0, 1, 1);
  --sds-transition-ease-out: cubic-bezier(0, 0, 0.2, 1);
  --sds-transition-ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
}
```

#### Exemplos

```css
.button {
  transition: all var(--sds-transition-base) var(--sds-transition-ease-in-out);
}

.tooltip {
  transition: opacity var(--sds-transition-fast) var(--sds-transition-ease-out);
}
```

---

## Uso de Tokens

### Em Componentes React

```tsx
function Card({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      padding: 'var(--sds-size-space-600)',
      borderRadius: 'var(--sds-border-radius-medium)',
      backgroundColor: 'var(--sds-color-surface)',
      boxShadow: 'var(--sds-shadow-small)',
    }}>
      {children}
    </div>
  );
}
```

### Em CSS

```css
.button {
  padding: var(--sds-size-space-400) var(--sds-size-space-600);
  font-size: var(--sds-font-size-base);
  font-weight: var(--sds-font-weight-medium);
  background-color: var(--sds-color-primary);
  color: var(--sds-color-text-inverse);
  border-radius: var(--sds-border-radius-medium);
  transition: all var(--sds-transition-base) var(--sds-transition-ease-in-out);
}

.button:hover {
  background-color: var(--sds-color-primary-hover);
}
```

---

## Temas Customizados

### Criar um Tema Personalizado

```css
/* custom-theme.css */
:root {
  /* Sobrescrever tokens */
  --sds-color-primary: #8b5cf6;
  --sds-color-primary-hover: #7c3aed;
  --sds-color-primary-active: #6d28d9;
  
  /* Ou criar novos tokens */
  --custom-brand-gradient: linear-gradient(135deg, #8b5cf6, #ec4899);
}
```

### Aplicar Tema

```tsx
// App.tsx
import './theme.css';
import './custom-theme.css'; // Importar depois do tema base

function App() {
  return <div>Aplicação com tema customizado</div>;
}
```

---

## Dark Mode

### Definir Tokens para Dark Mode

```css
/* theme.css */
:root {
  /* Light mode (padrão) */
  --sds-color-background: #ffffff;
  --sds-color-text-primary: #111827;
  --sds-color-surface: #ffffff;
  --sds-color-border-default: #e5e7eb;
}

[data-theme="dark"] {
  /* Dark mode */
  --sds-color-background: #111827;
  --sds-color-text-primary: #f9fafb;
  --sds-color-surface: #1f2937;
  --sds-color-border-default: #374151;
  
  /* Ajustar sombras para dark mode */
  --sds-shadow-small: 0 1px 2px 0 rgba(0, 0, 0, 0.5);
  --sds-shadow-medium: 0 4px 6px -1px rgba(0, 0, 0, 0.5),
                       0 2px 4px -1px rgba(0, 0, 0, 0.4);
}
```

### Implementar Toggle de Dark Mode

```tsx
import { useState, useEffect } from 'react';

function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    // Carregar preferência salva
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.setAttribute('data-theme', savedTheme);
    } else {
      // Detectar preferência do sistema
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const systemTheme = prefersDark ? 'dark' : 'light';
      setTheme(systemTheme);
      document.documentElement.setAttribute('data-theme', systemTheme);
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
```

---

## Sincronização com Figma

### Exportar Tokens do Figma

1. Configure seu token de acesso no `.env`:

```env
FIGMA_ACCESS_TOKEN=seu_token
FIGMA_FILE_KEY=sua_chave
```

2. Execute o script de sincronização:

```bash
npm run script:tokens:rest
```

Este script irá:
- Buscar todas as variáveis do Figma
- Converter para variáveis CSS
- Atualizar o arquivo `src/theme.css`
- Gerar um script para atualizar `codeSyntax` no Figma

### Estrutura de Variáveis no Figma

Organize suas variáveis no Figma seguindo a mesma estrutura:

```
Colors/
├── Primary/
│   ├── primary
│   ├── primary-hover
│   └── primary-active
├── Text/
│   ├── text-primary
│   ├── text-secondary
│   └── text-tertiary
└── ...

Spacing/
├── space-100
├── space-200
├── space-400
└── ...
```

### Atualizar Code Syntax no Figma

Após executar o script de tokens, um arquivo `scripts/tokens/tokensCodeSyntaxes.js` é gerado.

1. Abra seu arquivo no Figma
2. Abra o Console JavaScript (F12)
3. Cole e execute o conteúdo de `tokensCodeSyntaxes.js`

Isso atualizará a propriedade `codeSyntax` de todas as variáveis para corresponder às variáveis CSS.

---

## Melhores Práticas

### DOs

- Use tokens ao invés de valores hardcoded
- Prefira tokens semânticos aos primitivos
- Mantenha consistência na nomenclatura
- Documente tokens customizados
- Teste tokens em light e dark mode

### DON'Ts

- Não use valores mágicos (ex: `#0066cc` direto no código)
- Não crie tokens muito específicos (ex: `--button-login-background`)
- Não misture unidades (use sempre rem para espaçamento)
- Não ignore a hierarquia de tokens

### Exemplo Ruim

```css
.button {
  padding: 16px 24px;
  background: #0066cc;
  border-radius: 8px;
}
```

### Exemplo Bom

```css
.button {
  padding: var(--sds-size-space-400) var(--sds-size-space-600);
  background: var(--sds-color-primary);
  border-radius: var(--sds-border-radius-medium);
}
```

---

## Referências

- [W3C Design Tokens Specification](https://design-tokens.github.io/community-group/)
- [Figma Variables](https://help.figma.com/hc/en-us/articles/15339657135383-Guide-to-variables-in-Figma)
- [CSS Custom Properties (MDN)](https://developer.mozilla.org/en-US/docs/Web/CSS/--*)

---

**Última atualização**: Dezembro 2024
