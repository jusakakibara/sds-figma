# Documentação - Simple Design System (SDS)

Bem-vindo à documentação completa do Simple Design System. Este guia fornece informações abrangentes sobre todos os componentes, APIs e práticas recomendadas.

## Índice da Documentação

### Guias de Introdução

- **[Guia de Início Rápido](./QUICK-START.md)**
  - Instalação e configuração
  - Primeiros componentes
  - Exemplos práticos completos
  - Integração com Figma
  - Customização de temas

### Referências de API

- **[Documentação da API](./API.md)**
  - Componentes Primitivos (Button, Input, Checkbox, Select, Dialog, Accordion)
  - Componentes de Layout (Flex, Grid, Section)
  - Hooks (useMediaQuery)
  - Utilitários (AnchorOrButton)
  - Composições
  - Temas e Design Tokens
  - Acessibilidade

- **[Guia de Componentes](./COMPONENTS.md)**
  - Componentes de Texto (Text, TextHeading, TextPrice, etc.)
  - Avatar e variações
  - Table com ordenação e seleção
  - Tabs
  - Tooltip
  - Menu, Navigation, Notification
  - Pagination, Radio, Search
  - Slider, Switch, Tag
  - Textarea, IconButton, Image, Link, Logo
  - Padrões de composição

- **[Índice de Componentes](./COMPONENTS-INDEX.md)**
  - Listagem completa de todos os componentes
  - Organizado por categoria
  - Links rápidos para documentação e tipos
  - Estatísticas e cobertura

### Guias Avançados

- **[Design Tokens](./DESIGN-TOKENS.md)**
  - Sistema completo de tokens
  - Cores, espaçamento, tipografia
  - Temas customizados e dark mode
  - Sincronização com Figma

- **[Referência de Tipos TypeScript](./TYPES-REFERENCE.md)**
  - Tipos completos de todos os componentes
  - Exemplos de uso tipado
  - Tipos utilitários

- **[Guia de Contribuição](./CONTRIBUTING.md)**
  - Como contribuir com o projeto
  - Padrões de código
  - Processo de revisão
  - Adicionando novos componentes

- **[Perguntas Frequentes (FAQ)](./FAQ.md)**
  - Respostas para dúvidas comuns
  - Solução de problemas
  - Guias práticos

---

## Visão Geral do Projeto

O Simple Design System (SDS) é um sistema de design base desenvolvido pelo Figma que demonstra a integração perfeita entre design e código. Ele utiliza:

- **React 18** com TypeScript
- **React Aria Components** para acessibilidade nativa
- **Figma Code Connect** para sincronização design-código
- **Design Tokens** via variáveis CSS
- **Storybook** para documentação interativa

### Características Principais

- **Acessibilidade**: Todos os componentes seguem as diretrizes WCAG 2.1 AA
- **Responsivo**: Suporte nativo para mobile, tablet e desktop
- **Customizável**: Sistema completo de Design Tokens
- **Tipado**: TypeScript em todos os componentes
- **Modular**: Componentes independentes e reutilizáveis

---

## Links Rápidos

### Desenvolvimento

```bash
# Instalar dependências
npm install

# Servidor de desenvolvimento
npm run app:dev

# Storybook
npm run storybook

# Build de produção
npm run build

# Linter
npm run app:lint
```

### Recursos Online

- **[Storybook Online](https://figma.github.io/sds/storybook)** - Documentação interativa de todos os componentes
- **[Arquivo do Figma](https://www.figma.com/community/file/1380235722331273046/simple-design-system)** - Design file no Figma Community
- **[Repositório GitHub](https://github.com/figma/sds)** - Código fonte

---

## Estrutura da Documentação

### Para Iniciantes

Se você está começando com o SDS, recomendamos seguir esta ordem:

1. **[Guia de Início Rápido](./QUICK-START.md)** - Configure seu ambiente e crie seu primeiro componente
2. **[Documentação da API](./API.md)** - Entenda os componentes principais
3. **[Storybook](https://figma.github.io/sds/storybook)** - Explore exemplos interativos

### Para Desenvolvedores

Se você já está familiarizado com sistemas de design:

1. **[Documentação da API](./API.md)** - Referência completa de todos os componentes
2. **[Guia de Componentes](./COMPONENTS.md)** - Padrões avançados e composições
3. **[Guia de Contribuição](./CONTRIBUTING.md)** - Contribua com o projeto

### Para Designers

Se você trabalha com Figma e quer entender a integração:

1. **[Arquivo do Figma](https://www.figma.com/community/file/1380235722331273046/simple-design-system)** - Explore os componentes no Figma
2. **[Code Connect](./QUICK-START.md#integração-com-figma)** - Entenda a sincronização design-código
3. **[Storybook](https://figma.github.io/sds/storybook)** - Veja como os componentes são implementados

---

## Componentes Disponíveis

### Primitivos

Componentes fundamentais que não podem ser reduzidos em subcomponentes:

| Componente | Descrição | Documentação |
|------------|-----------|--------------|
| **Button** | Botões interativos com variantes | [API](./API.md#button) |
| **Input** | Campos de entrada de texto | [API](./API.md#input) |
| **Checkbox** | Caixas de seleção | [API](./API.md#checkbox) |
| **Select** | Menus dropdown | [API](./API.md#select) |
| **Dialog** | Modais e diálogos | [API](./API.md#dialog) |
| **Accordion** | Painéis expansíveis | [API](./API.md#accordion) |
| **Avatar** | Avatares de usuário | [Componentes](./COMPONENTS.md#avatar) |
| **Table** | Tabelas de dados | [Componentes](./COMPONENTS.md#table) |
| **Tabs** | Navegação em abas | [Componentes](./COMPONENTS.md#tabs) |
| **Tooltip** | Dicas contextuais | [Componentes](./COMPONENTS.md#tooltip) |
| **Text** | Hierarquia de texto | [Componentes](./COMPONENTS.md#componentes-de-texto) |

### Layout

Componentes para estruturação de páginas:

| Componente | Descrição | Documentação |
|------------|-----------|--------------|
| **Flex** | Layouts flexbox | [API](./API.md#flex) |
| **Grid** | Layouts em grid | [API](./API.md#grid) |
| **Section** | Containers de seção | [API](./API.md#section) |

### Composições

Exemplos de arranjos dos primitivos:

- Cards (produtos, perfis, artigos)
- Headers (navegação responsiva)
- Footers (múltiplas colunas)
- Forms (layouts de formulários)
- Heroes e Panels (seções de conteúdo)

---

## Exemplo Rápido

```tsx
import { 
  Flex, 
  TextHeading, 
  Text, 
  Button, 
  InputField 
} from 'primitives';

function QuickExample() {
  return (
    <Flex direction="column" gap="600" container>
      <TextHeading>Bem-vindo ao SDS</TextHeading>
      <Text>
        Sistema de design completo com componentes acessíveis e customizáveis.
      </Text>
      
      <InputField
        label="Nome"
        placeholder="Digite seu nome"
      />
      
      <Button variant="primary">
        Começar
      </Button>
    </Flex>
  );
}
```

---

## Design Tokens

O SDS utiliza um sistema completo de Design Tokens organizados em:

### Cores

```css
/* Cores principais */
--sds-color-primary
--sds-color-secondary
--sds-color-success
--sds-color-warning
--sds-color-error

/* Cores de superfície */
--sds-color-background
--sds-color-surface
--sds-color-border-default
```

### Espaçamento

```css
/* Escala de espaçamento */
--sds-size-space-100   /* 4px */
--sds-size-space-200   /* 8px */
--sds-size-space-300   /* 12px */
--sds-size-space-400   /* 16px */
--sds-size-space-600   /* 24px */
--sds-size-space-800   /* 32px */
--sds-size-space-1200  /* 48px */
--sds-size-space-1600  /* 64px */
```

### Tipografia

```css
/* Famílias de fonte */
--sds-font-family-base
--sds-font-family-display

/* Tamanhos */
--sds-font-size-*
--sds-font-line-height-*
```

Consulte o [guia completo de temas](./API.md#temas-e-customização) para mais detalhes.

---

## Acessibilidade

Todos os componentes do SDS são construídos sobre React Aria Components, garantindo:

- **Navegação por Teclado**: Tab, Arrow Keys, Enter, Escape
- **Leitores de Tela**: ARIA labels, roles e descrições
- **Estados Visuais**: Foco, hover e disabled claramente indicados
- **Contraste**: Todas as cores seguem WCAG 2.1 AA
- **Semântica HTML**: Elementos HTML apropriados

### Checklist de Acessibilidade

- [ ] Todos os botões de ícone têm `aria-label`
- [ ] Formulários têm labels visíveis
- [ ] Contraste de cores adequado
- [ ] Navegação por teclado funcional
- [ ] Estados de foco visíveis
- [ ] Texto alternativo em imagens

---

## Scripts Utilitários

O SDS inclui scripts para automação e sincronização com Figma:

### Scripts de Ícones

```bash
# Sincroniza ícones do Figma
npm run script:icons:rest
```

Gera componentes de ícone automaticamente a partir do arquivo do Figma.

### Scripts de Tokens

```bash
# Sincroniza design tokens do Figma
npm run script:tokens:rest
```

Gera variáveis CSS a partir das variáveis e estilos do Figma.

### Scripts de Dev Resources

```bash
# Atualiza dev resources no Figma
npm run script:dev-resources
```

Sincroniza referências de código com componentes do Figma.

Consulte a [documentação de scripts](../scripts/README.md) para mais detalhes.

---

## Integração com Figma

O SDS utiliza **Figma Code Connect** para manter design e código sincronizados:

1. **Design no Figma**: Designers criam e atualizam componentes
2. **Code Connect**: Desenvolvedores conectam componentes React aos do Figma
3. **Sincronização**: Mudanças são refletidas em ambos os lados

### Configuração

```bash
# Configure suas credenciais
FIGMA_ACCESS_TOKEN=seu_token
FIGMA_FILE_KEY=sua_chave

# Publique conexões
npx figma connect publish
```

Veja o [guia de integração](./QUICK-START.md#integração-com-figma) para instruções completas.

---

## Exemplos Práticos

A documentação inclui exemplos completos e funcionais:

- **[Formulário de Login](./QUICK-START.md#formulário-de-login)** - Formulário completo com validação
- **[Dashboard](./QUICK-START.md#dashboard)** - Layout de dashboard com estatísticas
- **[Lista de Produtos](./QUICK-START.md#lista-de-produtos)** - Grid de produtos com filtros
- **[Perfil de Usuário](./QUICK-START.md#perfil-de-usuário)** - Página de perfil com tabs

Explore o [Guia de Início Rápido](./QUICK-START.md#exemplos-práticos) para mais exemplos.

---

## Versionamento

O SDS segue [Semantic Versioning](https://semver.org/):

- **MAJOR**: Mudanças que quebram compatibilidade
- **MINOR**: Novas funcionalidades compatíveis
- **PATCH**: Correções de bugs

### Changelog

Consulte [CHANGELOG.md](../CHANGELOG.md) para o histórico completo de versões.

---

## Suporte

### Canais de Suporte

- **GitHub Issues**: [Reporte bugs e solicite features](https://github.com/figma/sds/issues)
- **Discussões**: [Participe de discussões](https://github.com/figma/sds/discussions)
- **Documentação**: [Explore a documentação completa](./README.md)

### Perguntas Frequentes

**P: Posso usar o SDS em projetos comerciais?**
R: Sim, o SDS é open source e pode ser usado livremente.

**P: Como customizo o tema?**
R: Veja o [guia de customização](./API.md#temas-e-customização).

**P: Os componentes são acessíveis?**
R: Sim, todos seguem WCAG 2.1 AA usando React Aria Components.

**P: Como contribuo com novos componentes?**
R: Consulte o [guia de contribuição](./CONTRIBUTING.md).

---

## Licença

O Simple Design System é open source sob a licença MIT. Veja [LICENSE](../LICENSE) para mais detalhes.

---

## Comunidade

- **Figma Community**: [Duplique o arquivo](https://www.figma.com/community/file/1380235722331273046/simple-design-system)
- **GitHub**: [Contribua com o código](https://github.com/figma/sds)
- **Twitter**: Siga [@figma](https://twitter.com/figma) para atualizações

---

## Agradecimentos

O SDS foi desenvolvido pela equipe do Figma e é mantido pela comunidade open source. Agradecimentos especiais a todos os contribuidores.

---

**Última atualização**: Dezembro 2024
**Versão da documentação**: 1.0.0
