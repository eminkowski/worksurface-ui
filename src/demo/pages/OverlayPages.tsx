import {
  CodeBlock,
  DocPage,
  DocSection,
  DoDont,
  GuidanceList,
  Implementation,
  Specimen,
} from '../components/DocChrome';
import { Button } from '../../components/Button';
import { Dialog } from '../../components/Dialog';
import { Text } from '../../primitives/Text';
import { Inline } from '../../primitives/Stack';
import { Link } from 'react-router-dom';

export function DialogPage() {
  return (
    <DocPage
      eyebrow="Components"
      title="Dialog"
      description="Modal decisions for user-initiated confirms. Title is required; focus traps while open and returns to the trigger. Agent-proposed writes belong in ActionReview so the queue and activity stay visible."
    >
      <Specimen>
        <Inline gap="2" wrap>
          <Dialog
            title="Close ticket?"
            description="Closes REL-8841 for Northwind Analytics."
            trigger={<Button variant="secondary">Close ticket</Button>}
            primaryAction={{ label: 'Close ticket', variant: 'primary' }}
          >
            <Text variant="body" tone="muted">
              The customer will see this case as resolved. Nested dialogs are prohibited.
            </Text>
          </Dialog>
          <Dialog
            title="Delete internal note?"
            description="Destructive - wording must be explicit."
            trigger={<Button variant="danger">Delete note</Button>}
            primaryAction={{ label: 'Delete permanently', variant: 'danger' }}
          >
            <Text variant="body" tone="muted">
              Removes the note from REL-8841. Cannot be undone.
            </Text>
          </Dialog>
        </Inline>
      </Specimen>

      <DocSection title="Rejected alternative">
        <Text variant="body" tone="muted">
          We considered routing agent proposals through Dialog. Operators lose the queue, thread, and
          activity while editing a draft. ActionReview stays docked in the workspace instead.
        </Text>
        <p style={{ marginTop: 'var(--space-3)' }}>
          <Link className="ws-docs-cta" to="/components/overlays">
            Menu, popover, tooltip
          </Link>
        </p>
      </DocSection>

      <DoDont
        doItems={['Required title', 'Explicit destructive copy', 'Focus returns to the trigger']}
        dontItems={[
          'Agent proposal editing in a modal',
          'Nested dialogs',
          'Primary action labeled "OK"',
        ]}
      />

      <Implementation>
        <GuidanceList
          items={[
            {
              title: 'Keyboard',
              body: 'Trap while open; Escape closes; focus restores to trigger.',
            },
          ]}
        />
        <CodeBlock>{`<Dialog
  title="Close ticket?"
  trigger={<Button variant="secondary">Close ticket</Button>}
  primaryAction={{ label: "Close ticket", variant: "primary" }}
/>`}</CodeBlock>
      </Implementation>
    </DocPage>
  );
}
