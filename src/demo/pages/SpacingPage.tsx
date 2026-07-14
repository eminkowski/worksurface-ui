import { DocPage, DocSection, Specimen, TokenList } from '../components/DocChrome';
import { Text } from '../../primitives/Text';
import { Stack } from '../../primitives/Stack';

const STEPS = [
  ['1', 'var(--space-1)'],
  ['2', 'var(--space-2)'],
  ['3', 'var(--space-3)'],
  ['4', 'var(--space-4)'],
  ['5', 'var(--space-5)'],
  ['6', 'var(--space-6)'],
  ['8', 'var(--space-8)'],
] as const;

const ROLES = [
  ['control-x', 'var(--space-control-x)', 'Control horizontal inset'],
  ['control-y', 'var(--space-control-y)', 'Control vertical inset'],
  ['row', 'var(--space-row)', 'Dense list rows'],
  ['stack', 'var(--space-stack)', 'Default Stack gap'],
  ['panel', 'var(--space-panel)', 'Panel padding'],
  ['section', 'var(--space-section)', 'Section separation'],
] as const;

export function SpacingPage() {
  return (
    <DocPage
      eyebrow="Foundations"
      title="Spacing"
      description="Numeric scale for math; semantic roles for product layout. Prefer roles in components."
    >
      <DocSection title="Scale">
        <Specimen>
          <Stack gap="3">
            {STEPS.map(([name, value]) => (
              <div key={name} className="ws-space-row">
                <Text variant="mono" as="span">
                  --space-{name}
                </Text>
                <div className="ws-space-bar" style={{ width: value }} />
              </div>
            ))}
          </Stack>
        </Specimen>
      </DocSection>

      <DocSection title="Semantic roles">
        <Specimen>
          <Stack gap="3">
            {ROLES.map(([name, value, usage]) => (
              <div key={name} className="ws-space-row">
                <div style={{ width: '11rem' }}>
                  <Text variant="mono" as="span">
                    --space-{name}
                  </Text>
                  <Text variant="body" tone="muted">
                    {usage}
                  </Text>
                </div>
                <div className="ws-space-bar ws-space-bar--role" style={{ width: value }} />
              </div>
            ))}
          </Stack>
        </Specimen>
      </DocSection>

      <DocSection title="Tokens">
        <TokenList
          tokens={[
            '--space-control-x',
            '--space-control-y',
            '--space-row',
            '--space-stack',
            '--space-panel',
            '--space-section',
          ]}
        />
      </DocSection>
    </DocPage>
  );
}
