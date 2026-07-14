import type { ReactNode } from 'react';
import { z } from 'zod';
import {
  ACTION_STATUS_LABELS,
  defineAction,
  riskLabel,
  type ActionDefinition,
  type ActionStatus,
} from '../lib/define-action';
import { cn } from '../lib/cn';
import { Inline } from '../primitives/Stack';
import { Text } from '../primitives/Text';
import { Surface } from '../primitives/Surface';

export const addInternalCommentInput = z.object({
  ticketId: z.string().min(1),
  ticketSubject: z.string().min(1),
  body: z.string().min(1),
  ticketUpdatedAt: z.string(),
  ticketCommentCount: z.number().int().nonnegative(),
});

export type AddInternalCommentInput = z.infer<typeof addInternalCommentInput>;

export const addInternalCommentAction = defineAction({
  name: 'add_internal_note',
  label: 'Add internal note',
  risk: 'write',
  confirmation: 'required',
  description: 'Propose an internal note for human review before writing to the Relay case.',
  input: addInternalCommentInput,
});

export interface ProposedActionProps {
  action: ActionDefinition;
  status: ActionStatus;
  scope: string;
  children?: ReactNode;
  className?: string;
}

/**
 * Compact disclosure of a proposed agent/system action and its lifecycle status.
 * Pair with ActionReview when confirmation is required.
 */
export function ProposedAction({
  action,
  status,
  scope,
  children,
  className,
}: ProposedActionProps) {
  return (
    <Surface
      as="article"
      variant="elevated"
      padding="panel"
      className={cn('ws-proposed-action', `ws-proposed-action--${status}`, className)}
      aria-label={`${action.label}: ${ACTION_STATUS_LABELS[status]}`}
    >
      <Inline justify="space-between" align="flex-start" wrap>
        <div>
          <Text variant="meta" tone="muted">
            Proposed action
          </Text>
          <Text variant="heading" style={{ marginTop: 'var(--space-1)' }}>
            {action.label}
          </Text>
          <Text variant="body" tone="muted" style={{ marginTop: 'var(--space-1)' }}>
            {scope}
          </Text>
        </div>
        <Inline gap="2" wrap>
          <span className="ws-badge ws-badge--neutral">{riskLabel(action.risk)}</span>
          <span className={cn('ws-badge', statusBadgeClass(status))}>
            {ACTION_STATUS_LABELS[status]}
          </span>
        </Inline>
      </Inline>
      {children ? <div className="ws-proposed-action__body">{children}</div> : null}
    </Surface>
  );
}

function statusBadgeClass(status: ActionStatus): string {
  switch (status) {
    case 'awaiting-review':
    case 'stale':
      return 'ws-badge--review';
    case 'executing':
      return 'ws-badge--info';
    case 'completed':
      return 'ws-badge--success';
    case 'failed':
      return 'ws-badge--danger';
    default:
      return 'ws-badge--neutral';
  }
}
