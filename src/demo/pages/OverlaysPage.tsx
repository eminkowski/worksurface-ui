import { Link } from 'react-router-dom';
import {
  DocPage,
  DocSection,
  GuidanceList,
  Specimen,
} from '../components/DocChrome';
import { Button } from '../../components/Button';
import { Dialog } from '../../components/Dialog';
import { Inline, Stack } from '../../primitives/Stack';
import { Text } from '../../primitives/Text';

/**
 * In-flow "open" panels so screenshots and the live page show all three patterns at once.
 * Floating defaultOpen overlays fight focus management and often collapse to a single tip.
 */
export function OverlaysPage() {
  return (
    <DocPage
      eyebrow="Components"
      title="Overlays & disclosure"
      description="Menu, popover, and tooltip for Relay chrome that should not block the queue. Dialog stays a separate page because blocking confirms have a stricter contract."
    >
      <DocSection
        title="Compare disclosure patterns"
        description="Menu chooses an action, Popover presents secondary content, and Tooltip explains a terse control."
      >
        <Specimen padded={false} label="Open states shown in-flow for comparison">
          <div className="ws-overlay-compare">
            <div className="ws-overlay-compare__col">
              <Text variant="meta" tone="muted">
                Menu · action choice
              </Text>
              <Button variant="secondary">Assign ▾</Button>
              <div className="ws-popover ws-overlay-freeze" role="presentation">
                <ul className="ws-menu" aria-hidden="true">
                  <li className="ws-menu__item" data-focused>
                    Assign to me
                  </li>
                  <li className="ws-menu__item">Escalate to billing</li>
                  <li className="ws-menu__item">Mark waiting on customer</li>
                </ul>
              </div>
            </div>

            <div className="ws-overlay-compare__col">
              <Text variant="meta" tone="muted">
                Popover · secondary content
              </Text>
              <Button variant="secondary">Saved views</Button>
              <div className="ws-popover ws-overlay-freeze" role="presentation">
                <p className="ws-popover__title">Saved view</p>
                <div className="ws-popover__body">
                  <Stack gap="2">
                    <Text variant="body">High priority renewal holds · last 7 days</Text>
                    <Text variant="body" tone="muted">
                      Includes REL-8841 and REL-8852.
                    </Text>
                  </Stack>
                </div>
              </div>
            </div>

            <div className="ws-overlay-compare__col">
              <Text variant="meta" tone="muted">
                Tooltip · supplementary only
              </Text>
              <Button variant="ghost" size="sm">
                Why is confirm blocked?
              </Button>
              <div className="ws-tooltip ws-overlay-freeze ws-overlay-freeze--tooltip" role="presentation">
                Confirm is blocked because REL-8841 changed after the draft was proposed.
              </div>
            </div>
          </div>
        </Specimen>
        <Text variant="body" tone="muted" style={{ marginTop: 'var(--space-3)' }}>
          Panels above are static for documentation. Interactive Menu, Popover, and Tooltip behave the
          same way in Relay chrome (focus moves in, Escape restores to the trigger).
        </Text>
      </DocSection>

      <DocSection title="Which overlay">
        <GuidanceList
          items={[
            {
              title: 'Menu',
              body: 'Choose among related actions (assign, escalate). Arrow keys and typeahead come from React Aria.',
            },
            {
              title: 'Popover',
              body: 'Short secondary content that can stay non-modal - saved views, metadata summaries.',
            },
            {
              title: 'Tooltip',
              body: 'Supplementary explanation only. Never the only place required instructions live.',
            },
            {
              title: 'Dialog',
              body: 'User-initiated decisions that should block the page. Not for agent proposal editing - see Action review.',
            },
          ]}
        />
      </DocSection>

      <DocSection title="Focus behavior">
        <GuidanceList
          items={[
            {
              title: 'Open',
              body: 'Focus moves into the overlay. Escape closes it.',
            },
            {
              title: 'Close',
              body: 'Focus restores to the trigger so keyboard operators stay oriented between queue and workspace.',
            },
            {
              title: 'Outside click',
              body: 'Popover and menu dismiss on outside interaction; Dialog requires an explicit action or Escape.',
            },
          ]}
        />
      </DocSection>

      <DocSection title="Compared with Dialog">
        <Specimen>
          <Inline gap="2" wrap>
            <Dialog
              title="Close ticket?"
              description="Blocks the page. User-initiated."
              trigger={<Button variant="secondary">Open Dialog example</Button>}
              primaryAction={{ label: 'Close ticket', variant: 'primary' }}
            >
              <Text variant="body" tone="muted">
                Closes REL-8841. Agent drafts belong in ActionReview, not here.
              </Text>
            </Dialog>
            <Link className="ws-docs-cta" to="/components/dialog">
              Dialog documentation
            </Link>
          </Inline>
        </Specimen>
      </DocSection>

      <DocSection title="Constraints">
        <ul className="ws-dense-list">
          <li>Restore focus to the trigger after close</li>
          <li>Keep tooltips supplementary</li>
          <li>Do not edit agent proposals inside a modal</li>
          <li>Do not nest dialogs</li>
        </ul>
      </DocSection>
    </DocPage>
  );
}
