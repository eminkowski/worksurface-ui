import {
  FieldError,
  Input,
  Label,
  Text,
  TextField as AriaTextField,
  type TextFieldProps as AriaTextFieldProps,
} from 'react-aria-components';
import { cn } from '../lib/cn';

export interface TextFieldProps extends Omit<AriaTextFieldProps, 'children'> {
  label: string;
  description?: string;
  errorMessage?: string;
  placeholder?: string;
  hideLabel?: boolean;
}

export function TextField({
  label,
  description,
  errorMessage,
  placeholder,
  hideLabel = false,
  className,
  ...rest
}: TextFieldProps) {
  return (
    <AriaTextField className={cn('ws-field', className)} {...rest}>
      <Label className={cn('ws-field__label', hideLabel && 'ws-visually-hidden')}>{label}</Label>
      <Input className="ws-field__input" placeholder={placeholder} />
      {description ? (
        <Text slot="description" className="ws-field__description">
          {description}
        </Text>
      ) : null}
      {errorMessage ? <FieldError className="ws-field__error">{errorMessage}</FieldError> : null}
    </AriaTextField>
  );
}
