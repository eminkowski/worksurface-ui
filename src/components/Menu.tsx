import {
  Menu as AriaMenu,
  MenuItem,
  MenuTrigger,
  Popover,
  Button as AriaButton,
  type MenuItemProps,
  type MenuProps,
} from 'react-aria-components';
import type { ReactNode } from 'react';
import { cn } from '../lib/cn';

export interface MenuRootProps {
  label: string;
  children: ReactNode;
  className?: string;
}

export function Menu({ label, children, className }: MenuRootProps) {
  return (
    <MenuTrigger>
      <AriaButton className={cn('ws-button', 'ws-button--secondary', 'ws-button--md', className)}>
        {label}
        <span aria-hidden="true" className="ws-menu__chevron">
          ▾
        </span>
      </AriaButton>
      <Popover className="ws-popover">
        <AriaMenu className="ws-menu">{children}</AriaMenu>
      </Popover>
    </MenuTrigger>
  );
}

export function MenuOption({ className, ...rest }: MenuItemProps) {
  return <MenuItem className={cn('ws-menu__item', className)} {...rest} />;
}

export type { MenuProps };
