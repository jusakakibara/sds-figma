# Guia de Contribuição - Simple Design System

Obrigado por considerar contribuir com o Simple Design System! Este guia fornece diretrizes e práticas para contribuir com o projeto.

## Índice

- [Código de Conduta](#código-de-conduta)
- [Como Contribuir](#como-contribuir)
- [Configuração do Ambiente](#configuração-do-ambiente)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Padrões de Código](#padrões-de-código)
- [Adicionando Componentes](#adicionando-componentes)
- [Documentação](#documentação)
- [Testes](#testes)
- [Pull Requests](#pull-requests)
- [Processo de Revisão](#processo-de-revisão)

---

## Código de Conduta

Este projeto adere a um código de conduta. Ao participar, você concorda em manter um ambiente respeitoso e inclusivo.

### Nossos Compromissos

- Ser respeitoso com diferentes pontos de vista e experiências
- Aceitar críticas construtivas com elegância
- Focar no que é melhor para a comunidade
- Demonstrar empatia com outros membros da comunidade

---

## Como Contribuir

Existem várias maneiras de contribuir:

### Reportar Bugs

Se você encontrou um bug:

1. Verifique se já não foi reportado nas [Issues](https://github.com/figma/sds/issues)
2. Abra uma nova issue com:
   - Título descritivo
   - Passos para reproduzir
   - Comportamento esperado vs. atual
   - Screenshots (se aplicável)
   - Ambiente (navegador, OS, versão)

### Sugerir Melhorias

Para sugerir novas funcionalidades ou melhorias:

1. Abra uma issue com a tag `enhancement`
2. Descreva claramente:
   - O problema que resolve
   - A solução proposta
   - Alternativas consideradas
   - Exemplos de uso

### Contribuir com Código

1. Fork o repositório
2. Crie uma branch: `git checkout -b feature/minha-feature`
3. Faça suas alterações
4. Commit: `git commit -m 'feat: adiciona nova funcionalidade'`
5. Push: `git push origin feature/minha-feature`
6. Abra um Pull Request

---

## Configuração do Ambiente

### Pré-requisitos

- Node.js 16+
- npm ou yarn
- Git

### Instalação

```bash
# Clone o repositório
git clone https://github.com/figma/sds.git
cd sds

# Instale dependências
npm install

# Execute o servidor de desenvolvimento
npm run app:dev

# Em outro terminal, execute o Storybook
npm run storybook
```

### Variáveis de Ambiente

Crie um arquivo `.env` na raiz:

```env
FIGMA_ACCESS_TOKEN=seu_token_aqui
FIGMA_FILE_KEY=sua_chave_do_arquivo
```

---

## Estrutura do Projeto

```
sds/
├── src/
│   ├── ui/
│   │   ├── primitives/       # Componentes primitivos
│   │   ├── compositions/     # Composições de exemplo
│   │   ├── layout/          # Componentes de layout
│   │   ├── hooks/           # Hooks customizados
│   │   ├── icons/           # Componentes de ícone
│   │   ├── utils/           # Utilitários
│   │   └── providers/       # React Providers
│   ├── figma/              # Code Connect docs
│   ├── stories/            # Storybook stories
│   └── theme.css           # Design tokens
├── scripts/                # Scripts de automação
├── docs/                   # Documentação
└── .storybook/            # Configuração do Storybook
```

### Convenções de Nomenclatura

- **Componentes**: PascalCase (`Button.tsx`, `InputField.tsx`)
- **Arquivos de estilo**: kebab-case (`button.css`, `input-field.css`)
- **Hooks**: camelCase com prefixo use (`useMediaQuery.tsx`)
- **Utilitários**: camelCase (`formatDate.ts`)

---

## Padrões de Código

### TypeScript

- Use TypeScript para todos os componentes
- Defina tipos explícitos para props
- Evite `any` - use `unknown` se necessário
- Exporte tipos junto com componentes

```tsx
// Bom
export type ButtonProps = {
  variant?: 'primary' | 'neutral' | 'subtle';
  size?: 'small' | 'medium';
  children: React.ReactNode;
}

export function Button({ variant = 'primary', size = 'medium', children }: ButtonProps) {
  // implementação
}

// Evite
export function Button(props: any) {
  // implementação
}
```

### React

- Use componentes funcionais
- Use hooks ao invés de classes
- Prefira composição a herança
- Mantenha componentes pequenos e focados

```tsx
// Bom - Componente pequeno e focado
export function UserAvatar({ user }: UserAvatarProps) {
  return (
    <Avatar
      src={user.avatarUrl}
      alt={user.name}
      size="medium"
    />
  );
}

// Evite - Componente muito grande
export function UserProfile({ user }: UserProfileProps) {
  // 200+ linhas de código
}
```

### Estilos CSS

- Use variáveis CSS (Design Tokens)
- Prefixe classes com o nome do componente
- Use BEM quando apropriado
- Evite valores mágicos (hardcoded)

```css
/* Bom */
.button {
  padding: var(--sds-size-space-400);
  background: var(--sds-color-primary);
  border-radius: var(--sds-border-radius-medium);
}

.button-size-small {
  padding: var(--sds-size-space-200);
}

/* Evite */
.button {
  padding: 16px;
  background: #0066cc;
  border-radius: 8px;
}
```

### Acessibilidade

- Use elementos HTML semânticos
- Forneça labels descritivos
- Garanta navegação por teclado
- Use ARIA attributes quando necessário

```tsx
// Bom
<button aria-label="Fechar modal">
  <IconX />
</button>

<InputField
  label="Email"
  type="email"
  autoComplete="email"
/>

// Evite
<div onClick={handleClose}>
  <IconX />
</div>
```

---

## Adicionando Componentes

### Checklist para Novos Componentes

- [ ] Componente criado em `src/ui/primitives/ComponentName/`
- [ ] Arquivo TypeScript: `ComponentName.tsx`
- [ ] Arquivo CSS: `component-name.css`
- [ ] Tipos exportados
- [ ] Props documentadas com JSDoc
- [ ] Story no Storybook criada
- [ ] Documentação Code Connect
- [ ] Testes (se aplicável)
- [ ] Acessibilidade verificada
- [ ] Responsividade testada

### Estrutura de um Componente

```
Button/
├── Button.tsx          # Componente React
├── button.css          # Estilos
└── index.ts           # Re-export (opcional)
```

### Template de Componente

```tsx
import { clsx } from 'clsx';
import React from 'react';
import './component-name.css';

/**
 * Descrição do componente
 * 
 * @example
 * <ComponentName variant="primary">
 *   Conteúdo
 * </ComponentName>
 */
export type ComponentNameProps = {
  /** Descrição da prop */
  variant?: 'primary' | 'secondary';
  /** Descrição da prop */
  size?: 'small' | 'medium' | 'large';
  /** Conteúdo do componente */
  children: React.ReactNode;
} & React.ComponentPropsWithoutRef<'div'>;

export const ComponentName = React.forwardRef<
  HTMLDivElement,
  ComponentNameProps
>(function ComponentName(
  { 
    className, 
    variant = 'primary', 
    size = 'medium', 
    children,
    ...props 
  },
  ref
) {
  const classNames = clsx(
    className,
    'component-name',
    `component-name-variant-${variant}`,
    `component-name-size-${size}`
  );

  return (
    <div ref={ref} className={classNames} {...props}>
      {children}
    </div>
  );
});
```

### Story no Storybook

```tsx
// src/stories/ComponentName.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { ComponentName } from 'primitives';

const meta: Meta<typeof ComponentName> = {
  title: 'Primitives/ComponentName',
  component: ComponentName,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary'],
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof ComponentName>;

export const Primary: Story = {
  args: {
    variant: 'primary',
    children: 'Component Name',
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    children: 'Component Name',
  },
};
```

### Code Connect

```tsx
// src/figma/ComponentName.figma.tsx
import figma from '@figma/code-connect';
import { ComponentName } from 'primitives';

figma.connect(ComponentName, '<FIGMA_COMPONENT_URL>', {
  example: (props) => (
    <ComponentName variant={props.variant} size={props.size}>
      {props.label}
    </ComponentName>
  ),
  props: {
    variant: figma.enum('Variant', {
      Primary: 'primary',
      Secondary: 'secondary',
    }),
    size: figma.enum('Size', {
      Small: 'small',
      Medium: 'medium',
      Large: 'large',
    }),
    label: figma.string('Label'),
  },
});
```

---

## Documentação

### JSDoc

Documente todas as props e componentes públicos:

```tsx
/**
 * Botão interativo que pode renderizar como button ou link
 * 
 * @example
 * // Botão simples
 * <Button variant="primary">Clique aqui</Button>
 * 
 * @example
 * // Botão como link
 * <Button href="/about" variant="neutral">Sobre</Button>
 */
export type ButtonProps = {
  /** Estilo visual do botão */
  variant?: 'primary' | 'neutral' | 'subtle';
  /** Tamanho do botão */
  size?: 'small' | 'medium';
  /** Se fornecido, renderiza como link */
  href?: string;
  /** Conteúdo do botão */
  children: React.ReactNode;
};
```

### Guias de Uso

Adicione exemplos de uso complexos na documentação:

```tsx
/**
 * @example
 * // Formulário com validação
 * <InputField
 *   label="Email"
 *   type="email"
 *   isRequired
 *   validate={(value) => {
 *     if (!value.includes('@')) {
 *       return 'Email inválido';
 *     }
 *   }}
 * />
 */
```

---

## Testes

### Testes de Componente

Use Testing Library para testes:

```tsx
import { render, screen } from '@testing-library/react';
import { Button } from './Button';

describe('Button', () => {
  it('renderiza com texto correto', () => {
    render(<Button>Clique aqui</Button>);
    expect(screen.getByText('Clique aqui')).toBeInTheDocument();
  });

  it('aplica a variante correta', () => {
    render(<Button variant="primary">Botão</Button>);
    const button = screen.getByText('Botão');
    expect(button).toHaveClass('button-variant-primary');
  });

  it('chama onClick quando clicado', () => {
    const handleClick = jest.fn();
    render(<Button onPress={handleClick}>Clique</Button>);
    screen.getByText('Clique').click();
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

### Testes de Acessibilidade

```tsx
import { axe } from 'jest-axe';

it('não tem violações de acessibilidade', async () => {
  const { container } = render(<Button>Acessível</Button>);
  const results = await axe(container);
  expect(results).toHaveNoViolations();
});
```

---

## Pull Requests

### Título e Descrição

Use Conventional Commits para títulos:

- `feat: adiciona componente Badge`
- `fix: corrige alinhamento do Button`
- `docs: atualiza documentação do Input`
- `refactor: simplifica lógica do Select`
- `test: adiciona testes para Checkbox`
- `chore: atualiza dependências`

### Template de PR

```markdown
## Descrição

Breve descrição das mudanças.

## Tipo de Mudança

- [ ] Bug fix (mudança que corrige um problema)
- [ ] Nova funcionalidade (mudança que adiciona funcionalidade)
- [ ] Breaking change (mudança que quebra compatibilidade)
- [ ] Documentação

## Checklist

- [ ] Código segue os padrões do projeto
- [ ] Mudanças testadas localmente
- [ ] Documentação atualizada
- [ ] Stories no Storybook atualizadas
- [ ] Code Connect atualizado (se aplicável)
- [ ] Testes passando
- [ ] Sem violações de acessibilidade

## Screenshots (se aplicável)

Antes | Depois
:----:|:-----:
![antes](url) | ![depois](url)

## Testes

Descreva os testes realizados.
```

---

## Processo de Revisão

### O que Revisamos

1. **Funcionalidade**: O código funciona como esperado?
2. **Qualidade**: O código é limpo e bem estruturado?
3. **Padrões**: Segue os padrões do projeto?
4. **Acessibilidade**: É acessível?
5. **Performance**: Há problemas de performance?
6. **Documentação**: Está bem documentado?

### Feedback Construtivo

- Seja específico e objetivo
- Sugira melhorias, não apenas aponte problemas
- Faça perguntas ao invés de afirmações
- Reconheça boas práticas

### Exemplo de Review

```markdown
## Revisão Geral

Ótimo trabalho no componente Badge! O código está limpo e bem estruturado.

## Sugestões

1. **Acessibilidade**: Considere adicionar `aria-label` quando o badge é apenas visual:
   ```tsx
   <Badge aria-label={`Status: ${status}`} />
   ```

2. **TypeScript**: O tipo `BadgeVariant` poderia ser mais específico:
   ```tsx
   type BadgeVariant = 'success' | 'warning' | 'error' | 'info';
   ```

3. **Documentação**: Adicione um exemplo de uso no JSDoc.

## Aprovação Condicional

Aprovado após os ajustes sugeridos. Ótimo trabalho!
```

---

## Boas Práticas

### DOs

- Escreva código limpo e legível
- Use TypeScript adequadamente
- Documente suas mudanças
- Teste em diferentes navegadores
- Verifique acessibilidade
- Mantenha PRs pequenos e focados

### DON'Ts

- Não faça múltiplas mudanças não relacionadas no mesmo PR
- Não ignore warnings do linter
- Não use `any` sem justificativa
- Não quebre a API pública sem discussão
- Não commite código sem testar

---

## Versionamento

Seguimos [Semantic Versioning](https://semver.org/):

- **MAJOR** (1.0.0): Mudanças que quebram compatibilidade
- **MINOR** (0.1.0): Novas funcionalidades compatíveis
- **PATCH** (0.0.1): Correções de bugs

### Changelog

Mantenha o `CHANGELOG.md` atualizado:

```markdown
## [1.2.0] - 2024-12-18

### Added
- Componente Badge com variantes
- Suporte a dark mode no Select

### Fixed
- Alinhamento incorreto do Button
- Memory leak no Dialog

### Changed
- Melhor contraste de cores no tema padrão
```

---

## Recursos Adicionais

### Links Úteis

- [React Aria Components](https://react-spectrum.adobe.com/react-aria/)
- [Figma Code Connect](https://github.com/figma/code-connect)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

### Comunidade

- GitHub Discussions: [Participe das discussões](https://github.com/figma/sds/discussions)
- Issues: [Reporte problemas](https://github.com/figma/sds/issues)

---

## Agradecimentos

Obrigado por contribuir com o Simple Design System! Sua contribuição ajuda a melhorar a experiência de desenvolvedores e designers em todo o mundo.

---

**Dúvidas?** Abra uma [Discussion](https://github.com/figma/sds/discussions) ou entre em contato com os mantenedores.
