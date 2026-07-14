import { Link } from 'react-router-dom';
import { DocPage, DocSection, GuidanceList } from '../components/DocChrome';
import { Text } from '../../primitives/Text';
import { Inline } from '../../primitives/Stack';

export function QualityPage() {
  return (
    <DocPage
      eyebrow="Foundations"
      title="Quality & scope"
      description="What v0.1 actually verifies, and what it deliberately leaves out."
      layout="flush"
    >
      <DocSection title="Automated">
        <GuidanceList
          items={[
            {
              title: 'Action contract validation',
              body: 'defineAction returns a stable name, risk, confirmation policy, and schema attachment.',
            },
            {
              title: 'Stale confirmation blocked',
              body: 'ActionReview disables Confirm while status is stale and still allows dismiss.',
            },
            {
              title: 'Edited proposal confirmation',
              body: 'Confirm sends the edited draft body, not only the originally proposed text.',
            },
          ]}
        />
        <Text variant="body" tone="muted" style={{ marginTop: 'var(--space-3)' }}>
          Currently covered by 5 automated tests (3 ActionReview / defineAction cases + 2 docs-nav
          route checks).
        </Text>
      </DocSection>

      <DocSection title="Inherited and manually exercised">
        <GuidanceList
          items={[
            {
              title: 'Keyboard overlay behavior',
              body: 'Menu, Popover, Tooltip, and Dialog inherit trap, Escape, restore-focus, and arrow keys from React Aria. Exercised in the docs site, not asserted in Vitest yet.',
            },
            {
              title: 'Reduced-motion override',
              body: 'data-motion="reduced" and prefers-reduced-motion set duration tokens to 0. Verified manually on the Motion page.',
            },
          ]}
        />
      </DocSection>

      <DocSection title="Build gate">
        <GuidanceList
          items={[
            {
              title: 'npm run check',
              body: 'Typecheck, automated tests, and a production Vite build.',
            },
            {
              title: 'Not yet',
              body: 'No axe CI gate, Playwright journeys, or visual snapshot matrix. Those are next, not claimed.',
            },
          ]}
        />
      </DocSection>

      <DocSection title="v0.1 includes">
        <ul className="ws-scope-list">
          <li>Semantic color / spacing / surface tokens with compact + comfortable density</li>
          <li>Layout primitives: Stack, Inline, Grid, Surface</li>
          <li>Core controls and overlays via React Aria</li>
          <li>ActionReview + defineAction for reviewable writes</li>
          <li>One Relay Operations composition</li>
        </ul>
      </DocSection>

      <DocSection title="Explicitly not included yet">
        <ul className="ws-scope-list ws-scope-list--muted">
          <li>Dark theme</li>
          <li>Data table / virtualization</li>
          <li>Form validation framework</li>
          <li>Localization helpers</li>
          <li>Drag and drop</li>
          <li>Published npm package + Changesets</li>
        </ul>
      </DocSection>

      <DocSection title="Package boundary">
        <Text variant="body" tone="muted">
          Worksurface owns presentation contracts. Routing, fetching, and domain schemas stay in
          the product. If a prop only makes sense inside one app, it does not belong here.
        </Text>
        <Inline gap="2" wrap style={{ marginTop: 'var(--space-panel)' }}>
          <Link className="ws-docs-cta" to="/foundations/adoption">
            Adoption
          </Link>
          <Link className="ws-docs-cta" to="/foundations/decisions">
            Design decisions
          </Link>
        </Inline>
      </DocSection>
    </DocPage>
  );
}
