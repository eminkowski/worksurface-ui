import {
  DocPage,
  DocSection,
  DoDont,
  Implementation,
  Specimen,
  SpecimenGrid,
  CodeBlock,
} from '../components/DocChrome';
import { Surface } from '../../primitives/Surface';
import { Text } from '../../primitives/Text';
import { Stack } from '../../primitives/Stack';

export function SurfacesPage() {
  return (
    <DocPage
      eyebrow="Foundations"
      title="Surfaces"
      description="Stacking, elevation, and radii belong to the same decision: which plane is the operator working on? The Surface primitive maps directly to these roles - there is no separate Card component."
    >
      <DocSection title="Roles">
        <div className="ws-surface-compare">
          {(
            [
              ['canvas', 'Page backdrop'],
              ['panel', 'Queue / inspector columns'],
              ['workspace', 'Primary Relay work region'],
              ['elevated', 'Temporary cards and popovers'],
              ['review', 'Pending agent writes only'],
              ['sidebar', 'Product chrome'],
            ] as const
          ).map(([variant, usage]) => (
            <Surface key={variant} variant={variant} padding="panel">
              <Text variant="heading" tone={variant === 'sidebar' ? 'on-sidebar' : 'default'}>
                {variant}
              </Text>
              <Text
                variant="body"
                tone={variant === 'sidebar' ? 'on-sidebar' : 'muted'}
                style={{ marginTop: 'var(--space-2)', opacity: variant === 'sidebar' ? 0.8 : 1 }}
              >
                {usage}
              </Text>
            </Surface>
          ))}
        </div>
      </DocSection>

      <DocSection title="Nested composition">
        <Specimen label="Canvas → panel → workspace → elevated / review">
          <Surface variant="canvas" padding="panel">
            <Surface variant="panel" padding="panel">
              <Surface variant="workspace" padding="panel">
                <Stack gap="panel">
                  <Text variant="heading">REL-8841 workspace</Text>
                  <Surface variant="elevated" padding="panel">
                    <Text variant="body" tone="muted">
                      Elevated content sits above the workspace without inventing a Card API.
                    </Text>
                  </Surface>
                  <Surface variant="review" padding="panel">
                    <Text variant="meta" tone="review">
                      Review proposed action
                    </Text>
                    <Text variant="heading" style={{ marginTop: 'var(--space-1)' }}>
                      Add internal note
                    </Text>
                  </Surface>
                </Stack>
              </Surface>
            </Surface>
          </Surface>
        </Specimen>
      </DocSection>

      <DocSection title="Elevation & radius">
        <SpecimenGrid>
          <Specimen label="Shadows">
            <Stack gap="3">
              <div className="ws-elevation-card" style={{ boxShadow: 'var(--shadow-workspace)' }}>
                workspace
              </div>
              <div className="ws-elevation-card" style={{ boxShadow: 'var(--shadow-elevated)' }}>
                elevated
              </div>
              <div className="ws-elevation-card" style={{ boxShadow: 'var(--shadow-overlay)' }}>
                overlay
              </div>
            </Stack>
          </Specimen>
          <Specimen label="Radii by role">
            <Stack gap="3">
              <div
                className="ws-radius-card"
                style={{
                  borderRadius: 'var(--radius-control)',
                  border: '1px solid var(--color-border)',
                }}
              >
                control · buttons / fields
              </div>
              <div
                className="ws-radius-card"
                style={{
                  borderRadius: 'var(--radius-surface)',
                  border: '1px solid var(--color-border)',
                }}
              >
                surface · popovers
              </div>
              <div
                className="ws-radius-card"
                style={{
                  borderRadius: 'var(--radius-panel)',
                  border: '1px solid var(--color-border)',
                }}
              >
                panel · dialogs / review
              </div>
            </Stack>
          </Specimen>
        </SpecimenGrid>
      </DocSection>

      <DocSection title="Surface API">
        <CodeBlock>{`<Surface variant="workspace" padding="panel">
  <Surface variant="review" padding="panel">
    ...
  </Surface>
</Surface>`}</CodeBlock>
      </DocSection>

      <DoDont
        doItems={[
          'Use Surface variants before inventing a Card',
          'Keep review surfaces for proposals only',
          'Match radius to role (control vs panel)',
        ]}
        dontItems={[
          'Border every block for hierarchy',
          'Use review amber as a general brand panel',
          'One radius for buttons and dialogs',
        ]}
      />

      <Implementation
        tokens={[
          '--color-canvas',
          '--color-workspace',
          '--shadow-elevated',
          '--radius-control',
          '--radius-panel',
        ]}
      />
    </DocPage>
  );
}
