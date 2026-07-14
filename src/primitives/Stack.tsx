import type { CSSProperties, ElementType, HTMLAttributes, ReactNode } from 'react';
import { cn } from '../lib/cn';

export type SpaceToken =
  | '1'
  | '2'
  | '3'
  | '4'
  | '5'
  | '6'
  | '8'
  | 'control-x'
  | 'control-y'
  | 'row'
  | 'stack'
  | 'panel'
  | 'section'
  | 'inline'
  | 'none';

const SPACE_VAR: Record<Exclude<SpaceToken, 'none'>, string> = {
  '1': 'var(--space-1)',
  '2': 'var(--space-2)',
  '3': 'var(--space-3)',
  '4': 'var(--space-4)',
  '5': 'var(--space-5)',
  '6': 'var(--space-6)',
  '8': 'var(--space-8)',
  'control-x': 'var(--space-control-x)',
  'control-y': 'var(--space-control-y)',
  row: 'var(--space-row)',
  stack: 'var(--space-stack)',
  panel: 'var(--space-panel)',
  section: 'var(--space-section)',
  inline: 'var(--space-inline)',
};

export function spaceValue(token: SpaceToken): string {
  return token === 'none' ? '0' : SPACE_VAR[token];
}

type PolymorphicProps<E extends ElementType> = {
  as?: E;
  children?: ReactNode;
  className?: string;
} & Omit<HTMLAttributes<HTMLElement>, 'as' | 'children' | 'className'>;

export type StackProps<E extends ElementType = 'div'> = PolymorphicProps<E> & {
  gap?: SpaceToken;
  align?: CSSProperties['alignItems'];
};

export function Stack<E extends ElementType = 'div'>({
  as,
  gap = 'stack',
  align,
  className,
  style,
  children,
  ...rest
}: StackProps<E>) {
  const Comp = as ?? 'div';
  return (
    <Comp
      className={cn('ws-stack', className)}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: spaceValue(gap),
        alignItems: align,
        ...style,
      }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

export type InlineProps<E extends ElementType = 'div'> = PolymorphicProps<E> & {
  gap?: SpaceToken;
  align?: CSSProperties['alignItems'];
  justify?: CSSProperties['justifyContent'];
  wrap?: boolean;
};

export function Inline<E extends ElementType = 'div'>({
  as,
  gap = 'inline',
  align = 'center',
  justify,
  wrap = false,
  className,
  style,
  children,
  ...rest
}: InlineProps<E>) {
  const Comp = as ?? 'div';
  return (
    <Comp
      className={cn('ws-inline', className)}
      style={{
        display: 'flex',
        flexDirection: 'row',
        gap: spaceValue(gap),
        alignItems: align,
        justifyContent: justify,
        flexWrap: wrap ? 'wrap' : undefined,
        ...style,
      }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

export type GridProps = PolymorphicProps<'div'> & {
  gap?: SpaceToken;
  columns?: string;
  minChildWidth?: string;
};

export function Grid({
  gap = 'panel',
  columns,
  minChildWidth,
  className,
  style,
  children,
  ...rest
}: GridProps) {
  return (
    <div
      className={cn('ws-grid', className)}
      style={{
        display: 'grid',
        gap: spaceValue(gap),
        gridTemplateColumns:
          columns ?? (minChildWidth ? `repeat(auto-fit, minmax(${minChildWidth}, 1fr))` : undefined),
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}
