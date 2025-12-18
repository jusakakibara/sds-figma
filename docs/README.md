# Documentação

Esta pasta contém a documentação **gerada** e **mantida** do Simple Design System (SDS).

## Como ler a documentação

- **Componentes (com exemplos)**: veja `docs/components.md` (derivado das stories em `src/stories`).
- **Referência de API (TypeScript)**: veja `docs/api/` (gerado pelo TypeDoc a partir dos exports públicos).

## Como gerar / atualizar

- **Gerar tudo**:

```bash
npm run docs:generate
```

- **Somente API (TypeDoc)**:

```bash
npm run docs:api
```

- **Somente índice de componentes (Storybook → Markdown)**:

```bash
npm run docs:components
```

## Como ver exemplos interativos

Rode o Storybook e navegue pela sidebar (ou pesquise pelo título):

```bash
npm run storybook
```

## O que é considerado “API pública” aqui

A documentação de API é gerada a partir destes entrypoints (barrel exports):

- `src/ui/primitives/index.ts`
- `src/ui/layout/index.ts`
- `src/ui/compositions/index.ts`
- `src/ui/hooks/index.ts`
- `src/ui/utils/index.ts`
- `src/ui/icons/index.ts`
- `src/data/index.ts`

Esses arquivos definem o surface-area público via `export ...`.
