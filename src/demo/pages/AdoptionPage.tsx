import { DocPage, DocSection, CodeBlock, GuidanceList } from '../components/DocChrome';
import { Text } from '../../primitives/Text';
import { Surface } from '../../primitives/Surface';
import { Stack } from '../../primitives/Stack';

export function AdoptionPage() {
  return (
    <DocPage
      eyebrow="Foundations"
      title="Adoption"
      description="How a product team should consume Worksurface - exports, overrides, density choice, graduation rules, and accessibility ownership."
      layout="flush"
    >
      <DocSection title="Package boundary">
        <div className="ws-boundary">
          <Surface variant="elevated" padding="panel" className="ws-boundary__box">
            <Text variant="meta" tone="muted">
              Worksurface
            </Text>
            <Stack gap="2" style={{ marginTop: 'var(--space-2)' }}>
              <Text variant="body">Semantic tokens + density modes</Text>
              <Text variant="body">Primitives (Stack, Inline, Grid, Surface)</Text>
              <Text variant="body">Controls + overlays (React Aria wrappers)</Text>
              <Text variant="body">ActionReview + defineAction contracts</Text>
              <Text variant="body">Accessibility behavior for those surfaces</Text>
            </Stack>
          </Surface>
          <div className="ws-boundary__arrow" aria-hidden="true">
            →
          </div>
          <Surface variant="panel" padding="panel" className="ws-boundary__box">
            <Text variant="meta" tone="muted">
              Consuming product
            </Text>
            <Text variant="body" tone="muted" style={{ marginTop: 'var(--space-1)' }}>
              Relay Operations in these docs
            </Text>
            <Stack gap="2" style={{ marginTop: 'var(--space-2)' }}>
              <Text variant="body">Routes, fetching, auth</Text>
              <Text variant="body">Domain schemas and business rules</Text>
              <Text variant="body">Composition of workspace regions</Text>
              <Text variant="body">Product-local panels not ready to share</Text>
            </Stack>
          </Surface>
        </div>
      </DocSection>

      <DocSection title="Compose, don't fork">
        <CodeBlock>{`function RelayCaseWorkspace({ proposal, entries }) {
  return (
    <div data-density="compact">
      <QueueControls />
      <ActionReview
        action={proposal.definition}
        scope={proposal.scope}
        draft={proposal.draft}
        status={proposal.status}
        onConfirm={proposal.confirm}
        onDismiss={proposal.dismiss}
      />
      <ActivityTimeline entries={entries} />
    </div>
  );
}`}</CodeBlock>
      </DocSection>

      <DocSection title="What is exported today">
        <Text variant="body" tone="muted">
          The docs app imports from the library entry (`src/index.ts`): foundations CSS, primitives,
          core components, ActionReview / ProposedAction / queue patterns, and `defineAction`. v0.1
          is not yet an npm package - treat the entry as the future public surface.
        </Text>
      </DocSection>

      <DocSection title="Tokens without every component">
        <GuidanceList
          items={[
            {
              title: 'Allowed',
              body: 'Import tokens.css / base.css and build product UI on Semantic roles + Stack/Inline. Adopt patterns later.',
            },
            {
              title: 'Not allowed',
              body: 'Copying component CSS and editing hex values. Remap --color-* instead.',
            },
          ]}
        />
      </DocSection>

      <DocSection title="Density choice">
        <GuidanceList
          items={[
            {
              title: 'compact',
              body: 'Default for long operator sessions (Relay). Set data-density="compact" on a high ancestor.',
            },
            {
              title: 'comfortable',
              body: 'Demos, marketing, or distance viewing. Does not change type as aggressively as control height.',
            },
          ]}
        />
      </DocSection>

      <DocSection title="Teams may customize">
        <GuidanceList
          items={[
            {
              title: 'Semantic theme values',
              body: 'Remap --color-* roles. Do not restyle buttons with --ws-* primitives.',
            },
            {
              title: 'Product composition',
              body: 'Arrange QueueControls, ActionReview, and domain panels. Glue code stays in the app.',
            },
            {
              title: 'Action definitions',
              body: 'defineAction payloads and confirmation policy live with product schemas; UI consumes them.',
            },
          ]}
        />
      </DocSection>

      <DocSection title="Teams should not override">
        <GuidanceList
          items={[
            {
              title: 'Focus and overlay behavior',
              body: 'Trap, Escape, and restore-focus come from React Aria wrappers.',
            },
            {
              title: 'ActionReview lifecycle',
              body: 'Do not invent a second soft-confirm modal for agent writes.',
            },
            {
              title: 'Spacing outside primitives',
              body: 'No page-local margins that bypass Stack/Inline roles.',
            },
          ]}
        />
      </DocSection>

      <DocSection title="Accessibility ownership">
        <GuidanceList
          items={[
            {
              title: 'Worksurface',
              body: 'Focus rings, overlay keyboard contracts, ActionReview alerts/busy, labeled controls in exported components.',
            },
            {
              title: 'Product',
              body: 'Page landmarks, heading order, live regions for async product events, accessible names for product-only controls.',
            },
          ]}
        />
      </DocSection>

      <DocSection title="When something graduates into Worksurface">
        <Text variant="body" tone="muted">
          Promote a pattern when it appears in more than one product surface, has a stable API, and
          needs a shared accessibility contract. Keep one-off Assist experiments product-local until
          that threshold is real - not aspirational.
        </Text>
      </DocSection>

      <DocSection title="Breaking changes">
        <Text variant="body" tone="muted">
          v0.1 is documentation-first and unpublished. When packaging lands: semantic token renames
          and ActionReview status additions ship as minors with migration notes; removing a status
          or renaming defineAction fields is a major. React Aria upgrades pin overlay behavior  - 
          do not paper over a11y regressions with one-off CSS.
        </Text>
      </DocSection>
    </DocPage>
  );
}
