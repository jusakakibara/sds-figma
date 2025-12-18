# Perguntas Frequentes (FAQ) - Simple Design System

## Índice

- [Geral](#geral)
- [Instalação e Configuração](#instalação-e-configuração)
- [Componentes](#componentes)
- [Estilização e Temas](#estilização-e-temas)
- [TypeScript](#typescript)
- [Figma e Code Connect](#figma-e-code-connect)
- [Acessibilidade](#acessibilidade)
- [Performance](#performance)
- [Contribuindo](#contribuindo)

---

## Geral

### O que é o Simple Design System?

O Simple Design System (SDS) é um sistema de design base desenvolvido pelo Figma que demonstra como as Variáveis, Estilos, Componentes e Code Connect do Figma podem ser usados em conjunto com uma base de código React para formar um sistema de design web responsivo completo.

### Posso usar o SDS em projetos comerciais?

Sim! O SDS é open source sob a licença MIT, permitindo uso livre em projetos pessoais e comerciais.

### Qual é a diferença entre SDS e outros design systems?

O SDS não é apenas mais um design system. Ele foca em demonstrar as melhores práticas para ponte entre design e desenvolvimento, mantendo honestidade sobre suas implicações no código e oferecendo customizabilidade além da simples camada de temas típica de bibliotecas code-first.

### O SDS está pronto para produção?

O SDS está em fase alpha e serve principalmente como referência e ponto de partida. Embora os componentes sejam funcionais e acessíveis, recomendamos adaptá-los às necessidades específicas do seu projeto antes de usar em produção.

---

## Instalação e Configuração

### Quais são os requisitos mínimos?

- Node.js 16 ou superior
- npm ou yarn
- Navegador moderno com suporte a ES6+

### Como instalo o SDS?

```bash
git clone https://github.com/figma/sds.git
cd sds
npm install
```

Veja o [Guia de Início Rápido](./QUICK-START.md#instalação) para instruções detalhadas.

### Por que o servidor não inicia?

Verifique:
1. Se todas as dependências foram instaladas (`npm install`)
2. Se há conflitos de porta (padrão: 8000 para dev, 6006 para Storybook)
3. Se sua versão do Node.js é compatível

```bash
# Verificar versão do Node
node --version

# Reinstalar dependências
rm -rf node_modules
npm install
```

### Como configuro o ambiente de desenvolvimento?

1. Clone o repositório
2. Instale dependências: `npm install`
3. (Opcional) Configure Figma Auth no arquivo `.env`
4. Execute: `npm run app:dev` ou `npm run storybook`

Veja [Configuração do Ambiente](./QUICK-START.md#instalação) para detalhes.

---

## Componentes

### Como importo componentes?

```tsx
// Componentes primitivos
import { Button, Input, Checkbox } from 'primitives';

// Componentes de layout
import { Flex, Grid } from 'layout';

// Ícones
import { IconCheck, IconX } from 'icons';

// Hooks
import { useMediaQuery } from 'hooks';
```

### Posso usar apenas alguns componentes?

Sim! Embora o SDS seja projetado como um sistema completo, você pode importar e usar apenas os componentes necessários. Cada componente é independente.

### Como customizo um componente?

Todos os componentes aceitam a prop `className` para estilos adicionais:

```tsx
<Button className="meu-botao-customizado">
  Botão Customizado
</Button>
```

```css
.meu-botao-customizado {
  background: linear-gradient(45deg, purple, pink);
  border-radius: 20px;
}
```

Para customizações mais profundas, você pode:
1. Criar um wrapper do componente
2. Copiar e modificar o componente original
3. Sobrescrever Design Tokens

### Por que usar React Aria Components?

React Aria Components fornece:
- Acessibilidade nativa (WCAG 2.1 AA)
- Navegação por teclado completa
- Suporte a leitores de tela
- Estados de foco gerenciados
- Comportamento consistente entre plataformas

Isso permite que o SDS foque na camada visual, enquanto a acessibilidade é garantida pela biblioteca base.

### Existe suporte para Vue/Angular/Svelte?

Atualmente, o SDS é apenas para React. No entanto, os conceitos de Design Tokens e a estrutura podem ser adaptados para outros frameworks.

---

## Estilização e Temas

### Como funcionam os Design Tokens?

Design Tokens são variáveis CSS que definem valores reutilizáveis:

```css
:root {
  --sds-color-primary: #0066cc;
  --sds-size-space-400: 1rem;
}
```

Eles garantem consistência e facilitam a criação de temas.

Veja [Design Tokens](./DESIGN-TOKENS.md) para mais informações.

### Como crio um tema customizado?

Crie um arquivo CSS que sobrescreve os tokens:

```css
/* custom-theme.css */
:root {
  --sds-color-primary: #8b5cf6;
  --sds-color-secondary: #ec4899;
}
```

Importe após o tema base:

```tsx
import './theme.css';
import './custom-theme.css';
```

Veja [Temas Customizados](./DESIGN-TOKENS.md#temas-customizados).

### Como implemento dark mode?

Use o atributo `data-theme`:

```css
[data-theme="dark"] {
  --sds-color-background: #111827;
  --sds-color-text-primary: #f9fafb;
}
```

```tsx
document.documentElement.setAttribute('data-theme', 'dark');
```

Veja [Dark Mode](./DESIGN-TOKENS.md#dark-mode) para implementação completa.

### Posso usar CSS-in-JS ou Styled Components?

Sim! Embora o SDS use CSS nativo com variáveis, você pode integrá-lo com CSS-in-JS:

```tsx
import styled from 'styled-components';
import { Button } from 'primitives';

const StyledButton = styled(Button)`
  background: var(--sds-color-primary);
  &:hover {
    background: var(--sds-color-primary-hover);
  }
`;
```

### Por que não usar Tailwind CSS?

O SDS usa CSS nativo com Design Tokens para:
1. Manter sincronização direta com Figma
2. Demonstrar práticas de tokens puras
3. Evitar dependências adicionais
4. Facilitar customização via variáveis

No entanto, você pode usar Tailwind em conjunto com SDS se preferir.

---

## TypeScript

### O SDS é totalmente tipado?

Sim! Todos os componentes possuem definições TypeScript completas.

### Como importo os tipos?

Os tipos são exportados junto com os componentes:

```tsx
import { Button, type ButtonProps } from 'primitives';

const MyButton: React.FC<ButtonProps> = (props) => {
  return <Button {...props} />;
};
```

Veja [Referência de Tipos](./TYPES-REFERENCE.md).

### Posso usar o SDS com JavaScript puro?

Sim, mas você perderá os benefícios da tipagem. Todos os componentes funcionam em JavaScript, mas TypeScript é altamente recomendado.

### Como estendo os tipos dos componentes?

```tsx
import { type ButtonProps } from 'primitives';

interface MyButtonProps extends ButtonProps {
  badge?: number;
  tooltip?: string;
}

const MyButton: React.FC<MyButtonProps> = ({ badge, tooltip, ...props }) => {
  // implementação
};
```

---

## Figma e Code Connect

### O que é Code Connect?

Code Connect é uma ferramenta do Figma que vincula componentes do Figma diretamente ao código React, permitindo que designers vejam exemplos de código reais no Figma.

### Preciso ter acesso ao arquivo do Figma?

Não é obrigatório. Você pode usar os componentes sem Figma. No entanto, ter acesso ao arquivo permite melhor compreensão das decisões de design.

### Como sincronizo tokens do Figma?

```bash
# Configure o .env com seus tokens
FIGMA_ACCESS_TOKEN=seu_token
FIGMA_FILE_KEY=sua_chave

# Execute o script
npm run script:tokens:rest
```

Veja [Sincronização com Figma](./DESIGN-TOKENS.md#sincronização-com-figma).

### Posso publicar Code Connect sem REST API?

Sim! Use os plugins incluídos em `scripts/tokens/figma-plugin-*` para exportar dados manualmente.

### Como crio conexões para novos componentes?

Crie um arquivo `.figma.tsx`:

```tsx
import figma from '@figma/code-connect';
import { MyComponent } from './MyComponent';

figma.connect(MyComponent, '<FIGMA_URL>', {
  example: (props) => <MyComponent {...props} />,
  props: {
    variant: figma.enum('Variant', {
      Primary: 'primary',
    }),
  },
});
```

Publique: `npx figma connect publish`

---

## Acessibilidade

### Os componentes são acessíveis?

Sim! Todos os componentes seguem WCAG 2.1 AA e são construídos sobre React Aria Components, garantindo:
- Navegação por teclado
- Suporte a leitores de tela
- Estados de foco visíveis
- Contraste de cores adequado

### Como testo a acessibilidade?

1. **Navegação por teclado**: Navegue usando Tab, Arrow Keys, Enter, Escape
2. **Leitores de tela**: Teste com VoiceOver (Mac) ou NVDA (Windows)
3. **Ferramentas automatizadas**: Use Lighthouse, axe DevTools
4. **Contraste**: Verifique com ferramentas como WebAIM Contrast Checker

### Preciso adicionar ARIA attributes manualmente?

Geralmente não. React Aria Components gerencia isso automaticamente. Adicione apenas quando necessário:

```tsx
// Necessário para botões de ícone
<IconButton aria-label="Fechar">
  <IconX />
</IconButton>

// Gerenciado automaticamente
<InputField label="Email" /> // Label já vinculado via ARIA
```

### Como garanto que minha aplicação seja acessível?

1. Use os componentes do SDS (já acessíveis)
2. Forneça labels descritivos
3. Mantenha estrutura semântica HTML
4. Teste com leitores de tela
5. Garanta contraste de cores adequado
6. Teste navegação por teclado

---

## Performance

### O SDS é performático?

Sim! Os componentes são otimizados com:
- React 18 com Concurrent Features
- CSS nativo (sem runtime overhead)
- Code splitting automático
- Componentes leves

### Como otimizo o bundle size?

1. **Tree shaking**: Import apenas o necessário
2. **Code splitting**: Use lazy loading para rotas
3. **Análise**: Use ferramentas como `webpack-bundle-analyzer`

```tsx
// Bom - tree shaking funciona
import { Button, Input } from 'primitives';

// Evite - importa tudo
import * as Primitives from 'primitives';
```

### Posso usar lazy loading com SDS?

Sim! Use React.lazy para componentes pesados:

```tsx
const HeavyComponent = React.lazy(() => 
  import('./HeavyComponent')
);

function App() {
  return (
    <Suspense fallback={<div>Carregando...</div>}>
      <HeavyComponent />
    </Suspense>
  );
}
```

### Como melhoro a performance de renderização?

1. Use `React.memo` para componentes caros
2. Evite inline functions em props
3. Use `useCallback` e `useMemo` quando apropriado
4. Considere virtualização para listas longas

```tsx
// Otimizado
const MemoizedCard = React.memo(Card);

// Com callback
const handleClick = useCallback(() => {
  // ação
}, [dependencies]);
```

---

## Contribuindo

### Como contribuo com o projeto?

1. Fork o repositório
2. Crie uma branch: `git checkout -b feature/minha-feature`
3. Faça suas alterações
4. Commit: `git commit -m 'feat: adiciona nova funcionalidade'`
5. Push e abra um Pull Request

Veja [Guia de Contribuição](./CONTRIBUTING.md).

### Quais tipos de contribuições são aceitas?

- Correções de bugs
- Novos componentes
- Melhorias de acessibilidade
- Documentação
- Testes
- Exemplos e tutoriais

### Como reporto um bug?

Abra uma [issue no GitHub](https://github.com/figma/sds/issues) com:
- Título descritivo
- Passos para reproduzir
- Comportamento esperado vs. atual
- Screenshots (se aplicável)
- Ambiente (navegador, OS, versão)

### Como sugiro uma nova funcionalidade?

Abra uma issue com a tag `enhancement`:
- Descreva o problema que resolve
- Proponha uma solução
- Considere alternativas
- Forneça exemplos de uso

### Quanto tempo leva para revisar um PR?

Os mantenedores revisam PRs geralmente dentro de 1-2 semanas. PRs menores e focados são revisados mais rapidamente.

---

## Problemas Comuns

### Erro: "Cannot find module 'primitives'"

Verifique:
1. Dependências instaladas: `npm install`
2. Path de importação correto
3. TypeScript configurado corretamente

```tsx
// Correto
import { Button } from 'primitives';

// Incorreto
import { Button } from 'src/ui/primitives';
```

### Estilos não aplicados

Certifique-se de importar o tema:

```tsx
// main.tsx ou App.tsx
import './theme.css';
```

### TypeScript não reconhece os tipos

Verifique `tsconfig.json`:

```json
{
  "compilerOptions": {
    "paths": {
      "primitives": ["./src/ui/primitives"],
      "layout": ["./src/ui/layout"]
    }
  }
}
```

### Componente não é acessível

Verifique:
1. Labels fornecidos para inputs
2. `aria-label` em botões de ícone
3. Estrutura HTML semântica
4. Contraste de cores adequado

---

## Recursos Adicionais

### Onde encontro exemplos?

- **[Storybook](https://figma.github.io/sds/storybook)**: Exemplos interativos
- **[Guia de Início Rápido](./QUICK-START.md)**: Exemplos práticos completos
- **[Guia de Componentes](./COMPONENTS.md)**: Padrões de uso

### Existe uma comunidade?

- **GitHub Discussions**: [Participe das discussões](https://github.com/figma/sds/discussions)
- **Issues**: [Reporte problemas](https://github.com/figma/sds/issues)
- **Figma Community**: [Arquivo do design](https://www.figma.com/community/file/1380235722331273046)

### Onde aprendo mais sobre React Aria?

- [Documentação oficial](https://react-spectrum.adobe.com/react-aria/)
- [Guias e exemplos](https://react-spectrum.adobe.com/react-aria/getting-started.html)

### Como me mantenho atualizado?

- Siga o repositório no GitHub
- Watch releases para notificações
- Participe das Discussions
- Siga [@figma no Twitter](https://twitter.com/figma)

---

## Ainda tem dúvidas?

Se sua pergunta não foi respondida:

1. **Busque na documentação**: Use Ctrl+F para buscar
2. **Verifique as Issues**: Pode já ter sido discutida
3. **Abra uma Discussion**: [GitHub Discussions](https://github.com/figma/sds/discussions)
4. **Abra uma Issue**: Para bugs ou feature requests

---

**Última atualização**: Dezembro 2024
**Versão**: 1.0.0
