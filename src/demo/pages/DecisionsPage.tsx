import { DocPage, DocSection } from '../components/DocChrome';
import { Text } from '../../primitives/Text';
import { Stack } from '../../primitives/Stack';

const CORE = [
  {
    title: 'Review is amber, not red',
    body: 'Red is reserved for failure and destruction. A proposal waiting on a human needs attention without implying the ticket is already broken. Amber marks "inspect before write."',
  },
  {
    title: 'Proposed and confirmed writes are distinct states',
    body: 'Collapsing "assistant suggested" and "operator saved" into one event hides blame and makes audits useless. The UI and the audit trail both keep proposal and commitment separate.',
  },
  {
    title: 'Status colors are not brand accents',
    body: 'Teal is operational action. Amber is review. Red is danger. Reusing those as marketing colors weakens the only vocabulary operators trust for risk.',
  },
  {
    title: 'Overlays restore focus to the trigger',
    body: 'Keyboard operators jump between queue and workspace constantly. Losing place on Escape is not an acceptable trade for "custom feel." React Aria owns trap/restore; we own visuals.',
  },
] as const;

const REJECTED = [
  {
    title: 'Dialog for agent proposals',
    body: 'Modal-for-everything failed because operators need the queue, thread, and activity visible while editing a draft. ActionReview stays in the workspace; Dialog stays for user-initiated confirms.',
  },
  {
    title: 'Generic Card',
    body: 'Card invited decorative borders on every block. Surface variants already express stacking. If a screen needs a "card," it usually needs a named pattern instead.',
  },
  {
    title: 'Proportional density scaling',
    body: 'Scaling every token - including type - made copy illegible before density felt useful. Compact compresses control height and row gaps; body type stays readable.',
  },
] as const;

const ENFORCEMENT = [
  {
    title: 'No raw palette values in components',
    body: 'No --ws-teal-700 in component CSS. Themes remap semantic roles. Convention in v0.1; a lint rule is on the short list.',
  },
  {
    title: 'No page-specific spacing values',
    body: 'Gaps come from Stack/Inline roles (row, stack, panel, section). One-off margin utilities are how denseness dies across a monorepo.',
  },
  {
    title: 'Monospace limited to machine-facing metadata',
    body: 'IDs, timestamps, tool names, and keyboard hints. Mono section headings made the UI feel like a terminal theme.',
  },
  {
    title: 'Compact as the working default',
    body: 'Relay screens are used for hours. Comfortable remains available for demos and distance viewing.',
  },
] as const;

function DecisionList({ items }: { items: readonly { title: string; body: string }[] }) {
  return (
    <Stack gap="panel" className="ws-decisions">
      {items.map((decision) => (
        <article key={decision.title} className="ws-decision">
          <Text variant="heading">{decision.title}</Text>
          <Text variant="body" tone="muted" style={{ marginTop: 'var(--space-2)' }}>
            {decision.body}
          </Text>
        </article>
      ))}
    </Stack>
  );
}

export function DecisionsPage() {
  return (
    <DocPage
      eyebrow="Foundations"
      title="Design decisions"
      description="Tradeoffs made while extracting reusable UI patterns from a support-operations prototype and exercising them in Relay Operations examples."
      layout="flush"
    >
      <DocSection title="Core constraints">
        <DecisionList items={CORE} />
      </DocSection>
      <DocSection title="Rejected approaches">
        <DecisionList items={REJECTED} />
      </DocSection>
      <DocSection title="Enforcement">
        <DecisionList items={ENFORCEMENT} />
      </DocSection>
    </DocPage>
  );
}
