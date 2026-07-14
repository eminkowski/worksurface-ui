import { DocPage, DocSection, DoDont, Implementation, Specimen } from '../components/DocChrome';
import { Button } from '../../components/Button';
import { TextField } from '../../components/TextField';
import { Inline, Stack } from '../../primitives/Stack';
import { Text } from '../../primitives/Text';

export function DensityPage() {
  return (
    <DocPage
      eyebrow="Foundations"
      title="Density"
      description="Relay screens are used for hours. Comfortable is available for demos and distance viewing; compact compresses control height and row gaps while keeping body type readable. Switch Density in the top bar - the specimen below inherits the document mode."
    >
      <Specimen label="Controls inherit data-density">
        <Stack gap="3">
          <Inline gap="2" wrap>
            <Button variant="primary">Confirm and save</Button>
            <Button variant="secondary" size="sm">
              Dismiss
            </Button>
          </Inline>
          <TextField label="Filter cases" placeholder="REL-8841 or customer name" />
          <Text variant="meta" tone="muted">
            Remapped: --size-control, --space-control-*, --space-row, --space-panel
          </Text>
        </Stack>
      </Specimen>

      <DocSection title="What we rejected">
        <Text variant="body" tone="muted">
          Scaling every token proportionally - including type - made copy illegible before density
          felt useful. Typography stays mostly stable; spacing and control height compress.
        </Text>
      </DocSection>

      <DoDont
        doItems={[
          'Default product chrome to compact for long sessions',
          'Keep body text readable when compressing controls',
        ]}
        dontItems={[
          'Scale type and spacing with the same factor',
          'Invent page-local density outside data-density',
        ]}
      />

      <Implementation
        tokens={[
          '--size-control',
          '--space-row',
          '--space-panel',
          'data-density="compact"',
          'data-density="comfortable"',
        ]}
      />
    </DocPage>
  );
}
