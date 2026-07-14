import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import { cn } from '../lib/cn';

export type TextTone = 'default' | 'muted' | 'on-action' | 'on-sidebar' | 'review' | 'danger';
export type TextVariant = 'body' | 'label' | 'meta' | 'heading' | 'title' | 'mono';

export interface TextProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  variant?: TextVariant;
  tone?: TextTone;
  children?: ReactNode;
}

const VARIANT_CLASS: Record<TextVariant, string> = {
  body: 'ws-text--body',
  label: 'ws-text--label',
  meta: 'ws-text--meta',
  heading: 'ws-text--heading',
  title: 'ws-text--title',
  mono: 'ws-text--mono',
};

const TONE_CLASS: Record<TextTone, string> = {
  default: 'ws-text--tone-default',
  muted: 'ws-text--tone-muted',
  'on-action': 'ws-text--tone-on-action',
  'on-sidebar': 'ws-text--tone-on-sidebar',
  review: 'ws-text--tone-review',
  danger: 'ws-text--tone-danger',
};

export function Text({
  as,
  variant = 'body',
  tone = 'default',
  className,
  children,
  ...rest
}: TextProps) {
  const Comp =
    as ??
    (variant === 'title' ? 'h2' : variant === 'heading' ? 'h3' : variant === 'label' ? 'label' : 'p');

  return (
    <Comp className={cn('ws-text', VARIANT_CLASS[variant], TONE_CLASS[tone], className)} {...rest}>
      {children}
    </Comp>
  );
}

export interface HeadingProps extends Omit<TextProps, 'variant' | 'as'> {
  level?: 1 | 2 | 3 | 4;
}

export function Heading({ level = 2, tone = 'default', className, children, ...rest }: HeadingProps) {
  const Comp = `h${level}` as const;
  const variant: TextVariant = level <= 2 ? 'title' : 'heading';
  return (
    <Text as={Comp} variant={variant} tone={tone} className={className} {...rest}>
      {children}
    </Text>
  );
}
