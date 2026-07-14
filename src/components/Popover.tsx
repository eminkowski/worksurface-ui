import {
  Dialog as AriaDialog,
  DialogTrigger,
  Popover as AriaPopover,
  Button as AriaButton,
  Heading,
  type PopoverProps as AriaPopoverProps,
} from 'react-aria-components';
import type { ReactNode } from 'react';
import { cn } from '../lib/cn';

export interface PopoverProps {
  title?: string;
  trigger: ReactNode;
  children: ReactNode;
  placement?: AriaPopoverProps['placement'];
  className?: string;
}

/**
 * Non-modal overlay anchored to a trigger.
 * Prefer Dialog for destructive or blocking decisions.
 */
export function Popover({
  title,
  trigger,
  children,
  placement = 'bottom start',
  className,
}: PopoverProps) {
  return (
    <DialogTrigger>
      {typeof trigger === 'string' ? (
        <AriaButton className="ws-button ws-button--secondary ws-button--md">{trigger}</AriaButton>
      ) : (
        trigger
      )}
      <AriaPopover placement={placement} className={cn('ws-popover', className)}>
        <AriaDialog className="ws-popover__dialog" aria-label={title}>
          {title ? (
            <Heading slot="title" className="ws-popover__title">
              {title}
            </Heading>
          ) : null}
          <div className="ws-popover__body">{children}</div>
        </AriaDialog>
      </AriaPopover>
    </DialogTrigger>
  );
}
