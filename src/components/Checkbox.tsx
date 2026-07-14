import type { ReactNode } from 'react';
import {
  Checkbox as AriaCheckbox,
  type CheckboxProps as AriaCheckboxProps,
} from 'react-aria-components';
import { cn } from '../lib/cn';

export interface CheckboxProps extends AriaCheckboxProps {
  children: ReactNode;
}

export function Checkbox({ className, children, ...rest }: CheckboxProps) {
  return (
    <AriaCheckbox className={cn('ws-checkbox', className)} {...rest}>
      {({ isSelected, isIndeterminate }) => (
        <>
          <span className="ws-checkbox__box" aria-hidden="true" data-selected={isSelected || isIndeterminate}>
            {isIndeterminate ? '–' : isSelected ? '✓' : null}
          </span>
          <span className="ws-checkbox__label">{children}</span>
        </>
      )}
    </AriaCheckbox>
  );
}
