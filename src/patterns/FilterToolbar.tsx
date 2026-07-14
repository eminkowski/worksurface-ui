import type { ReactNode } from 'react';
import { cn } from '../lib/cn';
import { Inline } from '../primitives/Stack';
import { Text } from '../primitives/Text';

export interface FilterToolbarProps {
  label?: string;
  children: ReactNode;
  trailing?: ReactNode;
  className?: string;
}

export function FilterToolbar({
  label = 'Filters',
  children,
  trailing,
  className,
}: FilterToolbarProps) {
  return (
    <div className={cn('ws-filter-toolbar', className)} role="search" aria-label={label}>
      <Inline gap="3" wrap justify="space-between" align="flex-end">
        <Inline gap="3" wrap align="flex-end">
          {children}
        </Inline>
        {trailing}
      </Inline>
    </div>
  );
}

export interface FilterFieldProps {
  label: string;
  children: ReactNode;
  className?: string;
}

export function FilterField({ label, children, className }: FilterFieldProps) {
  return (
    <label className={cn('ws-filter-field', className)}>
      <Text variant="label" tone="muted" as="span">
        {label}
      </Text>
      <div className="ws-filter-field__control">{children}</div>
    </label>
  );
}

export interface FilterChipProps {
  children: ReactNode;
  onRemove?: () => void;
  className?: string;
}

export function FilterChip({ children, onRemove, className }: FilterChipProps) {
  return (
    <span className={cn('ws-filter-chip', className)}>
      {children}
      {onRemove ? (
        <button type="button" className="ws-filter-chip__remove" onClick={onRemove} aria-label="Remove filter">
          ×
        </button>
      ) : null}
    </span>
  );
}
