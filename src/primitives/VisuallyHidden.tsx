import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../lib/cn';

export interface VisuallyHiddenProps extends HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
}

/** Hide content visually while keeping it available to assistive tech. */
export function VisuallyHidden({ className, children, ...rest }: VisuallyHiddenProps) {
  return (
    <span className={cn('ws-visually-hidden', className)} {...rest}>
      {children}
    </span>
  );
}
