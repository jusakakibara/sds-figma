import { clsx } from "clsx";
import React, { ComponentPropsWithoutRef } from "react";
import { Button as RACButton, Link as RACLink } from "react-aria-components";
import "./button.css";

type ButtonLinkProps = Omit<
  React.ComponentPropsWithoutRef<typeof RACLink>,
  "children" | "className" | "href"
> & {
  href: string;
};

type ButtonButtonProps = Omit<
  React.ComponentPropsWithoutRef<typeof RACButton>,
  "children" | "className"
> & {
  /**
   * Mantém compatibilidade com a API de `<button>`.
   * (O `react-aria-components` já recebe `type`, mas esse campo não existe
   * no modo link e precisa ficar restrito ao modo botão.)
   */
  type?: ComponentPropsWithoutRef<"button">["type"];
  href?: undefined;
};

type ButtonVariant = "primary" | "neutral" | "subtle";
type ButtonDangerVariant = "danger-primary" | "danger-subtle";

type ButtonSharedProps = {
  size?: "small" | "medium";
  children?: React.ReactNode;
  className?: string;
};

type ButtonAsLinkProps = ButtonSharedProps &
  ButtonLinkProps & {
    variant?: ButtonVariant;
  };

type ButtonAsButtonProps = ButtonSharedProps &
  ButtonButtonProps & {
    variant?: ButtonVariant;
  };

export type ButtonProps = ButtonAsLinkProps | ButtonAsButtonProps;
export const Button = React.forwardRef(function Button(
  props: ButtonProps,
  ref: React.ForwardedRef<HTMLElement>,
) {
  const { className, size = "medium", variant = "primary" } = props;
  const classNames = clsx(
    className,
    "button",
    `button-size-${size}`,
    `button-variant-${variant}`,
  );

  if (props.href != null) {
    const link = props as Extract<ButtonProps, { href: string }>;
    // Removemos props internas (size/variant/className) antes de repassar para o RACLink.
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const {
      className: _omitClassName,
      size: _omitSize,
      variant: _omitVariant,
      style: _omitStyle,
      children,
      href,
      ...linkProps
    } = link;
    return (
      <RACLink
        href={href}
        {...linkProps}
        className={classNames}
        ref={ref as React.ForwardedRef<HTMLAnchorElement>}
      >
        {children}
      </RACLink>
    );
  }

  const button = props as Extract<ButtonProps, { href?: undefined }>;
  // Removemos props internas (size/variant/className) antes de repassar para o RACButton.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const {
    className: _omitClassName,
    size: _omitSize,
    variant: _omitVariant,
    style: _omitStyle,
    children,
    href: _omitHref,
    ...buttonProps
  } = button;
  return (
    <RACButton
      {...buttonProps}
      className={classNames}
      ref={ref as React.ForwardedRef<HTMLButtonElement>}
    >
      {children}
    </RACButton>
  );
});

type ButtonDangerAsLinkProps = ButtonSharedProps &
  ButtonLinkProps & {
    variant?: ButtonDangerVariant;
  };

type ButtonDangerAsButtonProps = ButtonSharedProps &
  ButtonButtonProps & {
    variant?: ButtonDangerVariant;
  };

export type ButtonDangerProps = ButtonDangerAsLinkProps | ButtonDangerAsButtonProps;
/**
 * Only used for destructive actions
 */
export const ButtonDanger = React.forwardRef(function Button(
  props: ButtonDangerProps,
  ref: React.ForwardedRef<HTMLElement>,
) {
  const {
    className,
    size = "medium",
    variant = "danger-primary",
  } = props;
  const classNames = clsx(
    className,
    "button",
    `button-size-${size}`,
    `button-variant-${variant}`,
  );

  if (props.href != null) {
    const link = props as Extract<ButtonDangerProps, { href: string }>;
    // Removemos props internas (size/variant/className) antes de repassar para o RACLink.
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const {
      className: _omitClassName,
      size: _omitSize,
      variant: _omitVariant,
      style: _omitStyle,
      children,
      href,
      ...linkProps
    } = link;
    return (
      <RACLink
        href={href}
        {...linkProps}
        className={classNames}
        ref={ref as React.ForwardedRef<HTMLAnchorElement>}
      >
        {children}
      </RACLink>
    );
  }

  const button = props as Extract<ButtonDangerProps, { href?: undefined }>;
  // Removemos props internas (size/variant/className) antes de repassar para o RACButton.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const {
    className: _omitClassName,
    size: _omitSize,
    variant: _omitVariant,
    style: _omitStyle,
    children,
    href: _omitHref,
    ...buttonProps
  } = button;
  return (
    <RACButton
      {...buttonProps}
      className={classNames}
      ref={ref as React.ForwardedRef<HTMLButtonElement>}
    >
      {children}
    </RACButton>
  );
});

export type ButtonGroupProps = React.ComponentPropsWithoutRef<"div"> & {
  align?: "start" | "end" | "center" | "justify" | "stack";
};
export const ButtonGroup = ({
  align = "start",
  className,
  ...props
}: ButtonGroupProps) => {
  const classNames = clsx(
    className,
    "button-group",
    `button-group-align-${align}`,
  );
  return <div className={classNames} {...props} />;
};
