import {
  OverlayArrow,
  Tooltip as AriaTooltip,
  TooltipTrigger,
  Button as AriaButton,
  type TooltipProps as AriaTooltipProps,
} from 'react-aria-components';
import type { ReactNode } from 'react';
import { cn } from '../lib/cn';

export interface TooltipProps {
  content: ReactNode;
  children: ReactNode;
  placement?: AriaTooltipProps['placement'];
  delay?: number;
}

export function Tooltip({ content, children, placement = 'top', delay = 400 }: TooltipProps) {
  return (
    <TooltipTrigger delay={delay}>
      {typeof children === 'string' ? (
        <AriaButton className="ws-button ws-button--ghost ws-button--sm">{children}</AriaButton>
      ) : (
        children
      )}
      <AriaTooltip placement={placement} className={cn('ws-tooltip')}>
        <OverlayArrow>
          <svg width={8} height={8} viewBox="0 0 8 8" aria-hidden="true">
            <path d="M0 0 L4 4 L8 0" />
          </svg>
        </OverlayArrow>
        {content}
      </AriaTooltip>
    </TooltipTrigger>
  );
}
