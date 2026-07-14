import {
  Button as AriaButton,
  type ButtonProps as AriaButtonProps,
} from 'react-aria-components';
import { cn } from '../lib/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md';
export type ButtonTone = 'default' | 'review';

export interface ButtonProps extends AriaButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  tone?: ButtonTone;
  pending?: boolean;
}

export function Button({
  variant = 'secondary',
  size = 'md',
  tone = 'default',
  pending = false,
  className,
  children,
  isDisabled,
  ...rest
}: ButtonProps) {
  return (
    <AriaButton
      className={cn(
        'ws-button',
        `ws-button--${variant}`,
        `ws-button--${size}`,
        tone !== 'default' && `ws-button--tone-${tone}`,
        pending && 'ws-button--pending',
        className,
      )}
      isDisabled={isDisabled || pending}
      aria-busy={pending || undefined}
      {...rest}
    >
      {pending ? (
        <>
          {children}
          <span className="ws-visually-hidden">Loading</span>
        </>
      ) : (
        children
      )}
    </AriaButton>
  );
}
