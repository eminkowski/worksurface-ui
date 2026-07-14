import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../lib/cn';

export type SurfaceVariant = 'canvas' | 'panel' | 'workspace' | 'elevated' | 'review' | 'sidebar';

export interface SurfaceProps extends HTMLAttributes<HTMLElement> {
  as?: 'div' | 'section' | 'aside' | 'article' | 'main';
  variant?: SurfaceVariant;
  padding?: 'none' | 'panel' | 'section';
  children?: ReactNode;
}

const VARIANT_CLASS: Record<SurfaceVariant, string> = {
  canvas: 'ws-surface--canvas',
  panel: 'ws-surface--panel',
  workspace: 'ws-surface--workspace',
  elevated: 'ws-surface--elevated',
  review: 'ws-surface--review',
  sidebar: 'ws-surface--sidebar',
};

const PADDING_CLASS = {
  none: undefined,
  panel: 'ws-surface--pad-panel',
  section: 'ws-surface--pad-section',
} as const;

export function Surface({
  as: Comp = 'div',
  variant = 'workspace',
  padding = 'none',
  className,
  children,
  ...rest
}: SurfaceProps) {
  return (
    <Comp
      className={cn('ws-surface', VARIANT_CLASS[variant], PADDING_CLASS[padding], className)}
      {...rest}
    >
      {children}
    </Comp>
  );
}
