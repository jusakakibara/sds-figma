import React, {
  ComponentPropsWithoutRef,
  ForwardedRef,
  forwardRef,
} from "react";
import { Button as RACButton, Link as RACLink } from "react-aria-components";

export type AnchorOrButtonSharedProps = {
  children?: React.ReactNode;
};

type AnchorOnlyProps = AnchorOrButtonSharedProps &
  ComponentPropsWithoutRef<typeof RACLink> & {
    href: string;
  };

type ButtonOnlyProps = AnchorOrButtonSharedProps &
  ComponentPropsWithoutRef<typeof RACButton> & {
    href?: never;
  };

export type AnchorOrButtonProps = AnchorOnlyProps | ButtonOnlyProps;

function isAnchorProps(
  props: AnchorOrButtonProps,
): props is AnchorOnlyProps {
  return props.href != null;
}

export const AnchorOrButton = forwardRef(function AnchorOrButton(
  props: AnchorOrButtonProps,
  ref: ForwardedRef<HTMLElement>,
) {
  if (isAnchorProps(props)) {
    return (
      <RACLink
        {...props}
        ref={ref as React.ForwardedRef<HTMLAnchorElement>}
      >
        {props.children}
      </RACLink>
    );
  }

  return (
    <RACButton
      {...props}
      ref={ref as React.ForwardedRef<HTMLButtonElement>}
    >
      {props.children}
    </RACButton>
  );
});
