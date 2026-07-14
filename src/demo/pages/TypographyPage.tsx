import { DocPage, DocSection, DoDont, Implementation, Specimen, SpecimenGrid } from '../components/DocChrome';
import { Heading, Text } from '../../primitives/Text';
import { Stack } from '../../primitives/Stack';
import { QUEUE_ITEMS } from '../domain';

export function TypographyPage() {
  const ticket = QUEUE_ITEMS[0];

  return (
    <DocPage
      eyebrow="Foundations"
      title="Typography"
      description="DM Sans for interface copy. IBM Plex Mono only for machine-facing metadata - IDs, times, tool names. The page itself is part of the specimen."
      layout="flush"
    >
      <DocSection title="In Relay content">
        <SpecimenGrid>
          <Specimen label="Ticket header">
            <Stack gap="2">
              <Text variant="meta" tone="muted">
                {ticket.meta} · {ticket.status} · {ticket.priority}
              </Text>
              <Heading level={2}>{ticket.title}</Heading>
              <Text variant="body" tone="muted">
                {ticket.customer} · Updated 18m ago
              </Text>
            </Stack>
          </Specimen>
          <Specimen label="Activity + tabular">
            <Stack gap="2">
              <Text variant="body">Assist proposed an internal note</Text>
              <Text variant="meta" tone="muted">
                Agent · just now
              </Text>
              <Text variant="mono" style={{ fontVariantNumeric: 'tabular-nums' }}>
                1,024 events · 08:41:03
              </Text>
            </Stack>
          </Specimen>
        </SpecimenGrid>
      </DocSection>

      <DocSection title="Do / Don't">
        <DoDont
          doItems={[
            'Meta (mono uppercase) for IDs and timestamps',
            'Tabular numerals in queues and audits',
            'Keep body size stable when switching density',
          ]}
          dontItems={[
            'Mono section headings',
            'Danger tone for ordinary helper text',
            'One-off font sizes outside Text variants',
          ]}
        />
      </DocSection>

      <Implementation
        tokens={['--font-sans', '--font-mono', '--text-sm', '--text-meta', '--tracking-meta']}
      />
    </DocPage>
  );
}
