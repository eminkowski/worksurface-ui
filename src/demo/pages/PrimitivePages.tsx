import { useState } from 'react';
import {
  CodeBlock,
  DocPage,
  DocSection,
  DoDont,
  Specimen,
  SpecimenGrid,
  ViewportFrame,
} from '../components/DocChrome';
import { Grid, Inline, Stack } from '../../primitives/Stack';
import { Surface } from '../../primitives/Surface';
import { Heading, Text } from '../../primitives/Text';
import { Button } from '../../components/Button';
import { FilterChip } from '../../patterns/FilterToolbar';

export function StackPage() {
  return (
    <DocPage
      eyebrow="Primitives"
      title="Stack"
      description="Vertical rhythm via semantic gaps - the primary defense against one-off margin sprawl across product screens."
    >
      <DocSection
        title="Gap roles under pressure"
        description="Same Stack API, different content hierarchies. Prefer roles over ad-hoc rem values."
      >
        <SpecimenGrid>
          <Specimen label='Compact metadata · gap="row"'>
            <Stack gap="row">
              <Text variant="meta" tone="muted">
                REL-8841 · High · Open
              </Text>
              <Text variant="meta" tone="muted">
                Northwind Analytics · 18m ago
              </Text>
            </Stack>
          </Specimen>
          <Specimen label='List entry · gap="stack"'>
            <Stack gap="stack">
              <Text variant="body">Assist proposed an internal note</Text>
              <Text variant="body" tone="muted">
                Add internal note · billing hold
              </Text>
              <Text variant="meta" tone="muted">
                Agent · just now
              </Text>
            </Stack>
          </Specimen>
          <Specimen label='Form section · gap="panel"'>
            <Stack gap="panel">
              <Text variant="label" tone="muted">
                Assignee
              </Text>
              <Text variant="body">Jordan Lee</Text>
              <Text variant="label" tone="muted">
                Priority
              </Text>
              <Text variant="body">High</Text>
            </Stack>
          </Specimen>
          <Specimen label='Page section · gap="section"'>
            <Stack gap="section">
              <div>
                <Heading level={3}>Case context</Heading>
                <Text variant="body" tone="muted" style={{ marginTop: 'var(--space-1)' }}>
                  Outer section gap separates major blocks in the workspace.
                </Text>
              </div>
              <Surface variant="elevated" padding="panel">
                <Text variant="heading">Billing hold on enterprise renewal</Text>
              </Surface>
            </Stack>
          </Specimen>
        </SpecimenGrid>
      </DocSection>

      <DocSection title="Nested stacks">
        <Specimen label="Section contains panel-spaced fields">
          <Stack gap="section">
            <Stack gap="1">
              <Heading level={2}>REL-8841</Heading>
              <Text variant="body" tone="muted">
                Outer section gap separates major blocks.
              </Text>
            </Stack>
            <Surface variant="elevated" padding="panel">
              <Stack gap="panel">
                <Text variant="label" tone="muted">
                  Customer
                </Text>
                <Text variant="body">Northwind Analytics</Text>
                <Text variant="label" tone="muted">
                  Priority
                </Text>
                <Text variant="body">High</Text>
              </Stack>
            </Surface>
          </Stack>
        </Specimen>
      </DocSection>

      <DocSection title="Do / Don't">
        <DoDont
          doItems={[
            'Use semantic gaps (row, stack, panel, section)',
            'Nest stacks when hierarchies differ',
            'Keep related metadata in a tighter stack than sections',
          ]}
          dontItems={[
            'Scatter marginTop utilities on every child',
            'Invent one-off gaps per page',
            'Use section gap for every label/value pair',
          ]}
        />
      </DocSection>

      <DocSection title="API">
        <CodeBlock>{`<Stack gap="section">
  <Heading level={2}>Case context</Heading>
  <ActivityTimeline entries={entries} />
</Stack>`}</CodeBlock>
      </DocSection>
    </DocPage>
  );
}

export function InlinePage() {
  const [wrap, setWrap] = useState(true);
  const [justify, setJustify] = useState<'flex-start' | 'space-between'>('space-between');

  return (
    <DocPage
      eyebrow="Primitives"
      title="Inline"
      description="Horizontal composition for toolbars, chips, badges, and mixed-height metadata - not decorative button rows."
    >
      <DocSection title="Operational toolbar">
        <Specimen
          label="Filters · actions · metadata"
          tokens={[
            { group: 'Spacing', items: ['--space-inline', '--space-2'] },
            { group: 'Density', items: ['--size-control-sm', 'data-density'] },
          ]}
        >
          <Stack gap="panel">
            <Inline gap="2" wrap>
              <Button
                size="sm"
                variant={wrap ? 'primary' : 'secondary'}
                onPress={() => setWrap(true)}
              >
                wrap
              </Button>
              <Button
                size="sm"
                variant={!wrap ? 'primary' : 'secondary'}
                onPress={() => setWrap(false)}
              >
                nowrap
              </Button>
              <Button
                size="sm"
                variant={justify === 'space-between' ? 'primary' : 'secondary'}
                onPress={() => setJustify('space-between')}
              >
                space-between
              </Button>
              <Button
                size="sm"
                variant={justify === 'flex-start' ? 'primary' : 'secondary'}
                onPress={() => setJustify('flex-start')}
              >
                start
              </Button>
            </Inline>

            <Inline gap="3" wrap={wrap} justify={justify} align="center">
              <Inline gap="2" wrap>
                <FilterChip>Status: open</FilterChip>
                <FilterChip>Assignee: me</FilterChip>
                <FilterChip>Priority: high</FilterChip>
              </Inline>
              <Inline gap="2">
                <Button variant="secondary" size="sm">
                  Views
                </Button>
                <Button variant="primary" size="sm">
                  Ask queue
                </Button>
              </Inline>
            </Inline>

            <Inline gap="3" wrap align="baseline">
              <Text variant="heading">Billing hold on enterprise renewal</Text>
              <Text variant="meta" tone="muted">
                REL-8841
              </Text>
              <span className="ws-badge ws-badge--review">Awaiting review</span>
              <Text variant="body" tone="muted">
                Updated 18m ago
              </Text>
            </Inline>
          </Stack>
        </Specimen>
      </DocSection>

      <DocSection title="Mixed heights & overflow">
        <ViewportFrame defaultSize="panel">
          <Surface variant="panel" padding="panel">
            <Inline gap="2" wrap>
              <FilterChip>billing</FilterChip>
              <FilterChip>enterprise</FilterChip>
              <FilterChip>renewal</FilterChip>
              <FilterChip>tax-id</FilterChip>
              <FilterChip>priority-high</FilterChip>
              <FilterChip>region-eu</FilterChip>
            </Inline>
          </Surface>
        </ViewportFrame>
      </DocSection>

      <DocSection title="Do / Don't">
        <DoDont
          doItems={[
            'Enable wrap for chip and filter clusters',
            'Group nested Inlines for local versus trailing actions',
            'Align baselines for title + meta pairs',
          ]}
          dontItems={[
            'Force nowrap on dense filter rows',
            'Hand-space toolbar items with marginLeft',
            'Mix absolute positioning into toolbars',
          ]}
        />
      </DocSection>
    </DocPage>
  );
}

export function GridPage() {
  const [preset, setPreset] = useState<'ops' | 'equal' | 'sidebar'>('ops');

  const columns =
    preset === 'equal'
      ? '1fr 1fr 1fr'
      : preset === 'sidebar'
        ? '14rem minmax(0, 1fr)'
        : 'minmax(14rem, 18rem) minmax(0, 1fr) minmax(12rem, 16rem)';

  return (
    <DocPage
      eyebrow="Primitives"
      title="Grid"
      description="Operational regions - queue, workspace, inspector - not lettered boxes. Demonstrate collapse under constrained viewports."
      wide
    >
      <DocSection title="Product regions">
        <Inline gap="2" wrap style={{ marginBottom: 'var(--space-panel)' }}>
          {(
            [
              ['ops', 'Queue / workspace / inspector'],
              ['sidebar', 'Sidebar / content'],
              ['equal', 'Equal thirds'],
            ] as const
          ).map(([key, label]) => (
            <Button
              key={key}
              size="sm"
              variant={preset === key ? 'primary' : 'secondary'}
              onPress={() => setPreset(key)}
            >
              {label}
            </Button>
          ))}
        </Inline>

        <ViewportFrame defaultSize="wide">
          <div className="ws-grid-demo" data-preset={preset}>
            <Grid gap="panel" columns={columns} className="ws-grid-demo__grid">
              <Surface variant="panel" padding="panel" className="ws-grid-demo__queue">
                <Text variant="meta" tone="muted">
                  Queue
                </Text>
                <Stack gap="3" style={{ marginTop: 'var(--space-3)' }}>
                  <div>
                    <Text variant="body">Billing hold on enterprise renewal</Text>
                    <Text variant="meta" tone="muted">
                      REL-8841 · Open
                    </Text>
                  </div>
                  <div>
                    <Text variant="body">Seat provision failed for new hire cohort</Text>
                    <Text variant="meta" tone="muted">
                      REL-8847 · Pending
                    </Text>
                  </div>
                  <div>
                    <Text variant="body">Audit export stuck after region failover</Text>
                    <Text variant="meta" tone="muted">
                      REL-8852 · Open
                    </Text>
                  </div>
                </Stack>
              </Surface>
              <Surface variant="workspace" padding="panel" className="ws-grid-demo__workspace">
                <Text variant="meta" tone="muted">
                  Workspace · awaiting review
                </Text>
                <Heading level={3} style={{ marginTop: 'var(--space-2)' }}>
                  Billing hold on enterprise renewal
                </Heading>
                <Text variant="body" tone="muted" style={{ marginTop: 'var(--space-2)' }}>
                  Northwind Analytics · ActionReview docked below the thread.
                </Text>
                <div className="ws-badge ws-badge--review" style={{ marginTop: 'var(--space-3)' }}>
                  Add internal note
                </div>
              </Surface>
              {preset !== 'sidebar' ? (
                <Surface variant="panel" padding="panel" className="ws-grid-demo__inspector">
                  <Text variant="meta" tone="muted">
                    Inspector
                  </Text>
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
                  </Stack>
                </Surface>
              ) : null}
            </Grid>
          </div>
        </ViewportFrame>
      </DocSection>

      <DocSection title="Responsive contract">
        <CodeBlock>{`<Grid
  gap="panel"
  columns="minmax(14rem, 18rem) minmax(0, 1fr) minmax(12rem, 16rem)"
>
  <Queue />
  <Workspace />
  <Inspector />
</Grid>

/* At narrower widths, consuming layouts collapse to 1fr
   via composition CSS or ViewportFrame demos - Grid stays
   declarative about the intentional desktop structure. */`}</CodeBlock>
      </DocSection>

      <DocSection title="Do / Don't">
        <DoDont
          doItems={[
            'Name regions by product role (queue, workspace, inspector)',
            'Use minmax(0, 1fr) to prevent overflow in dense panes',
            'Prove collapse with a viewport switcher in docs',
          ]}
          dontItems={[
            'Ship A/B/C specimen boxes as the only Grid docs',
            'Hardcode pixel columns without a content-led alternative',
            'Hide inspector content without a mobile pattern',
          ]}
        />
      </DocSection>
    </DocPage>
  );
}

export function SurfacePrimitivePage() {
  return (
    <DocPage
      eyebrow="Primitives"
      title="Surface"
      description="Maps to semantic surface roles. See Foundations → Surfaces for elevation and radii."
    >
      <Specimen>
        <Surface variant="review" padding="panel">
          <Heading level={3}>Review surface</Heading>
          <Text variant="body" tone="muted" style={{ marginTop: 'var(--space-2)' }}>
            Used by ActionReview in Relay.
          </Text>
        </Surface>
      </Specimen>
    </DocPage>
  );
}
