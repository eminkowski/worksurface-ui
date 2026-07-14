import { DocPage, DocSection, DoDont, GuidanceList, Specimen } from '../components/DocChrome';
import { Checkbox } from '../../components/Checkbox';
import { Button } from '../../components/Button';
import { Inline, Stack } from '../../primitives/Stack';
import { Text } from '../../primitives/Text';
import { Surface } from '../../primitives/Surface';

export function SelectionControlsPage() {
  return (
    <DocPage
      eyebrow="Components"
      title="Selection controls"
      description="Checkbox states for Relay filters and bulk selection. The contract is small, but incomplete docs still look unfinished - so this page stays dense."
    >
      <DocSection title="States">
        <Specimen label="Default · selected · disabled · locked">
          <Stack gap="3">
            <Checkbox>Include closed cases</Checkbox>
            <Checkbox isSelected>Assigned to me</Checkbox>
            <Checkbox isDisabled>Disabled filter (view-only)</Checkbox>
            <Checkbox isSelected isDisabled>
              Locked preference
            </Checkbox>
          </Stack>
        </Specimen>
      </DocSection>

      <DocSection title="Bulk selection">
        <Specimen padded={false} label="Parent indeterminate when children are mixed">
          <Surface variant="panel" className="ws-bulk-select">
            <div className="ws-bulk-select__header">
              <Inline justify="space-between" wrap gap="3">
                <Checkbox isIndeterminate>3 of 8 selected</Checkbox>
                <Button variant="primary" size="sm">
                  Escalate selected
                </Button>
              </Inline>
            </div>
            <ul className="ws-bulk-select__list">
              <li>
                <Checkbox isSelected>REL-8841 · Billing hold</Checkbox>
              </li>
              <li>
                <Checkbox isSelected>REL-8852 · Audit export stuck</Checkbox>
              </li>
              <li>
                <Checkbox isSelected>REL-8847 · Seat provision failed</Checkbox>
              </li>
              <li>
                <Checkbox>REL-8859 · Health score dropped</Checkbox>
              </li>
              <li>
                <Text variant="body" tone="muted">
                  + 4 more cases not shown
                </Text>
              </li>
            </ul>
          </Surface>
        </Specimen>
      </DocSection>

      <DocSection title="Behavior">
        <GuidanceList
          items={[
            {
              title: 'Indeterminate',
              body: 'Use when a parent represents mixed child selection. Activating it should resolve to checked or unchecked deliberately - do not leave it stuck.',
            },
            {
              title: 'Disabled',
              body: 'Means the operator cannot change the value. Prefer disabling over hiding when the reason matters for orientation.',
            },
            {
              title: 'Accessible name',
              body: 'The visible label is the name. Do not ship icon-only checkboxes.',
            },
          ]}
        />
      </DocSection>

      <DoDont
        doItems={[
          'Pair checkboxes with short product labels',
          'Use indeterminate for mixed bulk selection',
        ]}
        dontItems={[
          'Use a checkbox as a fake radio when only one option is valid',
          'Remove the label and rely on adjacent text',
        ]}
      />
    </DocPage>
  );
}
