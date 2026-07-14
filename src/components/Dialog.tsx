import {
  Dialog as AriaDialog,
  DialogTrigger,
  Modal,
  ModalOverlay,
  Heading,
  Button as AriaButton,
  type DialogProps as AriaDialogProps,
} from 'react-aria-components';
import type { ReactNode } from 'react';
import { cn } from '../lib/cn';
import { Button } from './Button';

export interface DialogProps {
  title: string;
  description?: string;
  trigger: ReactNode;
  children: ReactNode;
  primaryAction?: {
    label: string;
    onPress?: () => void;
    variant?: 'primary' | 'danger';
    pending?: boolean;
  };
  secondaryActionLabel?: string;
  className?: string;
}

/**
 * Modal dialog with required title, focus trap, escape dismissal, and restore focus.
 * Nested dialogs are prohibited - open one dialog at a time.
 */
export function Dialog({
  title,
  description,
  trigger,
  children,
  primaryAction,
  secondaryActionLabel = 'Cancel',
  className,
}: DialogProps) {
  return (
    <DialogTrigger>
      {typeof trigger === 'string' ? (
        <AriaButton className="ws-button ws-button--secondary ws-button--md">{trigger}</AriaButton>
      ) : (
        trigger
      )}
      <ModalOverlay className="ws-modal-overlay">
        <Modal className="ws-modal">
          <AriaDialog className={cn('ws-dialog', className)} aria-label={title}>
            {({ close }) => (
              <>
                <header className="ws-dialog__header">
                  <Heading slot="title" className="ws-dialog__title">
                    {title}
                  </Heading>
                  {description ? <p className="ws-dialog__description">{description}</p> : null}
                </header>
                <div className="ws-dialog__body">{children}</div>
                <footer className="ws-dialog__footer">
                  <Button variant="secondary" onPress={close}>
                    {secondaryActionLabel}
                  </Button>
                  {primaryAction ? (
                    <Button
                      variant={primaryAction.variant === 'danger' ? 'danger' : 'primary'}
                      pending={primaryAction.pending}
                      onPress={() => {
                        primaryAction.onPress?.();
                        close();
                      }}
                    >
                      {primaryAction.label}
                    </Button>
                  ) : null}
                </footer>
              </>
            )}
          </AriaDialog>
        </Modal>
      </ModalOverlay>
    </DialogTrigger>
  );
}

export type { AriaDialogProps as DialogAriaProps };
