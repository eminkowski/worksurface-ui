import { useMemo, useState } from 'react';
import type { ActionStatus } from '../lib/define-action';
import { ActionReview } from '../patterns/ActionReview';
import { ActivityTimeline } from '../patterns/ActivityTimeline';
import { CompactQueue } from '../patterns/CompactQueue';
import {
  FilterChip,
  FilterField,
  FilterToolbar,
} from '../patterns/FilterToolbar';
import { addInternalCommentAction } from '../patterns/ProposedAction';
import { Button } from '../components/Button';
import { Dialog } from '../components/Dialog';
import { Menu, MenuOption } from '../components/Menu';
import { Popover } from '../components/Popover';
import { Tooltip } from '../components/Tooltip';
import { Heading, Text } from '../primitives/Text';
import { Inline, Stack } from '../primitives/Stack';
import { Surface } from '../primitives/Surface';
import {
  PRODUCT,
  QUEUE_ITEMS,
  SAMPLE_ACTIVITY,
  SAMPLE_DRAFTS,
} from './domain';

const DRAFT_BY_ID: Record<string, string> = {
  'rel-8841': SAMPLE_DRAFTS.billingNote,
  'rel-8847': SAMPLE_DRAFTS.accessNote,
  'rel-8852': SAMPLE_DRAFTS.auditNote,
  'rel-8859': SAMPLE_DRAFTS.billingNote,
};

export function WorkspaceDemo() {
  const [selectedId, setSelectedId] = useState<string>(QUEUE_ITEMS[0].id);
  const [statusFilter, setStatusFilter] = useState('all');
  const [reviewStatus, setReviewStatus] = useState<
    Extract<
      ActionStatus,
      'awaiting-review' | 'executing' | 'completed' | 'failed' | 'stale' | 'dismissed'
    >
  >('awaiting-review');
  const [draft, setDraft] = useState<string>(SAMPLE_DRAFTS.billingNote);

  const selected = QUEUE_ITEMS.find((item) => item.id === selectedId) ?? QUEUE_ITEMS[0];
  const items = useMemo(
    () =>
      QUEUE_ITEMS.filter(
        (item) => statusFilter === 'all' || item.status.toLowerCase() === statusFilter,
      ).map(({ id, title, meta, status }) => ({ id, title, meta, status })),
    [statusFilter],
  );

  function selectTicket(id: string) {
    setSelectedId(id);
    setDraft(DRAFT_BY_ID[id] ?? SAMPLE_DRAFTS.billingNote);
    if (reviewStatus === 'dismissed' || reviewStatus === 'completed') {
      setReviewStatus('awaiting-review');
    }
  }

  return (
    <div className="ws-workspace">
      <Surface variant="sidebar" className="ws-workspace__nav" aria-label="Product chrome">
        <Text variant="meta" tone="on-sidebar">
          {PRODUCT.name}
        </Text>
        <Heading level={2} tone="on-sidebar" style={{ marginTop: 'var(--space-2)' }}>
          Queue
        </Heading>
        <Text
          variant="body"
          tone="on-sidebar"
          style={{ marginTop: 'var(--space-3)', opacity: 0.72 }}
        >
          Billing · Access · Audit
        </Text>
      </Surface>

      <div className="ws-workspace__body">
        <Surface variant="panel" className="ws-workspace__queue">
          <FilterToolbar
            trailing={
              <Inline gap="2">
                <Menu label="Assign">
                  <MenuOption>Assign to me</MenuOption>
                  <MenuOption>Escalate to billing</MenuOption>
                  <MenuOption>Mark waiting on customer</MenuOption>
                </Menu>
                <Popover
                  title="Saved view"
                  trigger={<Button variant="secondary">Saved views</Button>}
                >
                  <Text variant="body" tone="muted">
                    High priority renewal holds · last 7 days.
                  </Text>
                </Popover>
              </Inline>
            }
          >
            <FilterField label="Status">
              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                aria-label="Status filter"
              >
                <option value="all">All</option>
                <option value="open">Open</option>
                <option value="pending">Pending</option>
                <option value="waiting">Waiting</option>
              </select>
            </FilterField>
            {statusFilter !== 'all' ? (
              <FilterChip onRemove={() => setStatusFilter('all')}>
                Status: {statusFilter}
              </FilterChip>
            ) : null}
          </FilterToolbar>
          <CompactQueue items={items} selectedId={selectedId} onSelect={selectTicket} />
        </Surface>

        <Surface variant="workspace" className="ws-workspace__detail">
          <header className="ws-workspace__detail-header">
            <div>
              <Text variant="meta" tone="muted">
                {selected.meta} · {selected.customer}
              </Text>
              <Heading level={2} style={{ marginTop: 'var(--space-1)' }}>
                {selected.title}
              </Heading>
            </div>
            <Inline gap="2">
              <Tooltip content="Ticket changed after the draft was proposed">
                <Button
                  variant="ghost"
                  size="sm"
                  onPress={() => setReviewStatus('stale')}
                  isDisabled={reviewStatus === 'dismissed' || reviewStatus === 'completed'}
                >
                  Simulate stale
                </Button>
              </Tooltip>
              <Dialog
                title="Close ticket?"
                description="User-initiated. Not an agent proposal."
                trigger={<Button variant="secondary">Close ticket</Button>}
                primaryAction={{ label: 'Close ticket', variant: 'primary' }}
              >
                <Text variant="body" tone="muted">
                  Closes {selected.meta} for {selected.customer}. Use ActionReview when an agent
                  drafts the write.
                </Text>
              </Dialog>
            </Inline>
          </header>

          <div className="ws-workspace__detail-grid">
            <Stack gap="section" className="ws-workspace__main-col">
              {reviewStatus !== 'dismissed' ? (
                <ActionReview
                  action={addInternalCommentAction}
                  scope={`${selected.meta} · ${selected.customer}`}
                  draft={draft}
                  status={reviewStatus}
                  staleReason={`${selected.meta} changed after this note was drafted. Confirm is blocked until you dismiss or regenerate.`}
                  errorMessage="Relay API rejected the write. Retry or dismiss."
                  onConfirm={async (next) => {
                    setDraft(next);
                    setReviewStatus('executing');
                    await wait(700);
                    setReviewStatus('completed');
                  }}
                  onDismiss={() => setReviewStatus('dismissed')}
                  onRegenerate={async () => {
                    setDraft(DRAFT_BY_ID[selected.id] ?? SAMPLE_DRAFTS.billingNote);
                    setReviewStatus('awaiting-review');
                  }}
                />
              ) : (
                <Surface variant="elevated" padding="panel">
                  <Text variant="heading">No pending review</Text>
                  <Text variant="body" tone="muted" style={{ marginTop: 'var(--space-2)' }}>
                    Ask Assist for another internal note when you need a proposal again.
                  </Text>
                  <div style={{ marginTop: 'var(--space-3)' }}>
                    <Button
                      variant="primary"
                      onPress={() => {
                        setDraft(DRAFT_BY_ID[selected.id] ?? SAMPLE_DRAFTS.billingNote);
                        setReviewStatus('awaiting-review');
                      }}
                    >
                      Propose note
                    </Button>
                  </div>
                </Surface>
              )}
            </Stack>

            <Surface variant="panel" padding="panel" className="ws-workspace__side-col">
              <ActivityTimeline entries={SAMPLE_ACTIVITY} />
            </Surface>
          </div>
        </Surface>
      </div>
    </div>
  );
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
