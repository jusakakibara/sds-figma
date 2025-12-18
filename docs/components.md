# Componentes (Storybook)

Este arquivo é **gerado automaticamente** a partir das stories em `src/stories`.

- **Gerar/atualizar**: `npm run docs:components`
- **Rodar Storybook (exemplos interativos)**: `npm run storybook`

## Convenção de importação

Este repo usa aliases no TypeScript/Storybook (veja `tsconfig.json`), então os exemplos normalmente aparecem assim:

`import { Button } from "primitives";`

Se você estiver consumindo os componentes fora deste repo, use os caminhos equivalentes do seu build/bundler (ou configure aliases idênticos).

## Índice

- [SDS](#sds)
- [SDS Compositions](#sds-compositions)
- [SDS Hooks](#sds-hooks)
- [SDS Layout](#sds-layout)
- [SDS Primitives](#sds-primitives)

## SDS

### SDS/Hello

- **Arquivo**: `src/stories/_welcome/Hello.stories.tsx`
- **Exemplos (stories)**: Hello

**Imports (como usado nas stories):**

```tsx
import { Flex, FlexItem, Section } from "layout";
import { Logo, Text, TextHeading, TextLink, TextLinkList, TextListItem } from "primitives";
```


## SDS Compositions

### SDS Compositions/Cards

- **Arquivo**: `src/stories/compositions/Cards.stories.tsx`
- **Exemplos (stories)**: Card, Pricing Card, Product Info Card, Review Card, Stats Card, Testimonial Card

**Imports (como usado nas stories):**

```tsx
import { Card, PricingCard, ProductInfoCard, ReviewCard, StatsCard, TestimonialCard } from "compositions";
import { IconActivity, IconClock, IconCode, IconCompass, IconSmile } from "icons";
import { placeholder } from "images";
import { Flex } from "layout";
import { Button, ButtonGroup, Image, Text, TextHeading } from "primitives";
```


### SDS Compositions/Forms

- **Arquivo**: `src/stories/compositions/Forms.stories.tsx`
- **Exemplos (stories)**: Forms

**Imports (como usado nas stories):**

```tsx
import { FormBox } from "compositions";
import { Button, ButtonGroup, CheckboxField, InputField } from "primitives";
```


## SDS Hooks

### SDS Hooks/useMediaQuery

- **Arquivo**: `src/stories/hooks/useMediaQuery.stories.tsx`
- **Exemplos (stories)**: useMediaQuery

**Imports (como usado nas stories):**

```tsx
import { useMediaQuery } from "hooks";
```


## SDS Layout

### SDS Layout/Flex

- **Arquivo**: `src/stories/layout/Flex.stories.tsx`
- **Exemplos (stories)**: Flex

**Imports (como usado nas stories):**

```tsx
import { Flex, FlexItem } from "layout";
```


### SDS Layout/Grid

- **Arquivo**: `src/stories/layout/Grid.stories.tsx`
- **Exemplos (stories)**: Basic Grid, Grid with GridItems, Grid Areas, Card Grid Layout

**Imports (como usado nas stories):**

```tsx
import { Grid, GridItem } from "layout";
```


### SDS Layout/Section

- **Arquivo**: `src/stories/layout/Section.stories.tsx`
- **Exemplos (stories)**: Section

**Imports (como usado nas stories):**

```tsx
import { placeholder } from "images";
import { Flex, Section } from "layout";
import { TextContentTitle } from "primitives";
```


## SDS Primitives

### SDS Primitives/Accordion

- **Arquivo**: `src/stories/primitives/Accordion.stories.tsx`
- **Exemplos (stories)**: Accordion, Accordion Item

**Imports (como usado nas stories):**

```tsx
import { Accordion, AccordionItem, Text, TextHeading } from "primitives";
```


### SDS Primitives/Avatars

- **Arquivo**: `src/stories/primitives/Avatar.stories.tsx`
- **Exemplos (stories)**: Avatar, Avatar Button, Avatar Block, Avatar Group

**Imports (como usado nas stories):**

```tsx
import { placeholder } from "images";
import { Flex } from "layout";
import { Avatar, AvatarBlock, AvatarButton, AvatarGroup } from "primitives";
```


### SDS Primitives/Buttons

- **Arquivo**: `src/stories/primitives/Button.stories.tsx`
- **Exemplos (stories)**: Button, Button Danger, Button Group

**Imports (como usado nas stories):**

```tsx
import { IconActivity, IconArrowLeft } from "icons";
import { Button, ButtonDanger, ButtonGroup } from "primitives";
```


### SDS Primitives/Buttons

- **Arquivo**: `src/stories/primitives/IconButton.stories.tsx`
- **Exemplos (stories)**: Icon Button, Destructive Icon Button

**Imports (como usado nas stories):**

```tsx
import { IconActivity } from "icons";
import { DestructiveIconButton, IconButton } from "primitives";
```


### SDS Primitives/Dialog

- **Arquivo**: `src/stories/primitives/Dialog.stories.tsx`
- **Exemplos (stories)**: Dialog, Dialog Controlled, Dialog Body Bleed

**Imports (como usado nas stories):**

```tsx
import { IconMenu } from "icons";
import { Button, ButtonGroup, Dialog, DialogBody, DialogButton, DialogClose, DialogDescription, DialogModal, DialogTitle, InputField, Table, TableBody, TableCell, TableColumn, TableHead, TableRow } from "primitives";
```


### SDS Primitives/Image

- **Arquivo**: `src/stories/primitives/Image.stories.tsx`
- **Exemplos (stories)**: Image, Image srcSet, Picture

**Imports (como usado nas stories):**

```tsx
import { placeholder } from "images";
import { Image, Picture, PictureSource } from "primitives";
```


### SDS Primitives/Inputs

- **Arquivo**: `src/stories/primitives/Checkbox.stories.tsx`
- **Exemplos (stories)**: Checkbox Field, Checkbox Group

**Imports (como usado nas stories):**

```tsx
import { Checkbox, CheckboxField, CheckboxGroup } from "primitives";
```


### SDS Primitives/Inputs

- **Arquivo**: `src/stories/primitives/Fieldset.stories.tsx`
- **Exemplos (stories)**: Fieldset

**Imports (como usado nas stories):**

```tsx
import { Button, ButtonGroup, CheckboxField, CheckboxGroup, FieldGroup, Fieldset, Form, InputField, Legend, RadioField, RadioGroup, SelectField, SelectItem, SliderField, Text, TextareaField, formEventTargetToFormData } from "primitives";
```


### SDS Primitives/Inputs

- **Arquivo**: `src/stories/primitives/Input.stories.tsx`
- **Exemplos (stories)**: Input Field

**Imports (como usado nas stories):**

```tsx
import { InputField } from "primitives";
```


### SDS Primitives/Inputs

- **Arquivo**: `src/stories/primitives/Radio.stories.tsx`
- **Exemplos (stories)**: Radio Field, Radio Group

**Imports (como usado nas stories):**

```tsx
import { Radio, RadioField, RadioGroup } from "primitives";
```


### SDS Primitives/Inputs

- **Arquivo**: `src/stories/primitives/Search.stories.tsx`
- **Exemplos (stories)**: Search

**Imports (como usado nas stories):**

```tsx
import { Search } from "primitives";
```


### SDS Primitives/Inputs

- **Arquivo**: `src/stories/primitives/Select.stories.tsx`
- **Exemplos (stories)**: Select Field

**Imports (como usado nas stories):**

```tsx
import { SelectField, SelectItem } from "primitives";
```


### SDS Primitives/Inputs

- **Arquivo**: `src/stories/primitives/Slider.stories.tsx`
- **Exemplos (stories)**: Slider Field

**Imports (como usado nas stories):**

```tsx
import { Slider, SliderField } from "primitives";
```


### SDS Primitives/Inputs

- **Arquivo**: `src/stories/primitives/Switch.stories.tsx`
- **Exemplos (stories)**: Switch Field, Switch Group

**Imports (como usado nas stories):**

```tsx
import { SwitchField, SwitchGroup } from "primitives";
```


### SDS Primitives/Inputs

- **Arquivo**: `src/stories/primitives/Textarea.stories.tsx`
- **Exemplos (stories)**: Textarea Field

**Imports (como usado nas stories):**

```tsx
import { TextareaField } from "primitives";
```


### SDS Primitives/Link

- **Arquivo**: `src/stories/primitives/Link.stories.tsx`
- **Exemplos (stories)**: Link

**Imports (como usado nas stories):**

```tsx
import { Link } from "primitives";
```


### SDS Primitives/ListBox

- **Arquivo**: `src/stories/primitives/ListBox.stories.tsx`
- **Exemplos (stories)**: List Box

**Imports (como usado nas stories):**

```tsx
import { placeholder } from "images";
import { Description, Label, ListBox, ListBoxItem } from "primitives";
```


### SDS Primitives/Menu

- **Arquivo**: `src/stories/primitives/Menu.stories.tsx`
- **Exemplos (stories)**: Menu

**Imports (como usado nas stories):**

```tsx
import { IconMenu } from "icons";
import { MenuButton, MenuDescription, MenuItem, MenuLabel, MenuSeparator, MenuShortcut } from "primitives";
```


### SDS Primitives/Navigation

- **Arquivo**: `src/stories/primitives/Navigation.stories.tsx`
- **Exemplos (stories)**: Navigation Button, Navigation Pill

**Imports (como usado nas stories):**

```tsx
import { IconStar } from "icons";
import { Navigation, NavigationButton, NavigationPill } from "primitives";
```


### SDS Primitives/Notification

- **Arquivo**: `src/stories/primitives/Notification.stories.tsx`
- **Exemplos (stories)**: Notification

**Imports (como usado nas stories):**

```tsx
import { IconInfo } from "icons";
import { Button, ButtonDanger, Notification, Text, TextStrong } from "primitives";
```


### SDS Primitives/Pagination

- **Arquivo**: `src/stories/primitives/Pagination.stories.tsx`
- **Exemplos (stories)**: Pagination

**Imports (como usado nas stories):**

```tsx
import { Pagination, PaginationGap, PaginationList, PaginationNext, PaginationPage, PaginationPrevious } from "primitives";
```


### SDS Primitives/Table

- **Arquivo**: `src/stories/primitives/Table.stories.tsx`
- **Exemplos (stories)**: Table, Table Complex, Porky Pig, Bugs Bunny, Daffy Duck, Table Sorting, Name, Type, Date Modified, Games, Program Files, bootmgr, log.txt

**Imports (como usado nas stories):**

```tsx
import { IconTrash } from "icons";
import { Flex } from "layout";
import { Button, IconButton, Table, TableBody, TableCell, TableColumn, TableColumnProps, TableHead, TableRow, Tag } from "primitives";
```


### SDS Primitives/Tabs

- **Arquivo**: `src/stories/primitives/Tab.stories.tsx`
- **Exemplos (stories)**: Tabs

**Imports (como usado nas stories):**

```tsx
import { Tab, TabList, TabPanel, Tabs } from "primitives";
```


### SDS Primitives/Tags

- **Arquivo**: `src/stories/primitives/Tag.stories.tsx`
- **Exemplos (stories)**: Tag, Tag Button, Tag Toggle Group

**Imports (como usado nas stories):**

```tsx
import { IconAirplay, IconCheck } from "icons";
import { Flex } from "layout";
import { Label, Tag, TagButton, TagToggle, TagToggleGroup, TagToggleList } from "primitives";
```


### SDS Primitives/Text

- **Arquivo**: `src/stories/primitives/Text.stories.tsx`
- **Exemplos (stories)**: Text

**Imports (como usado nas stories):**

```tsx
import { Flex, Section } from "layout";
import { Text, TextCode, TextEmphasis, TextHeading, TextLink, TextLinkList, TextList, TextListItem, TextPrice, TextSmall, TextSmallStrong, TextStrong, TextSubheading, TextSubtitle, TextTitleHero, TextTitlePage } from "primitives";
```


### SDS Primitives/Tooltip

- **Arquivo**: `src/stories/primitives/Tooltip.stories.tsx`
- **Exemplos (stories)**: Tooltip

**Imports (como usado nas stories):**

```tsx
import { IconArrowDown, IconArrowLeft, IconArrowRight, IconArrowUp } from "icons";
import { Flex } from "layout";
import { DialogTrigger, IconButton, TextSmall, TextStrong, Tooltip } from "primitives";
```


---

_Gerado em: 2025-12-18T00:16:45.260Z_
