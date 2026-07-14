import {
  DocPage,
  DocSection,
  DoDont,
  Implementation,
  Specimen,
} from '../components/DocChrome';
import { Button } from '../../components/Button';
import { TextField } from '../../components/TextField';
import { Inline, Stack } from '../../primitives/Stack';
import { Text } from '../../primitives/Text';

export function FocusFoundationPage() {
  return (
    <DocPage
      eyebrow="Foundations"
      title="Focus"
      description="Keyboard operators move constantly between the Relay queue and workspace. Focus-visible rings mark the active control without relying on mouse hover chrome."
    >
      <Specimen label="Tab through · mouse click should not leave a persistent ring">
        <Stack gap="panel">
          <Inline gap="2" wrap>
            <Button variant="primary">Confirm and save</Button>
            <Button variant="secondary">Dismiss</Button>
            <Button variant="ghost">Saved views</Button>
          </Inline>
          <TextField label="Internal note" placeholder="Add context for REL-8841" />
          <Text variant="body" tone="muted">
            Overlays (menu, popover, dialog) trap focus while open and restore it to the trigger on
            Escape or dismiss.
          </Text>
        </Stack>
      </Specimen>

      <DocSection title="Contract">
        <ul className="ws-dense-list">
          <li>
            <strong>2px ring</strong> using <code>--color-focus-ring</code>, offset so it does not
            collide with selection fills
          </li>
          <li>
            <strong>Keyboard only</strong> for persistent outlines - pointer activation stays quiet
          </li>
          <li>
            <strong>Selected ≠ focused</strong>: queue selection uses the accent rail; focus uses
            the ring
          </li>
        </ul>
      </DocSection>

      <DoDont
        doItems={[
          'Restore focus after overlays close',
          'Keep focus rings high-contrast on workspace and panel',
        ]}
        dontItems={[
          'Remove :focus-visible globally',
          'Use the same treatment for selected rows and focused rows',
        ]}
      />

      <Implementation tokens={['--color-focus-ring', '--color-selection']} />
    </DocPage>
  );
}
