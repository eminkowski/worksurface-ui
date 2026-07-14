import {
  CodeBlock,
  DocPage,
  DocSection,
  GuidanceList,
  Specimen,
  SpecimenGrid,
  TokenList,
} from '../components/DocChrome';
import { Text } from '../../primitives/Text';

const ROLES = [
  { name: 'Canvas', token: '--color-canvas', swatch: 'var(--color-canvas)', usage: 'Page backdrop' },
  { name: 'Paper', token: '--color-paper', swatch: 'var(--color-paper)', usage: 'Docs chrome' },
  { name: 'Surface', token: '--color-surface', swatch: 'var(--color-surface)', usage: 'Quiet fills' },
  {
    name: 'Panel',
    token: '--color-panel',
    swatch: 'var(--color-panel)',
    usage: 'Secondary columns',
  },
  {
    name: 'Workspace',
    token: '--color-workspace',
    swatch: 'var(--color-workspace)',
    usage: 'Primary work area',
  },
  {
    name: 'Elevated',
    token: '--color-surface-elevated',
    swatch: 'var(--color-surface-elevated)',
    usage: 'Cards and overlays',
  },
  { name: 'Text', token: '--color-text', swatch: 'var(--color-text)', usage: 'Body copy' },
  {
    name: 'Muted text',
    token: '--color-text-muted',
    swatch: 'var(--color-text-muted)',
    usage: 'Meta and labels',
  },
  {
    name: 'Action',
    token: '--color-action-primary',
    swatch: 'var(--color-action-primary)',
    usage: 'Primary controls',
  },
  {
    name: 'Review',
    token: '--color-status-review',
    swatch: 'var(--color-status-review)',
    usage: 'Pending human confirm',
  },
  {
    name: 'Success',
    token: '--color-status-success',
    swatch: 'var(--color-status-success)',
    usage: 'Completed states',
  },
  {
    name: 'Danger',
    token: '--color-action-danger',
    swatch: 'var(--color-action-danger)',
    usage: 'Destructive / failed',
  },
] as const;

export function ColorPage() {
  return (
    <DocPage
      eyebrow="Foundations"
      title="Color"
      description="Semantic roles only. Themes may remap primitives; components never bind to --ws-teal-700."
    >
      <DocSection title="Semantic roles">
        <SpecimenGrid>
          {ROLES.map((role) => (
            <Specimen key={role.token} label={role.name} padded={false}>
              <div className="ws-color-card">
                <div className="ws-swatch" style={{ background: role.swatch }} />
                <div className="ws-color-card__meta">
                  <code>{role.token}</code>
                  <Text variant="body" tone="muted">
                    {role.usage}
                  </Text>
                </div>
              </div>
            </Specimen>
          ))}
        </SpecimenGrid>
      </DocSection>

      <DocSection title="Text pairings">
        <Specimen label="Readable combinations">
          <div className="ws-pairings">
            <div style={{ background: 'var(--color-workspace)', color: 'var(--color-text)' }}>
              Workspace / text
            </div>
            <div style={{ background: 'var(--color-panel)', color: 'var(--color-text-muted)' }}>
              Panel / muted
            </div>
            <div
              style={{
                background: 'var(--color-action-primary)',
                color: 'var(--color-text-on-action)',
              }}
            >
              Action / on-action
            </div>
            <div
              style={{
                background: 'var(--color-status-review-soft)',
                color: 'var(--color-status-review)',
              }}
            >
              Review soft / review
            </div>
            <div style={{ background: 'var(--color-sidebar)', color: 'var(--color-text-on-sidebar)' }}>
              Sidebar / on-sidebar
            </div>
          </div>
        </Specimen>
      </DocSection>

      <DocSection title="Token architecture">
        <CodeBlock>{`primitive   --ws-teal-700
    ↓
semantic    --color-action-primary
    ↓
component   background: var(--color-action-primary)`}</CodeBlock>
        <TokenList
          tokens={[
            '--color-canvas',
            '--color-workspace',
            '--color-action-primary',
            '--color-status-review',
            '--color-focus-ring',
          ]}
        />
      </DocSection>

      <DocSection title="Usage">
        <GuidanceList
          items={[
            {
              title: 'When to use semantic roles',
              body: 'Any product surface - backgrounds, text, borders, status, and actions.',
            },
            {
              title: 'When not to use primitives',
              body: 'Never style a component with --ws-* values. Remap the theme instead.',
            },
          ]}
        />
      </DocSection>
    </DocPage>
  );
}
