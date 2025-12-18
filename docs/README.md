# Simple Design System - Documentacao

Bem-vindo a documentacao do Simple Design System (SDS).

## Documentos Disponiveis

### [Guia de Inicio Rapido](./GETTING_STARTED.md)

Instrucoes para configurar o ambiente e comecar a usar o SDS.

- Instalacao
- Configuracao do projeto
- Primeiro componente
- Importacao de componentes

### [Documentacao da API](./API.md)

Referencia completa de todas as APIs publicas, incluindo:

- **Componentes Primitivos**: Button, Input, Checkbox, Dialog, etc.
- **Componentes de Layout**: Flex, Grid, Section
- **Composicoes**: Cards, Headers, Footers, Heroes
- **Hooks**: useMediaQuery, useAuth, usePricing, useProducts
- **Utilitarios**: AnchorOrButton
- **Camada de Dados**: Providers, Services, Types

### [Exemplos de Uso](./EXAMPLES.md)

Exemplos praticos e patterns comuns:

- Formularios (contato, registro, login)
- Autenticacao (login, header autenticado)
- E-commerce (listagem, carrinho)
- Precos e planos
- Navegacao responsiva
- Modais e dialogs
- Tabelas de dados
- Cards e grids
- Hero sections
- Layouts responsivos

### [Arquitetura](./ARCHITECTURE.md)

Visao geral da arquitetura do projeto:

- Estrutura de diretorios
- Camadas da arquitetura
- Padroes de design
- Fluxo de dados
- Responsividade
- Integracao com Figma
- Boas praticas

## Links Rapidos

- [Storybook Online](https://figma.github.io/sds/storybook)
- [Figma Community File](https://www.figma.com/community/file/1380235722331273046/simple-design-system)
- [React Aria Components](https://react-spectrum.adobe.com/react-aria/components.html)

## Desenvolvimento Local

```bash
# Instalar dependencias
npm install

# Servidor de desenvolvimento
npm run app:dev

# Storybook
npm run storybook
```

## Contribuindo

1. Leia a [Arquitetura](./ARCHITECTURE.md) para entender a estrutura
2. Siga os padroes estabelecidos nos componentes existentes
3. Adicione stories para novos componentes
4. Mantenha a documentacao atualizada

## Suporte

Para duvidas ou problemas:

1. Consulte a documentacao relevante
2. Verifique os exemplos no Storybook
3. Abra uma issue no repositorio
