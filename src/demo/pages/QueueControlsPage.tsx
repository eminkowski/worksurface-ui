import {
  DocPage,
  DocSection,
  DoDont,
  GuidanceList,
  Specimen,
  ViewportFrame,
} from '../components/DocChrome';
import { CompactQueue } from '../../patterns/CompactQueue';
import {
  FilterChip,
  FilterField,
  FilterToolbar,
} from '../../patterns/FilterToolbar';
import { Button } from '../../components/Button';
import { Menu, MenuOption } from '../../components/Menu';
import { Surface } from '../../primitives/Surface';
import { Inline } from '../../primitives/Stack';
import { Text } from '../../primitives/Text';
import { QUEUE_ITEMS } from '../domain';

const QUEUE = QUEUE_ITEMS.map(({ id, title, meta, status }) => ({
  id,
  title,
  meta,
  status,
}));

export function QueueControlsPage() {
  return (
    <DocPage
      eyebrow="Patterns"
      title="Queue controls"
      description="Filter toolbar, chips, saved views, and the compact case list used in Relay. These pieces are documented together because operators use them as one control surface."
      wide
    >
      <DocSection title="Toolbar + chips">
        <Specimen padded={false} label="Status filter with active chip and saved views">
          <Surface variant="panel">
            <FilterToolbar
              trailing={
                <Inline gap="2">
                  <Menu label="Saved views">
                    <MenuOption>Renewal holds · 7 days</MenuOption>
                    <MenuOption>Assigned to me</MenuOption>
                    <MenuOption>Waiting on customer</MenuOption>
                  </Menu>
                  <Button variant="secondary" size="sm">
                    Clear
                  </Button>
                </Inline>
              }
            >
              <FilterField label="Status">
                <select defaultValue="open" aria-label="Status">
                  <option value="all">All</option>
                  <option value="open">Open</option>
                  <option value="pending">Pending</option>
                  <option value="waiting">Waiting</option>
                </select>
              </FilterField>
              <FilterField label="Priority">
                <select defaultValue="high" aria-label="Priority">
                  <option value="any">Any</option>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                </select>
              </FilterField>
              <FilterChip>Status: open</FilterChip>
              <FilterChip>Priority: high</FilterChip>
            </FilterToolbar>
          </Surface>
        </Specimen>
      </DocSection>

      <DocSection title="Compact queue in a split layout">
        <Specimen padded={false} label="Queue owns a fixed column · workspace is the selection target">
          <div className="ws-queue-split">
            <Surface variant="panel" className="ws-queue-split__queue">
              <CompactQueue selectedId={QUEUE[0]!.id} items={QUEUE} />
            </Surface>
            <div className="ws-queue-split__target" aria-hidden="true">
              <Text variant="meta" tone="muted">
                Selection target
              </Text>
              <Text variant="heading" style={{ marginTop: 'var(--space-2)' }}>
                Workspace / detail
              </Text>
              <Text variant="body" tone="muted" style={{ marginTop: 'var(--space-2)' }}>
                The empty region is intentional: CompactQueue is a list region inside a larger
                split, not a full-width page component.
              </Text>
            </div>
          </div>
        </Specimen>
        <Text variant="body" tone="muted" style={{ marginTop: 'var(--space-3)' }}>
          Selected rows use a left accent rail plus a soft fill so selection stays visible when the
          row background is already tinted by hover.
        </Text>
      </DocSection>

      <DocSection title="Narrow layout">
        <ViewportFrame defaultSize="panel" label="Queue controls at panel width">
          <Surface variant="panel">
            <FilterToolbar>
              <FilterField label="Status">
                <select defaultValue="open" aria-label="Status narrow">
                  <option value="open">Open</option>
                  <option value="pending">Pending</option>
                </select>
              </FilterField>
              <FilterChip>open</FilterChip>
              <FilterChip>high</FilterChip>
            </FilterToolbar>
            <CompactQueue selectedId={QUEUE[1]!.id} items={QUEUE.slice(0, 3)} />
          </Surface>
        </ViewportFrame>
      </DocSection>

      <DocSection title="Contract">
        <GuidanceList
          items={[
            {
              title: 'Chips represent applied filters',
              body: 'Removing a chip should clear that constraint. Do not use chips as decorative tags.',
            },
            {
              title: 'Toolbar wraps before it scrolls',
              body: 'At panel widths, filters and chips stack via Inline wrap rather than horizontal overflow.',
            },
            {
              title: 'Queue is a listbox',
              body: 'Items expose option semantics and aria-selected for the active case.',
            },
          ]}
        />
      </DocSection>

      <DoDont
        doItems={[
          'Keep filters, chips, and the list visually one unit',
          'Show selection with a rail, not color alone',
        ]}
        dontItems={[
          'Ship a toolbar page with a single lonely select',
          'Truncate case titles without a title attribute or detail pane',
        ]}
      />
    </DocPage>
  );
}
