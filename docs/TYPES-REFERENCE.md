# Referência de Tipos - Simple Design System

## Índice

- [Componentes Primitivos](#componentes-primitivos)
  - [Button](#button)
  - [Input](#input)
  - [Checkbox](#checkbox)
  - [Select](#select)
  - [Dialog](#dialog)
- [Layout](#layout)
  - [Flex](#flex)
  - [Grid](#grid)
- [Texto](#texto)
- [Avatar](#avatar)
- [Table](#table)
- [Outros Componentes](#outros-componentes)
- [Tipos Utilitários](#tipos-utilitários)

---

## Componentes Primitivos

### Button

```typescript
type ButtonProps = {
  variant?: 'primary' | 'neutral' | 'subtle';
  size?: 'small' | 'medium';
  type?: 'button' | 'submit' | 'reset';
  href?: string; // Se fornecido, renderiza como <a>
  isDisabled?: boolean;
  children: React.ReactNode;
  onPress?: (e: PressEvent) => void;
} & (
  | React.ButtonHTMLAttributes<HTMLButtonElement>
  | React.AnchorHTMLAttributes<HTMLAnchorElement>
);

type ButtonDangerProps = {
  variant?: 'danger-primary' | 'danger-subtle';
  size?: 'small' | 'medium';
  type?: 'button' | 'submit' | 'reset';
  href?: string;
  isDisabled?: boolean;
  children: React.ReactNode;
  onPress?: (e: PressEvent) => void;
};

type ButtonGroupProps = {
  align?: 'start' | 'end' | 'center' | 'justify' | 'stack';
  className?: string;
  children: React.ReactNode;
} & React.ComponentPropsWithoutRef<'div'>;
```

#### Exemplo de Uso

```tsx
const MyButton: React.FC = () => {
  const handlePress = (e: PressEvent) => {
    console.log('Button pressed');
  };

  return (
    <>
      <Button variant="primary" size="medium" onPress={handlePress}>
        Clique aqui
      </Button>
      
      <Button href="/about" variant="neutral">
        Sobre
      </Button>
      
      <ButtonDanger variant="danger-primary">
        Excluir
      </ButtonDanger>
    </>
  );
};
```

---

### Input

```typescript
type SharedFieldProps = {
  label?: string;
  description?: string | React.ReactNode;
  errorMessage?: string | ((validation: ValidationResult) => string);
};

type InputFieldProps = SharedFieldProps & {
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url';
  isRequired?: boolean;
  isDisabled?: boolean;
  isReadOnly?: boolean;
  autoComplete?: string;
  pattern?: string;
  minLength?: number;
  maxLength?: number;
} & Omit<TextFieldProps, 'children'>;

type InputProps = {
  className?: string;
  placeholder?: string;
  type?: string;
} & React.InputHTMLAttributes<HTMLInputElement>;
```

#### Exemplo de Uso

```tsx
const MyForm: React.FC = () => {
  const [email, setEmail] = useState('');
  
  return (
    <InputField
      label="Email"
      type="email"
      value={email}
      onChange={setEmail}
      isRequired
      errorMessage="Email é obrigatório"
      autoComplete="email"
    />
  );
};
```

---

### Checkbox

```typescript
type CheckboxGroupProps = {
  label?: string;
  description?: string | React.ReactNode;
  errorMessage?: string;
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  isDisabled?: boolean;
  isRequired?: boolean;
  children?: React.ReactNode;
} & Omit<RACCheckboxGroupProps, 'children'>;

type CheckboxFieldProps = {
  label?: string;
  description?: string | React.ReactNode;
  errorMessage?: string;
  value?: string;
  isSelected?: boolean;
  defaultSelected?: boolean;
  onChange?: (isSelected: boolean) => void;
  isIndeterminate?: boolean;
  isDisabled?: boolean;
  isRequired?: boolean;
  children?: React.ReactNode;
} & SharedFieldProps & RACCheckboxProps;

type CheckboxProps = {
  className?: string;
} & React.ComponentPropsWithoutRef<'div'>;
```

#### Exemplo de Uso

```tsx
const MyCheckboxes: React.FC = () => {
  const [agreed, setAgreed] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  
  return (
    <>
      <CheckboxField
        isSelected={agreed}
        onChange={setAgreed}
        label="Aceito os termos"
      />
      
      <CheckboxGroup
        label="Interesses"
        value={selected}
        onChange={setSelected}
      >
        <CheckboxField value="tech">Tecnologia</CheckboxField>
        <CheckboxField value="design">Design</CheckboxField>
      </CheckboxGroup>
    </>
  );
};
```

---

### Select

```typescript
type SelectFieldProps<T extends object> = {
  label?: string;
  description?: string | React.ReactNode;
  errorMessage?: string;
  items?: Iterable<T>;
  children: React.ReactNode | ((item: T) => React.ReactNode);
  placeholder?: string;
  selectedKey?: React.Key | null;
  defaultSelectedKey?: React.Key;
  onSelectionChange?: (key: React.Key) => void;
  isDisabled?: boolean;
  isRequired?: boolean;
} & SharedFieldProps & Omit<SelectProps<T>, 'children'>;

type SelectProps<T extends object> = RACSelectProps<T>;

type SelectItemProps = {
  id?: React.Key;
  value?: string;
  textValue?: string;
  isDisabled?: boolean;
  children: React.ReactNode;
  className?: string;
} & ListBoxItemProps;
```

#### Exemplo de Uso

```tsx
interface Country {
  id: string;
  name: string;
}

const MySelect: React.FC = () => {
  const [selected, setSelected] = useState('');
  const countries: Country[] = [
    { id: 'br', name: 'Brasil' },
    { id: 'pt', name: 'Portugal' },
  ];
  
  return (
    <SelectField
      label="País"
      selectedKey={selected}
      onSelectionChange={(key) => setSelected(key as string)}
      items={countries}
    >
      {(item) => <SelectItem id={item.id}>{item.name}</SelectItem>}
    </SelectField>
  );
};
```

---

### Dialog

```typescript
type DialogProps = {
  type?: 'sheet' | 'card';
  className?: string;
  children: React.ReactNode;
} & RACDialogProps;

type DialogTriggerProps = {
  children: React.ReactNode;
} & RACDialogTriggerProps;

type DialogModalProps = {
  isDismissable?: boolean;
  isKeyboardDismissDisabled?: boolean;
  className?: string;
  children: React.ReactNode;
} & RACModalOverlayProps;

type DialogTitleProps = {
  className?: string;
  children: React.ReactNode;
} & TextHeadingProps;

type DialogDescriptionProps = {
  className?: string;
  children: React.ReactNode;
} & TextProps;

type DialogBodyProps = {
  bleed?: boolean;
  className?: string;
  children: React.ReactNode;
} & React.ComponentPropsWithoutRef<'div'>;

type DialogCloseProps = {
  onPress: () => void;
};
```

#### Exemplo de Uso

```tsx
const MyDialog: React.FC = () => {
  return (
    <DialogTrigger>
      <Button>Abrir</Button>
      <DialogModal isDismissable>
        <Dialog type="card">
          <DialogTitle>Confirmar ação</DialogTitle>
          <DialogDescription>
            Tem certeza que deseja continuar?
          </DialogDescription>
          <DialogBody>
            <Text>Esta ação não pode ser desfeita.</Text>
          </DialogBody>
          <ButtonGroup align="end">
            <Button variant="subtle">Cancelar</Button>
            <Button variant="primary">Confirmar</Button>
          </ButtonGroup>
        </Dialog>
      </DialogModal>
    </DialogTrigger>
  );
};
```

---

## Layout

### Flex

```typescript
type FlexProps = {
  alignPrimary?: 'start' | 'end' | 'center' | 'stretch' | 'space-between';
  alignSecondary?: 'start' | 'end' | 'center' | 'stretch' | 'space-between';
  direction?: 'row' | 'row-reverse' | 'column' | 'column-reverse';
  gap?: '100' | '200' | '300' | '400' | '600' | '800' | '1200' | '1600';
  type?: 'quarter' | 'third' | 'half' | 'auto';
  container?: boolean;
  wrap?: boolean;
  className?: string;
  children: React.ReactNode;
} & React.ComponentPropsWithoutRef<'div'>;

type FlexItemProps = {
  size?: 'full' | 'major' | 'minor' | 'half' | 'fill';
  className?: string;
  children?: React.ReactNode;
} & React.ComponentPropsWithoutRef<'div'>;
```

#### Exemplo de Uso

```tsx
const MyLayout: React.FC = () => {
  return (
    <Flex direction="row" gap="600" container wrap>
      <FlexItem size="half">
        <div>Coluna 1</div>
      </FlexItem>
      <FlexItem size="half">
        <div>Coluna 2</div>
      </FlexItem>
    </Flex>
  );
};
```

---

### Grid

```typescript
type GridProps = {
  columns?: string; // CSS grid-template-columns
  rows?: string; // CSS grid-template-rows
  gap?: '100' | '200' | '300' | '400' | '600' | '800' | '1200' | '1600';
  columnGap?: '100' | '200' | '300' | '400' | '600' | '800' | '1200' | '1600';
  rowGap?: '100' | '200' | '300' | '400' | '600' | '800' | '1200' | '1600';
  flow?: 'row' | 'column' | 'row dense' | 'column dense';
  container?: boolean;
  justifyItems?: 'start' | 'end' | 'center' | 'stretch';
  alignItems?: 'start' | 'end' | 'center' | 'stretch';
  className?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
} & React.ComponentPropsWithoutRef<'div'>;

type GridItemProps = {
  column?: React.CSSProperties['gridColumn']; // ex: "1 / 3" ou "span 2"
  row?: React.CSSProperties['gridRow'];
  area?: React.CSSProperties['gridArea'];
  className?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
} & React.ComponentPropsWithoutRef<'div'>;
```

#### Exemplo de Uso

```tsx
const MyGrid: React.FC = () => {
  return (
    <Grid
      columns="repeat(3, 1fr)"
      gap="600"
      container
    >
      <GridItem column="span 2">Maior</GridItem>
      <GridItem>Menor</GridItem>
    </Grid>
  );
};
```

---

## Texto

```typescript
type TextProps = {
  elementType?: string; // padrão: 'p'
  lineHeight?: 'body' | 'single';
  lineClamp?: number; // Trunca após N linhas
  className?: string;
  children: React.ReactNode;
} & RACTextProps;

type TextHeadingProps = {
  elementType?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'; // padrão: 'h3'
  lineClamp?: number;
  className?: string;
  children: React.ReactNode;
} & RACTextProps;

type TextPriceProps = {
  currency: string; // ex: "R$", "$", "€"
  price: string; // ex: "99,90"
  label?: string; // ex: "por mês"
  size?: 'small' | 'large';
  className?: string;
} & RACTextProps;

type TextContentHeadingProps = {
  align?: 'start' | 'center';
  heading: string;
  subheading?: string;
  className?: string;
} & React.ComponentPropsWithoutRef<'div'>;
```

#### Exemplo de Uso

```tsx
const MyText: React.FC = () => {
  return (
    <>
      <TextHeading elementType="h1">Título Principal</TextHeading>
      <Text lineClamp={3}>
        Texto que será truncado após 3 linhas...
      </Text>
      <TextPrice currency="R$" price="199,90" label="por mês" size="large" />
      <TextContentHeading
        heading="Seção"
        subheading="Descrição da seção"
        align="center"
      />
    </>
  );
};
```

---

## Avatar

```typescript
type AvatarProps = {
  src?: string | null;
  square?: boolean; // false = circular, true = quadrado
  initials?: string; // Fallback quando não há imagem
  alt?: string;
  size?: 'small' | 'medium' | 'large';
  className?: string;
} & React.ComponentPropsWithoutRef<'span'>;

type AvatarButtonProps = {
  src?: string | null;
  square?: boolean;
  initials?: string;
  alt?: string;
  size?: 'small' | 'medium' | 'large';
  href?: string; // Se fornecido, renderiza como link
  onClick?: () => void;
  className?: string;
} & AnchorOrButtonProps;

type AvatarBlockProps = {
  title: string;
  description?: string;
  children: React.ReactNode; // Avatar component
  className?: string;
} & React.ComponentPropsWithoutRef<'div'>;

type AvatarGroupProps = {
  max?: number; // Número máximo de avatares a exibir
  spacing?: '100' | '200' | '300' | 'negative-100' | 'negative-200' | 'negative-300';
  children: React.ReactNode;
  className?: string;
} & React.ComponentPropsWithoutRef<'div'>;
```

#### Exemplo de Uso

```tsx
const MyAvatars: React.FC = () => {
  return (
    <>
      <Avatar src="/user.jpg" alt="João" size="medium" />
      <Avatar initials="JS" square size="large" />
      
      <AvatarBlock title="João Silva" description="Developer">
        <Avatar src="/user.jpg" alt="João Silva" />
      </AvatarBlock>
      
      <AvatarGroup max={3} spacing="negative-200">
        <Avatar src="/user1.jpg" alt="User 1" />
        <Avatar src="/user2.jpg" alt="User 2" />
        <Avatar src="/user3.jpg" alt="User 3" />
        <Avatar src="/user4.jpg" alt="User 4" />
      </AvatarGroup>
    </>
  );
};
```

---

## Table

```typescript
type TableProps = {
  bleed?: boolean; // Remove padding lateral
  dense?: boolean; // Reduz espaçamento
  grid?: boolean; // Adiciona bordas de grid
  striped?: boolean; // Linhas alternadas
  selectionMode?: 'none' | 'single' | 'multiple';
  selectionBehavior?: 'toggle' | 'replace';
  selectedKeys?: Selection;
  onSelectionChange?: (keys: Selection) => void;
  sortDescriptor?: SortDescriptor;
  onSortChange?: (descriptor: SortDescriptor) => void;
  className?: string;
  children: React.ReactNode;
} & RACTableProps;

type TableColumnProps = {
  align?: 'start' | 'center' | 'right';
  id?: React.Key;
  allowsSorting?: boolean;
  isRowHeader?: boolean;
  className?: string;
  children: React.ReactNode;
} & RACColumnProps;

type TableRowProps<T extends object> = {
  id?: React.Key;
  columns?: Iterable<T>;
  className?: string;
  children: React.ReactNode | ((item: T) => React.ReactNode);
} & RACRowProps<T>;

type TableCellProps = {
  align?: 'start' | 'center' | 'right';
  className?: string;
  children: React.ReactNode;
} & RACCellProps;

type SortDescriptor = {
  column: React.Key;
  direction: 'ascending' | 'descending';
};
```

#### Exemplo de Uso

```tsx
interface User {
  id: string;
  name: string;
  email: string;
}

const MyTable: React.FC = () => {
  const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>({
    column: 'name',
    direction: 'ascending',
  });
  
  const users: User[] = [
    { id: '1', name: 'João', email: 'joao@email.com' },
    { id: '2', name: 'Maria', email: 'maria@email.com' },
  ];
  
  return (
    <Table
      sortDescriptor={sortDescriptor}
      onSortChange={setSortDescriptor}
      selectionMode="multiple"
    >
      <TableHead>
        <TableColumn id="name" allowsSorting>Nome</TableColumn>
        <TableColumn id="email" allowsSorting>Email</TableColumn>
      </TableHead>
      <TableBody>
        {users.map(user => (
          <TableRow key={user.id} id={user.id}>
            <TableCell>{user.name}</TableCell>
            <TableCell>{user.email}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};
```

---

## Outros Componentes

### Tabs

```typescript
type TabsProps = {
  selectedKey?: React.Key;
  defaultSelectedKey?: React.Key;
  onSelectionChange?: (key: React.Key) => void;
  orientation?: 'horizontal' | 'vertical';
  className?: string;
  children: React.ReactNode;
} & RACTabsProps;

type TabListProps<T extends object> = {
  className?: string;
  children: React.ReactNode;
} & RACTabListProps<T>;

type TabProps = {
  id: React.Key;
  isDisabled?: boolean;
  className?: string;
  children: React.ReactNode;
} & RACTabProps;

type TabPanelProps = {
  id: React.Key;
  className?: string;
  children: React.ReactNode;
} & RACTabPanelProps;
```

### Tooltip

```typescript
type TooltipProps = {
  children: React.ReactNode;
  className?: string;
  offset?: number; // Distância do trigger (padrão: 16)
  placement?: 'top' | 'bottom' | 'left' | 'right';
} & Omit<RACPopoverProps, 'children'>;
```

### Switch

```typescript
type SwitchProps = {
  isSelected?: boolean;
  defaultSelected?: boolean;
  onChange?: (isSelected: boolean) => void;
  isDisabled?: boolean;
  children: React.ReactNode;
  className?: string;
} & RACSwitchProps;
```

---

## Tipos Utilitários

### AnchorOrButton

```typescript
type AnchorOrButtonSharedProps = {
  children?: React.ReactNode;
  href?: string; // Se presente, renderiza como <a>
};

type AnchorOrButtonProps =
  | (RACButtonProps & { href?: never })
  | (ComponentPropsWithoutRef<typeof RACLink> & { href: string })
  & AnchorOrButtonSharedProps;
```

### Eventos

```typescript
// Eventos de Press (React Aria)
interface PressEvent {
  type: 'pressstart' | 'pressend' | 'pressup' | 'press';
  pointerType: 'mouse' | 'pen' | 'touch' | 'keyboard' | 'virtual';
  target: Element;
  shiftKey: boolean;
  ctrlKey: boolean;
  metaKey: boolean;
  altKey: boolean;
}

// Eventos de Selection
type Selection = 'all' | Set<React.Key>;
```

### Validação

```typescript
interface ValidationResult {
  isInvalid: boolean;
  validationErrors: string[];
  validationDetails: ValidationError[];
}

interface ValidationError {
  message: string;
  severity: 'error' | 'warning' | 'info';
}
```

---

## Exemplo Completo com Tipos

```tsx
import React, { useState } from 'react';
import {
  Flex,
  InputField,
  SelectField,
  SelectItem,
  CheckboxField,
  Button,
  ButtonGroup,
  type FlexProps,
  type InputFieldProps,
  type SelectFieldProps,
  type CheckboxFieldProps,
  type ButtonProps,
} from 'primitives';

interface FormData {
  name: string;
  email: string;
  category: string;
  acceptTerms: boolean;
}

interface Category {
  id: string;
  label: string;
}

const MyForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    category: '',
    acceptTerms: false,
  });

  const categories: Category[] = [
    { id: 'tech', label: 'Tecnologia' },
    { id: 'design', label: 'Design' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const flexProps: FlexProps = {
    direction: 'column',
    gap: '600',
    container: true,
  };

  return (
    <form onSubmit={handleSubmit}>
      <Flex {...flexProps}>
        <InputField
          label="Nome"
          value={formData.name}
          onChange={(value) =>
            setFormData((prev) => ({ ...prev, name: value }))
          }
          isRequired
        />

        <InputField
          label="Email"
          type="email"
          value={formData.email}
          onChange={(value) =>
            setFormData((prev) => ({ ...prev, email: value }))
          }
          isRequired
        />

        <SelectField<Category>
          label="Categoria"
          selectedKey={formData.category}
          onSelectionChange={(key) =>
            setFormData((prev) => ({ ...prev, category: key as string }))
          }
          items={categories}
        >
          {(item) => <SelectItem id={item.id}>{item.label}</SelectItem>}
        </SelectField>

        <CheckboxField
          isSelected={formData.acceptTerms}
          onChange={(checked) =>
            setFormData((prev) => ({ ...prev, acceptTerms: checked }))
          }
        >
          Aceito os termos
        </CheckboxField>

        <ButtonGroup align="end">
          <Button type="button" variant="subtle">
            Cancelar
          </Button>
          <Button type="submit" variant="primary">
            Enviar
          </Button>
        </ButtonGroup>
      </Flex>
    </form>
  );
};

export default MyForm;
```

---

## Referências Adicionais

- [React Aria Types](https://react-spectrum.adobe.com/react-aria/index.html)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/)
- [Documentação Completa da API](./API.md)

---

**Última atualização**: Dezembro 2024
