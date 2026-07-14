import { useEffect, useId, useState } from 'react';
import type { ActionDefinition, ActionStatus } from '../lib/define-action';
import { cn } from '../lib/cn';
import { Button } from '../components/Button';
import { Inline, Stack } from '../primitives/Stack';
import { Surface } from '../primitives/Surface';
import { Text } from '../primitives/Text';

export interface ActionReviewProps {
  action: ActionDefinition;
  scope: string;
  /** Editable payload preview shown to the operator. */
  draft: string;
  status: Extract<
    ActionStatus,
    'awaiting-review' | 'executing' | 'completed' | 'failed' | 'stale' | 'dismissed'
  >;
  errorMessage?: string;
  staleReason?: string;
  onConfirm: (draft: string) => void | Promise<void>;
  onDismiss: () => void;
  onRegenerate?: () => void | Promise<void>;
  className?: string;
}

/**
 * Human review gate for agent-generated writes.
 *
 * Use when automation proposes a mutation that requires confirmation.
 * Do not use for ordinary destructive actions already initiated by the user - use Dialog.
 *
 * States: awaiting-review → executing → completed | failed
 *                           ↘ stale (confirmation blocked)
 *                           ↘ dismissed
 */
export function ActionReview({
  action,
  scope,
  draft,
  status,
  errorMessage,
  staleReason = 'Context changed after this draft was created. Confirmation is blocked until you dismiss or regenerate.',
  onConfirm,
  onDismiss,
  onRegenerate,
  className,
}: ActionReviewProps) {
  const headingId = useId();
  const [body, setBody] = useState(draft);
  const [editing, setEditing] = useState(false);
  const locked = status === 'executing' || status === 'completed' || status === 'dismissed';
  const isStale = status === 'stale';
  const canConfirm = status === 'awaiting-review' && body.trim().length > 0;

  useEffect(() => {
    setBody(draft);
    setEditing(false);
  }, [draft]);

  if (status === 'dismissed') {
    return null;
  }

  return (
    <Surface
      as="section"
      variant="review"
      className={cn('ws-action-review', `ws-action-review--${status}`, className)}
      aria-labelledby={headingId}
    >
      <header className="ws-action-review__header">
        <Text variant="meta" tone="review">
          Review proposed action
        </Text>
        <Text as="h3" id={headingId} variant="heading">
          {action.label}
        </Text>
        <Text variant="body" tone="muted">
          {scope}
        </Text>
      </header>

      <Stack gap="panel" className="ws-action-review__body">
        {isStale ? (
          <div role="alert" className="ws-action-review__alert">
            <Text variant="heading" tone="danger">
              Draft is stale
            </Text>
            <Text variant="body" tone="muted">
              {staleReason}
            </Text>
          </div>
        ) : null}

        {status === 'failed' && errorMessage ? (
          <div role="alert" className="ws-action-review__alert">
            <Text variant="heading" tone="danger">
              Action failed
            </Text>
            <Text variant="body" tone="muted">
              {errorMessage}
            </Text>
          </div>
        ) : null}

        {status === 'completed' ? (
          <div className="ws-action-review__success" role="status">
            <Text variant="heading" tone="default">
              Saved
            </Text>
            <Text variant="body" tone="muted">
              The write completed. Downstream surfaces should reflect the new state.
            </Text>
          </div>
        ) : (
          <div className="ws-action-review__draft">
            <Inline justify="space-between">
              <Text variant="label" tone="muted">
                Draft
              </Text>
              {!locked && !isStale ? (
                <Button
                  variant="ghost"
                  size="sm"
                  onPress={() => setEditing((value) => !value)}
                >
                  {editing ? 'Done editing' : 'Edit'}
                </Button>
              ) : null}
            </Inline>
            {editing && !locked && !isStale ? (
              <textarea
                className="ws-action-review__textarea"
                value={body}
                onChange={(event) => setBody(event.target.value)}
                rows={5}
                aria-label="Editable action draft"
              />
            ) : (
              <p className="ws-action-review__preview">{body}</p>
            )}
          </div>
        )}

        <Inline gap="2" wrap className="ws-action-review__actions">
          {status !== 'completed' ? (
            <Button variant="secondary" onPress={onDismiss} isDisabled={status === 'executing'}>
              Dismiss
            </Button>
          ) : null}
          {onRegenerate && (status === 'awaiting-review' || isStale || status === 'failed') ? (
            <Button variant="secondary" onPress={() => void onRegenerate()} isDisabled={locked}>
              Regenerate
            </Button>
          ) : null}
          {status !== 'completed' ? (
            <Button
              variant="primary"
              tone="review"
              pending={status === 'executing'}
              isDisabled={!canConfirm}
              onPress={() => void onConfirm(body.trim())}
            >
              Confirm and save
            </Button>
          ) : null}
        </Inline>
      </Stack>
    </Surface>
  );
}
