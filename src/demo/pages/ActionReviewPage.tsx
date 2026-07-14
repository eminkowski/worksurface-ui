import { useState } from 'react';
import type { ActionStatus } from '../../lib/define-action';
import { ACTION_STATUS_LABELS } from '../../lib/define-action';
import { ActionReview } from '../../patterns/ActionReview';
import { ProposedAction, addInternalCommentAction } from '../../patterns/ProposedAction';
import { Button } from '../../components/Button';
import { Inline, Stack } from '../../primitives/Stack';
import { Surface } from '../../primitives/Surface';
import { Text } from '../../primitives/Text';
import { SAMPLE_DRAFTS } from '../domain';
import {
  CodeBlock,
  DocPage,
  DocSection,
  DoDont,
  DocSplit,
  GuidanceList,
  Implementation,
  Specimen,
  SpecimenGrid,
} from '../components/DocChrome';

const DRAFT = SAMPLE_DRAFTS.billingNote as string;

type ReviewStatus = Extract<
  ActionStatus,
  'awaiting-review' | 'executing' | 'completed' | 'failed' | 'stale' | 'dismissed'
>;

const LIFECYCLE: { status: ActionStatus; note: string }[] = [
  { status: 'drafted', note: 'Suggested payload exists; review UI may not be open yet.' },
  { status: 'awaiting-review', note: 'Operator can edit, confirm, regenerate, or dismiss.' },
  { status: 'executing', note: 'Confirm in flight - controls lock; aria-busy on primary.' },
  { status: 'completed', note: 'Write succeeded; downstream surfaces should refresh.' },
  { status: 'failed', note: 'Write rejected; allow retry/regenerate or dismiss.' },
  { status: 'stale', note: 'Context drifted - confirm blocked until dismiss/regenerate.' },
  { status: 'dismissed', note: 'Operator abandoned the proposal; component unmounts.' },
];

export function ActionReviewPage() {
  const [liveStatus, setLiveStatus] = useState<ReviewStatus>('awaiting-review');
  const [draft, setDraft] = useState(DRAFT);

  return (
    <DocPage
      eyebrow="Patterns"
      title="Action review"
      description="ActionReview keeps an agent-generated write beside the product context required to evaluate it. The operator can edit, regenerate, dismiss, or confirm the proposal before data changes."
      wide
    >
      <DocSection title="Lifecycle">
        <Specimen label="State machine">
          <div className="ws-lifecycle-diagram" aria-label="Action lifecycle">
            <code>drafted</code>
            <span aria-hidden="true">→</span>
            <code>awaiting-review</code>
            <span aria-hidden="true">→</span>
            <code>executing</code>
            <span aria-hidden="true">→</span>
            <code>completed</code>
            <span className="ws-lifecycle-diagram__branch">↘ failed · stale · dismissed</span>
          </div>
        </Specimen>
      </DocSection>

      <DocSection
        title="Live example"
        description="Drive the lifecycle. The review card stays beside case context - the same adjacency operators need in Relay."
      >
        <Specimen label="Interactive · review + context">
          <Stack gap="panel">
            <Inline gap="2" wrap className="ws-lifecycle-switcher">
              {(
                [
                  'awaiting-review',
                  'executing',
                  'completed',
                  'failed',
                  'stale',
                  'dismissed',
                ] as ReviewStatus[]
              ).map((status) => (
                <Button
                  key={status}
                  size="sm"
                  variant={liveStatus === status ? 'primary' : 'secondary'}
                  tone={liveStatus === status ? 'review' : 'default'}
                  onPress={() => {
                    if (status === 'awaiting-review') setDraft(DRAFT);
                    setLiveStatus(status);
                  }}
                >
                  {ACTION_STATUS_LABELS[status]}
                </Button>
              ))}
            </Inline>

            <div className="ws-action-live">
              <div className="ws-action-live__review">
                {liveStatus === 'dismissed' ? (
                  <Surface variant="elevated" padding="panel">
                    <Text variant="heading">Dismissed</Text>
                    <Text variant="body" tone="muted" style={{ marginTop: 'var(--space-2)' }}>
                      ActionReview returns null. Consuming apps clear related assist state.
                    </Text>
                    <div style={{ marginTop: 'var(--space-3)' }}>
                      <Button
                        variant="primary"
                        onPress={() => {
                          setDraft(DRAFT);
                          setLiveStatus('awaiting-review');
                        }}
                      >
                        Propose again
                      </Button>
                    </div>
                  </Surface>
                ) : (
                  <ActionReview
                    action={addInternalCommentAction}
                    scope="REL-8841 · Northwind Analytics"
                    draft={draft}
                    status={liveStatus}
                    errorMessage="The API rejected the write. Retry or dismiss the draft."
                    staleReason="This ticket changed after the comment was drafted. Review the latest thread before saving."
                    onConfirm={async (next) => {
                      setDraft(next);
                      setLiveStatus('executing');
                      await wait(700);
                      setLiveStatus('completed');
                    }}
                    onDismiss={() => setLiveStatus('dismissed')}
                    onRegenerate={async () => {
                      setDraft(SAMPLE_DRAFTS.accessNote);
                      setLiveStatus('awaiting-review');
                    }}
                  />
                )}
              </div>
              <aside className="ws-action-live__context" aria-label="Case context">
                <Surface variant="panel" padding="panel">
                  <Text variant="meta" tone="muted">
                    REL-8841
                  </Text>
                  <Text variant="heading" style={{ marginTop: 'var(--space-1)' }}>
                    Billing hold on enterprise renewal
                  </Text>
                  <Text variant="body" tone="muted" style={{ marginTop: 'var(--space-2)' }}>
                    Northwind Analytics · High · Open
                  </Text>
                </Surface>
                <Surface variant="panel" padding="panel">
                  <Text variant="heading">Activity</Text>
                  <Stack gap="3" style={{ marginTop: 'var(--space-3)' }}>
                    <div>
                      <Text variant="body">Assist proposed an internal note</Text>
                      <Text variant="meta" tone="muted">
                        Agent · just now
                      </Text>
                    </div>
                    <div>
                      <Text variant="body">Priority raised to High</Text>
                      <Text variant="meta" tone="muted">
                        Operator · 18m ago
                      </Text>
                    </div>
                    <div>
                      <Text variant="body">Customer replied</Text>
                      <Text variant="meta" tone="muted">
                        Northwind · 41m ago
                      </Text>
                    </div>
                  </Stack>
                </Surface>
                <Surface variant="elevated" padding="panel">
                  <Text variant="meta" tone="muted">
                    Audit preview
                  </Text>
                  <Text variant="body" style={{ marginTop: 'var(--space-2)' }}>
                    {liveStatus === 'completed'
                      ? 'add_internal_note · confirmed · operator'
                      : 'add_internal_note · proposed · agent'}
                  </Text>
                </Surface>
              </aside>
            </div>
          </Stack>
        </Specimen>
      </DocSection>

      <DocSection
        title="Lifecycle gallery"
        description="Every durable state at a glance. Drafted uses ProposedAction; the rest use ActionReview."
      >
        <SpecimenGrid>
          {LIFECYCLE.map(({ status, note }) => (
            <Specimen key={status} label={ACTION_STATUS_LABELS[status]}>
              <Stack gap="2">
                <Text variant="body" tone="muted">
                  {note}
                </Text>
                {status === 'drafted' ? (
                  <ProposedAction
                    action={addInternalCommentAction}
                    status="drafted"
                    scope="REL-8841 · Northwind Analytics"
                  >
                    {DRAFT}
                  </ProposedAction>
                ) : status === 'dismissed' ? (
                  <Surface variant="panel" padding="panel">
                    <Text variant="meta" tone="muted">
                      Component unmounted
                    </Text>
                  </Surface>
                ) : (
                  <ActionReview
                    action={addInternalCommentAction}
                    scope="REL-8841 · Northwind Analytics"
                    draft={DRAFT}
                    status={status}
                    errorMessage="The API rejected the write."
                    onConfirm={() => undefined}
                    onDismiss={() => undefined}
                    onRegenerate={() => undefined}
                  />
                )}
              </Stack>
            </Specimen>
          ))}
        </SpecimenGrid>
      </DocSection>

      <DocSection title="Anatomy">
        <Specimen>
          <ol className="ws-anatomy">
            <li>
              <strong>Eyebrow</strong>: "Review proposed action"
            </li>
            <li>
              <strong>Title</strong>: action label from <code>defineAction</code>
            </li>
            <li>
              <strong>Scope</strong>: what will be mutated
            </li>
            <li>
              <strong>Alerts</strong>: stale / failed (role=alert)
            </li>
            <li>
              <strong>Draft</strong>: editable preview of the write payload
            </li>
            <li>
              <strong>Actions</strong>: Dismiss · Regenerate · Confirm (review tone)
            </li>
          </ol>
        </Specimen>
      </DocSection>

      <DocSection title="Usage">
        <DocSplit
          lead={
            <GuidanceList
              items={[
                {
                  title: 'When to use',
                  body: 'An automated or agent-generated action will mutate product data and requires human confirmation.',
                },
                {
                  title: 'When not to use',
                  body: 'Ordinary destructive actions already initiated by the user - use Dialog.',
                },
                {
                  title: 'Action hierarchy',
                  body: 'Confirm is primary (review tone). Regenerate and Dismiss stay secondary. Never hide confirm behind a menu.',
                },
                {
                  title: 'Copy',
                  body: 'Name the write plainly ("Add internal comment"). Stale copy must say confirmation is blocked.',
                },
              ]}
            />
          }
          aside={
            <DoDont
              doItems={[
                'Show the exact mutation and scope',
                'Preserve draft content on failure',
                'Separate proposal from execution in audit',
                'Block confirm while stale',
              ]}
              dontItems={[
                'Use for ordinary user-submitted forms',
                'Hide the target scope',
                'Silently retry stale writes',
                'Treat Dialog and ActionReview as interchangeable',
              ]}
            />
          }
        />
      </DocSection>

      <DocSection title="Accessibility">
        <GuidanceList
          items={[
            {
              title: 'Structure',
              body: 'Section landmark with labelled heading.',
            },
            {
              title: 'Live regions',
              body: 'Stale and failed use role="alert". Completed uses role="status". Pending confirm sets aria-busy.',
            },
            {
              title: 'Keyboard & focus',
              body: 'Edit toggles a textarea; actions remain focusable; consuming apps should leave focus in the review surface while editing.',
            },
          ]}
        />
      </DocSection>

      <DocSection title="Contract & audit">
        <DocSplit
          lead={
            <Stack gap="3">
              <CodeBlock>{`const addInternalNote = defineAction({
  name: "add_internal_note",
  label: "Add internal note",
  risk: "write",
  confirmation: "required",
  input: AddInternalNoteSchema,
});`}</CodeBlock>
              <Text variant="body" tone="muted">
                Review copy, validation, risk badges, and MCP tool schemas can share this definition.
                ProposedAction is the compact disclosure; ActionReview is the gate.
              </Text>
            </Stack>
          }
          aside={
            <Specimen label="Audit representation">
              <Stack gap="2">
                <Text variant="meta" tone="muted">
                  proposed · agent
                </Text>
                <Text variant="body">add_internal_note · awaiting-review</Text>
                <Text variant="meta" tone="muted">
                  confirmed · operator
                </Text>
                <Text variant="body">add_internal_note · completed</Text>
                <Text variant="body" tone="muted">
                  Intent and commitment stay separate rows.
                </Text>
              </Stack>
            </Specimen>
          }
        />
      </DocSection>

      <Implementation
        tokens={[
          '--color-status-review',
          '--color-status-review-soft',
          '--color-status-danger-soft',
          '--radius-control',
        ]}
      >
        <CodeBlock>{`<ActionReview
  action={addInternalCommentAction}
  scope="REL-8841 · Northwind Analytics"
  draft={body}
  status={status}
  onConfirm={confirm}
  onDismiss={dismiss}
/>`}</CodeBlock>
      </Implementation>
    </DocPage>
  );
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
