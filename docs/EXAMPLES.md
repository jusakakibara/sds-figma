# Exemplos de Componentes - Simple Design System

Este documento apresenta exemplos praticos de uso dos componentes do SDS.

## Indice

- [Formularios](#formularios)
- [Autenticacao](#autenticacao)
- [E-commerce](#e-commerce)
- [Precos e Planos](#precos-e-planos)
- [Navegacao](#navegacao)
- [Modais e Dialogs](#modais-e-dialogs)
- [Tabelas de Dados](#tabelas-de-dados)
- [Cards e Grids](#cards-e-grids)
- [Hero Sections](#hero-sections)
- [Layouts Responsivos](#layouts-responsivos)

---

## Formularios

### Formulario de Contato

```tsx
import { Form, InputField, TextareaField, Button, ButtonGroup } from 'primitives';
import { Flex } from 'layout';

function ContactForm() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    console.log(Object.fromEntries(formData));
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Flex direction="column" gap="400">
        <InputField
          label="Name"
          name="name"
          placeholder="Your full name"
          isRequired
        />
        
        <InputField
          label="Email"
          name="email"
          type="email"
          placeholder="your@email.com"
          isRequired
        />
        
        <TextareaField
          label="Message"
          name="message"
          placeholder="How can we help you?"
          description="Maximum 500 characters"
        />
        
        <ButtonGroup align="end">
          <Button type="reset" variant="subtle">Clear</Button>
          <Button type="submit">Send Message</Button>
        </ButtonGroup>
      </Flex>
    </Form>
  );
}
```

### Formulario de Registro com Validacao

```tsx
import { useState } from 'react';
import { 
  Form, 
  InputField, 
  CheckboxField, 
  Button, 
  Notification 
} from 'primitives';
import { Flex } from 'layout';
import { IconCheck } from 'icons';

function RegistrationForm() {
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (data: FormData) => {
    const newErrors: Record<string, string> = {};
    
    if (!data.get('email')?.toString().includes('@')) {
      newErrors.email = 'Please enter a valid email';
    }
    
    const password = data.get('password')?.toString() || '';
    if (password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }
    
    if (data.get('password') !== data.get('confirmPassword')) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const validationErrors = validate(formData);
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    setErrors({});
    setSuccess(true);
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Flex direction="column" gap="400">
        {success && (
          <Notification variant="message" icon={<IconCheck />}>
            Registration successful! Check your email to verify.
          </Notification>
        )}
        
        <InputField
          label="Email"
          name="email"
          type="email"
          errorMessage={errors.email}
          isRequired
        />
        
        <InputField
          label="Password"
          name="password"
          type="password"
          description="Minimum 8 characters"
          errorMessage={errors.password}
          isRequired
        />
        
        <InputField
          label="Confirm Password"
          name="confirmPassword"
          type="password"
          errorMessage={errors.confirmPassword}
          isRequired
        />
        
        <CheckboxField label="I agree to the Terms of Service" isRequired />
        
        <Button type="submit">Create Account</Button>
      </Flex>
    </Form>
  );
}
```

---

## Autenticacao

### Pagina de Login Completa

```tsx
import { useAuth } from 'data';
import { FormBox } from 'compositions';
import { 
  InputField, 
  Button, 
  Text, 
  TextLink, 
  TextTitlePage,
  Notification 
} from 'primitives';
import { Flex, Section } from 'layout';

function LoginPage() {
  const { login, isLoading, error, clearError } = useAuth();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    await login({
      email: formData.get('email') as string,
      password: formData.get('password') as string,
    });
  };

  return (
    <Section padding="1600">
      <Flex container alignPrimary="center">
        <FormBox onSubmit={handleSubmit} style={{ maxWidth: 400 }}>
          <Flex direction="column" gap="600">
            <TextTitlePage>Welcome Back</TextTitlePage>
            
            {error && (
              <Notification 
                variant="alert" 
                isDismissible 
                onDismiss={clearError}
              >
                {error.message}
              </Notification>
            )}
            
            <Flex direction="column" gap="400">
              <InputField
                label="Email"
                name="email"
                type="email"
                placeholder="your@email.com"
                isRequired
              />
              
              <InputField
                label="Password"
                name="password"
                type="password"
                isRequired
              />
            </Flex>
            
            <Button type="submit" isDisabled={isLoading}>
              {isLoading ? 'Signing in...' : 'Sign In'}
            </Button>
            
            <Text>
              Don't have an account?{' '}
              <TextLink href="/register">Sign up</TextLink>
            </Text>
          </Flex>
        </FormBox>
      </Flex>
    </Section>
  );
}
```

### Header com Estado de Autenticacao

```tsx
import { useAuth } from 'data';
import { Header } from 'compositions';
import { 
  Button, 
  Avatar, 
  AvatarBlock,
  Menu, 
  MenuItem, 
  MenuTrigger, 
  MenuPopover 
} from 'primitives';
import { Flex } from 'layout';

function AuthenticatedHeader() {
  const { user, logout } = useAuth();

  return (
    <Header>
      <Flex alignPrimary="end" gap="400">
        {user ? (
          <MenuTrigger>
            <Button variant="subtle">
              <Avatar src={user.avatar} initials={user.name.charAt(0)} />
              {user.name}
            </Button>
            <MenuPopover>
              <Menu>
                <MenuItem>
                  <AvatarBlock title={user.name} description={user.email}>
                    <Avatar src={user.avatar} initials={user.name.charAt(0)} />
                  </AvatarBlock>
                </MenuItem>
                <MenuItem href="/profile">Profile</MenuItem>
                <MenuItem href="/settings">Settings</MenuItem>
                <MenuItem onAction={logout}>Sign Out</MenuItem>
              </Menu>
            </MenuPopover>
          </MenuTrigger>
        ) : (
          <Flex gap="200">
            <Button variant="subtle" href="/login">Sign In</Button>
            <Button href="/register">Get Started</Button>
          </Flex>
        )}
      </Flex>
    </Header>
  );
}
```

---

## E-commerce

### Listagem de Produtos com Filtros

```tsx
import { useProducts } from 'data';
import { 
  ProductInfoCard, 
  ProductInfoCardSkeleton,
  productToProductInfoCardProps 
} from 'compositions';
import { 
  Search, 
  SelectField, 
  SelectItem, 
  Button,
  TextHeading 
} from 'primitives';
import { Flex, Grid, Section } from 'layout';

function ProductCatalog() {
  const { 
    filteredProducts, 
    isLoading, 
    search, 
    setFilters,
    setSort,
    addToCart 
  } = useProducts();

  const categories = ['Electronics', 'Clothing', 'Home', 'Fitness', 'Kitchen'];

  return (
    <Section>
      <Flex container direction="column" gap="600">
        {/* Filters */}
        <Flex gap="400" wrap>
          <Search 
            placeholder="Search products..."
            onSearch={search}
          />
          
          <SelectField 
            label="Category"
            onSelectionChange={(key) => setFilters({ category: key as string })}
          >
            {categories.map(cat => (
              <SelectItem key={cat} id={cat}>{cat}</SelectItem>
            ))}
          </SelectField>
          
          <SelectField 
            label="Sort by"
            onSelectionChange={(key) => setSort(key as any)}
          >
            <SelectItem id="name">Name</SelectItem>
            <SelectItem id="price">Price</SelectItem>
            <SelectItem id="rating">Rating</SelectItem>
            <SelectItem id="newest">Newest</SelectItem>
          </SelectField>
        </Flex>
        
        <TextHeading>
          {filteredProducts.length} products found
        </TextHeading>
        
        {/* Product Grid */}
        <Grid columns="repeat(auto-fill, minmax(280px, 1fr))" gap="400">
          {isLoading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <ProductInfoCardSkeleton key={i} />
            ))
          ) : (
            filteredProducts.map(product => (
              <Flex key={product.id} direction="column" gap="200">
                <ProductInfoCard {...productToProductInfoCardProps(product)} />
                <Button 
                  onPress={() => addToCart(product.id)}
                  isDisabled={!product.inStock}
                >
                  {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                </Button>
              </Flex>
            ))
          )}
        </Grid>
      </Flex>
    </Section>
  );
}
```

### Carrinho de Compras

```tsx
import { useProducts } from 'data';
import { Card } from 'compositions';
import { 
  Image, 
  TextHeading, 
  Text, 
  TextStrong,
  Button,
  ButtonGroup,
  IconButton 
} from 'primitives';
import { Flex, Section } from 'layout';
import { IconX, IconMinus, IconPlus } from 'icons';

function ShoppingCart() {
  const { 
    cart, 
    removeFromCart, 
    updateCartQuantity, 
    clearCart 
  } = useProducts();

  if (cart.items.length === 0) {
    return (
      <Section>
        <Flex container direction="column" alignSecondary="center" gap="400">
          <TextHeading>Your cart is empty</TextHeading>
          <Button href="/products">Continue Shopping</Button>
        </Flex>
      </Section>
    );
  }

  return (
    <Section>
      <Flex container direction="column" gap="600">
        <Flex alignPrimary="space-between" alignSecondary="center">
          <TextHeading>Shopping Cart ({cart.items.length} items)</TextHeading>
          <Button variant="subtle" onPress={clearCart}>Clear Cart</Button>
        </Flex>
        
        <Flex direction="column" gap="400">
          {cart.items.map(({ product, quantity }) => (
            <Card key={product.id} direction="horizontal" padding="600">
              <Image 
                src={product.imageUrl} 
                alt={product.name}
                size="small"
                aspectRatio="1-1"
              />
              
              <Flex direction="column" gap="200" style={{ flex: 1 }}>
                <TextStrong>{product.name}</TextStrong>
                <Text>${product.price}</Text>
              </Flex>
              
              <Flex alignSecondary="center" gap="200">
                <IconButton 
                  aria-label="Decrease quantity"
                  onPress={() => updateCartQuantity(product.id, quantity - 1)}
                  size="small"
                >
                  <IconMinus />
                </IconButton>
                
                <Text>{quantity}</Text>
                
                <IconButton 
                  aria-label="Increase quantity"
                  onPress={() => updateCartQuantity(product.id, quantity + 1)}
                  size="small"
                >
                  <IconPlus />
                </IconButton>
                
                <IconButton 
                  aria-label="Remove item"
                  onPress={() => removeFromCart(product.id)}
                  variant="subtle"
                >
                  <IconX />
                </IconButton>
              </Flex>
            </Card>
          ))}
        </Flex>
        
        <Card variant="stroke" padding="600">
          <Flex alignPrimary="space-between" alignSecondary="center">
            <TextHeading>Total</TextHeading>
            <TextHeading>${cart.total.toFixed(2)}</TextHeading>
          </Flex>
        </Card>
        
        <ButtonGroup align="end">
          <Button variant="subtle" href="/products">Continue Shopping</Button>
          <Button href="/checkout">Proceed to Checkout</Button>
        </ButtonGroup>
      </Flex>
    </Section>
  );
}
```

---

## Precos e Planos

### Pagina de Precos Completa

```tsx
import { useState } from 'react';
import { usePricing } from 'data';
import { 
  PricingCard, 
  PricingCardSkeleton,
  pricingPlanToPricingCardProps 
} from 'compositions';
import { 
  TextContentTitle, 
  SwitchField, 
  Tag 
} from 'primitives';
import { Flex, Grid, Section } from 'layout';

function PricingPage() {
  const { 
    monthlyPlans, 
    annualPlans, 
    currentPlan, 
    setCurrentPlan, 
    isLoading 
  } = usePricing();
  
  const [isAnnual, setIsAnnual] = useState(false);
  const plans = isAnnual ? annualPlans : monthlyPlans;

  return (
    <Section padding="1600">
      <Flex container direction="column" gap="800">
        <TextContentTitle
          title="Choose Your Plan"
          subtitle="Start free, upgrade when you need"
          align="center"
        />
        
        <Flex alignPrimary="center" gap="400" alignSecondary="center">
          <span>Monthly</span>
          <SwitchField
            isSelected={isAnnual}
            onChange={setIsAnnual}
            aria-label="Toggle annual billing"
          />
          <Flex gap="100" alignSecondary="center">
            <span>Annual</span>
            <Tag scheme="positive" variant="secondary">Save 20%</Tag>
          </Flex>
        </Flex>
        
        <Grid columns="repeat(auto-fit, minmax(300px, 1fr))" gap="600">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <PricingCardSkeleton key={i} size="large" />
            ))
          ) : (
            plans.map((plan, index) => (
              <PricingCard
                key={plan.id}
                {...pricingPlanToPricingCardProps(
                  plan, 
                  index, 
                  currentPlan, 
                  setCurrentPlan
                )}
              />
            ))
          )}
        </Grid>
      </Flex>
    </Section>
  );
}
```

---

## Navegacao

### Navegacao Responsiva Completa

```tsx
import { useState } from 'react';
import { useMediaQuery } from 'hooks';
import { 
  Navigation, 
  NavigationPill, 
  Logo,
  Button,
  IconButton,
  Dialog,
  DialogModal 
} from 'primitives';
import { Flex, Section } from 'layout';
import { IconMenu, IconX } from 'icons';

function ResponsiveNavigation() {
  const { isTabletDown } = useMediaQuery();
  const [isOpen, setIsOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');

  const navItems = [
    { id: 'home', label: 'Home', href: '/' },
    { id: 'products', label: 'Products', href: '/products' },
    { id: 'pricing', label: 'Pricing', href: '/pricing' },
    { id: 'about', label: 'About', href: '/about' },
    { id: 'contact', label: 'Contact', href: '/contact' },
  ];

  const NavigationContent = () => (
    <Navigation direction={isTabletDown ? 'column' : 'row'}>
      {navItems.map(item => (
        <NavigationPill
          key={item.id}
          href={item.href}
          isSelected={currentPage === item.id}
          onPress={() => {
            setCurrentPage(item.id);
            setIsOpen(false);
          }}
        >
          {item.label}
        </NavigationPill>
      ))}
    </Navigation>
  );

  return (
    <Section elementType="header" variant="stroke" padding="800">
      <Flex container alignPrimary="space-between" alignSecondary="center">
        <Logo href="/" />
        
        {isTabletDown ? (
          <>
            <IconButton 
              aria-label="Open menu"
              onPress={() => setIsOpen(true)}
              variant="subtle"
            >
              <IconMenu />
            </IconButton>
            
            <DialogModal isOpen={isOpen} onOpenChange={setIsOpen}>
              <Dialog type="sheet">
                <Flex direction="column" gap="600" padding="400">
                  <Flex alignPrimary="end">
                    <IconButton 
                      aria-label="Close menu"
                      onPress={() => setIsOpen(false)}
                      variant="subtle"
                    >
                      <IconX />
                    </IconButton>
                  </Flex>
                  <NavigationContent />
                  <Button href="/signup">Get Started</Button>
                </Flex>
              </Dialog>
            </DialogModal>
          </>
        ) : (
          <Flex gap="600" alignSecondary="center">
            <NavigationContent />
            <Button href="/signup">Get Started</Button>
          </Flex>
        )}
      </Flex>
    </Section>
  );
}
```

---

## Modais e Dialogs

### Dialog de Confirmacao

```tsx
import { useState } from 'react';
import { 
  Dialog, 
  DialogTrigger, 
  DialogModal,
  DialogTitle,
  DialogDescription,
  DialogBody,
  DialogClose,
  Button,
  ButtonDanger,
  ButtonGroup 
} from 'primitives';

function ConfirmDeleteDialog({ onConfirm }: { onConfirm: () => void }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleConfirm = () => {
    onConfirm();
    setIsOpen(false);
  };

  return (
    <DialogTrigger isOpen={isOpen} onOpenChange={setIsOpen}>
      <ButtonDanger>Delete Item</ButtonDanger>
      <DialogModal isDismissable>
        <Dialog>
          <DialogClose onPress={() => setIsOpen(false)} />
          <DialogTitle>Confirm Deletion</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete this item? This action cannot be undone.
          </DialogDescription>
          <DialogBody>
            <ButtonGroup align="end">
              <Button variant="subtle" onPress={() => setIsOpen(false)}>
                Cancel
              </Button>
              <ButtonDanger onPress={handleConfirm}>
                Delete
              </ButtonDanger>
            </ButtonGroup>
          </DialogBody>
        </Dialog>
      </DialogModal>
    </DialogTrigger>
  );
}
```

### Modal de Formulario

```tsx
import { 
  DialogButton,
  DialogTitle,
  DialogBody,
  InputField,
  TextareaField,
  Button,
  ButtonGroup 
} from 'primitives';
import { Flex } from 'layout';

function FeedbackModal() {
  return (
    <DialogButton label="Give Feedback" variant="subtle">
      <DialogTitle>Send Feedback</DialogTitle>
      <DialogBody>
        <Flex direction="column" gap="400">
          <InputField 
            label="Subject" 
            placeholder="What's this about?" 
          />
          <TextareaField 
            label="Message" 
            placeholder="Tell us your thoughts..." 
          />
          <ButtonGroup align="end">
            <Button variant="subtle">Cancel</Button>
            <Button>Send Feedback</Button>
          </ButtonGroup>
        </Flex>
      </DialogBody>
    </DialogButton>
  );
}
```

---

## Tabelas de Dados

### Tabela com Ordenacao e Selecao

```tsx
import { useState } from 'react';
import { 
  Table, 
  TableHead, 
  TableBody, 
  TableRow, 
  TableColumn, 
  TableCell,
  Tag,
  Avatar,
  AvatarBlock 
} from 'primitives';

type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive';
  avatar?: string;
};

const users: User[] = [
  { id: '1', name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'active' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'Editor', status: 'active' },
  { id: '3', name: 'Bob Wilson', email: 'bob@example.com', role: 'Viewer', status: 'inactive' },
];

function UsersTable() {
  const [selectedKeys, setSelectedKeys] = useState<Set<string>>(new Set());

  return (
    <Table 
      striped 
      selectionMode="multiple"
      selectedKeys={selectedKeys}
      onSelectionChange={(keys) => setSelectedKeys(keys as Set<string>)}
    >
      <TableHead>
        <TableColumn allowsSorting>Name</TableColumn>
        <TableColumn>Role</TableColumn>
        <TableColumn align="center">Status</TableColumn>
      </TableHead>
      <TableBody>
        {users.map(user => (
          <TableRow key={user.id} id={user.id}>
            <TableCell>
              <AvatarBlock title={user.name} description={user.email}>
                <Avatar initials={user.name.charAt(0)} />
              </AvatarBlock>
            </TableCell>
            <TableCell>{user.role}</TableCell>
            <TableCell align="center">
              <Tag 
                scheme={user.status === 'active' ? 'positive' : 'neutral'}
              >
                {user.status}
              </Tag>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
```

---

## Cards e Grids

### Grid de Testimonials

```tsx
import { TestimonialCard } from 'compositions';
import { TextContentTitle } from 'primitives';
import { Grid, Section } from 'layout';

const testimonials = [
  {
    heading: "SDS made our design process so much faster!",
    name: "Alice Johnson",
    username: "alicejohnson",
    initials: "AJ",
  },
  {
    heading: "The components are beautifully designed and easy to customize.",
    name: "Bob Smith",
    username: "bobsmith",
    initials: "BS",
  },
  {
    heading: "Best design system I've worked with. Highly recommended!",
    name: "Carol Williams",
    username: "carolw",
    initials: "CW",
  },
];

function TestimonialsSection() {
  return (
    <Section padding="1600">
      <Flex container direction="column" gap="800">
        <TextContentTitle
          title="What Our Users Say"
          subtitle="Trusted by designers and developers worldwide"
          align="center"
        />
        
        <Grid columns="repeat(auto-fit, minmax(300px, 1fr))" gap="400">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} />
          ))}
        </Grid>
      </Flex>
    </Section>
  );
}
```

### Grid de Estatisticas

```tsx
import { StatsCard } from 'compositions';
import { TextContentTitle } from 'primitives';
import { Grid, Section } from 'layout';
import { IconUsers, IconDownload, IconStar, IconGlobe } from 'icons';

function StatsSection() {
  const stats = [
    { icon: <IconUsers size="32" />, stat: "10,000+", description: "Active Users" },
    { icon: <IconDownload size="32" />, stat: "50,000+", description: "Downloads" },
    { icon: <IconStar size="32" />, stat: "4.9", description: "Average Rating" },
    { icon: <IconGlobe size="32" />, stat: "120+", description: "Countries" },
  ];

  return (
    <Section variant="brand" padding="1600">
      <Grid columns="repeat(4, 1fr)" gap="400" container>
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </Grid>
    </Section>
  );
}
```

---

## Hero Sections

### Hero com Formulario

```tsx
import { Hero } from 'compositions';
import { 
  TextContentTitle, 
  Form, 
  InputField, 
  Button, 
  ButtonGroup,
  Text 
} from 'primitives';
import { Flex } from 'layout';

function HeroWithSignup() {
  return (
    <Hero variant="brand">
      <TextContentTitle
        title="Build Faster, Design Better"
        subtitle="The complete design system for modern web applications"
        align="center"
      />
      
      <Form singleLine style={{ maxWidth: 500 }}>
        <Flex gap="200" wrap alignSecondary="end">
          <InputField 
            placeholder="Enter your email"
            type="email"
            style={{ flex: 1 }}
          />
          <Button type="submit">Get Started Free</Button>
        </Flex>
      </Form>
      
      <Text>No credit card required. Start building today.</Text>
    </Hero>
  );
}
```

### Hero com Imagem de Fundo

```tsx
import { Hero } from 'compositions';
import { TextContentTitle, Button, ButtonGroup } from 'primitives';

function HeroWithBackground() {
  return (
    <Hero 
      variant="image" 
      src="https://example.com/hero-bg.jpg"
    >
      <TextContentTitle
        title="Welcome to the Future"
        subtitle="Experience the next generation of design systems"
        align="center"
      />
      
      <ButtonGroup align="center">
        <Button>Start Free Trial</Button>
        <Button variant="subtle">Watch Demo</Button>
      </ButtonGroup>
    </Hero>
  );
}
```

---

## Layouts Responsivos

### Dashboard Layout

```tsx
import { useMediaQuery } from 'hooks';
import { 
  Navigation, 
  NavigationButton, 
  TextHeading 
} from 'primitives';
import { Flex, Grid, Section } from 'layout';
import { 
  IconHome, 
  IconUsers, 
  IconSettings, 
  IconChart 
} from 'icons';

function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { isMobile } = useMediaQuery();

  const navItems = [
    { icon: <IconHome />, label: 'Dashboard', href: '/dashboard' },
    { icon: <IconUsers />, label: 'Users', href: '/users' },
    { icon: <IconChart />, label: 'Analytics', href: '/analytics' },
    { icon: <IconSettings />, label: 'Settings', href: '/settings' },
  ];

  const sidebar = (
    <Navigation direction="column">
      {navItems.map(item => (
        <NavigationButton
          key={item.href}
          href={item.href}
          icon={item.icon}
          direction={isMobile ? 'row' : 'column'}
          size="small"
        >
          {!isMobile && item.label}
        </NavigationButton>
      ))}
    </Navigation>
  );

  if (isMobile) {
    return (
      <Flex direction="column" style={{ minHeight: '100vh' }}>
        <Section padding="600">{children}</Section>
        <Section 
          elementType="footer" 
          variant="stroke" 
          padding="400"
          style={{ position: 'fixed', bottom: 0, left: 0, right: 0 }}
        >
          <Flex alignPrimary="space-between">
            {sidebar}
          </Flex>
        </Section>
      </Flex>
    );
  }

  return (
    <Grid columns="240px 1fr" style={{ minHeight: '100vh' }}>
      <Section variant="stroke" padding="600">
        <Flex direction="column" gap="400">
          <TextHeading>Dashboard</TextHeading>
          {sidebar}
        </Flex>
      </Section>
      <Section padding="600">{children}</Section>
    </Grid>
  );
}
```

### Grid Responsivo de Cards

```tsx
import { useMediaQuery } from 'hooks';
import { Card } from 'compositions';
import { Text } from 'primitives';
import { Grid, Section } from 'layout';

function ResponsiveCardGrid() {
  const { isMobile, isTablet, isDesktop } = useMediaQuery();
  
  const getColumns = () => {
    if (isMobile) return '1fr';
    if (isTablet) return 'repeat(2, 1fr)';
    return 'repeat(4, 1fr)';
  };

  const items = Array.from({ length: 8 }, (_, i) => ({
    id: i + 1,
    title: `Card ${i + 1}`,
  }));

  return (
    <Section>
      <Grid columns={getColumns()} gap="400" container>
        {items.map(item => (
          <Card key={item.id} variant="stroke" padding="600">
            <Text>{item.title}</Text>
          </Card>
        ))}
      </Grid>
    </Section>
  );
}
```

---

## Proximos Passos

- Consulte a [Documentacao da API](./API.md) para referencia completa de props
- Veja o [Storybook](http://localhost:6006) para exemplos interativos
- Explore o [Guia de Arquitetura](./ARCHITECTURE.md) para entender a estrutura
