import { useState } from 'react';
import {
  CodeBlock,
  DocPage,
  DocSection,
  DoDont,
  GuidanceList,
  Specimen,
  SpecimenGrid,
  StateMatrix,
  TokenList,
} from '../components/DocChrome';
import { Button, type ButtonSize, type ButtonVariant } from '../../components/Button';
import { Inline, Stack } from '../../primitives/Stack';
import { TextField } from '../../components/TextField';
import { Checkbox } from '../../components/Checkbox';

export function ButtonPage() {
  const [variant, setVariant] = useState<ButtonVariant>('primary');
  const [size, setSize] = useState<ButtonSize>('md');
  const [pending, setPending] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [toneReview, setToneReview] = useState(false);

  return (
    <DocPage
      eyebrow="Components"
      title="Button"
      description="Primary actions use verb-led product copy (confirm, dismiss, regenerate). Variants encode role - primary, secondary, ghost, danger - not raw color props."
      wide
    >
      <DocSection title="Preview">
        <Specimen
          label="Playground"
          tokens={[
            {
              group: 'Semantic',
              items: [
                '--color-action-primary',
                '--color-text-on-action',
                '--color-focus-ring',
                '--color-status-review',
              ],
            },
            {
              group: 'Layout',
              items: ['--size-control', '--space-control-x', '--radius-control'],
            },
          ]}
        >
          <Stack gap="panel">
            <Inline gap="2" wrap>
              <Button
                variant={variant}
                size={size}
                pending={pending}
                isDisabled={disabled}
                tone={toneReview ? 'review' : 'default'}
              >
                Confirm and save
              </Button>
            </Inline>
            <Inline gap="3" wrap className="ws-playground-controls">
              <label>
                Variant
                <select
                  value={variant}
                  onChange={(e) => setVariant(e.target.value as ButtonVariant)}
                >
                  <option value="primary">primary</option>
                  <option value="secondary">secondary</option>
                  <option value="ghost">ghost</option>
                  <option value="danger">danger</option>
                </select>
              </label>
              <label>
                Size
                <select value={size} onChange={(e) => setSize(e.target.value as ButtonSize)}>
                  <option value="sm">sm</option>
                  <option value="md">md</option>
                </select>
              </label>
              <Checkbox isSelected={pending} onChange={setPending}>
                Pending
              </Checkbox>
              <Checkbox isSelected={disabled} onChange={setDisabled}>
                Disabled
              </Checkbox>
              <Checkbox isSelected={toneReview} onChange={setToneReview}>
                Review tone
              </Checkbox>
            </Inline>
          </Stack>
        </Specimen>
      </DocSection>

      <DocSection
        title="State matrix"
        description="Interact for hover and focus-visible. Disabled and pending are shown explicitly."
      >
        <Specimen padded={false}>
          <StateMatrix
            columns={['Default', 'Disabled', 'Pending']}
            rows={[
              {
                label: 'Primary',
                cells: [
                  <Button key="p1" variant="primary">
                    Save
                  </Button>,
                  <Button key="p2" variant="primary" isDisabled>
                    Save
                  </Button>,
                  <Button key="p3" variant="primary" pending>
                    Saving
                  </Button>,
                ],
              },
              {
                label: 'Secondary',
                cells: [
                  <Button key="s1" variant="secondary">
                    Dismiss
                  </Button>,
                  <Button key="s2" variant="secondary" isDisabled>
                    Dismiss
                  </Button>,
                  <Button key="s3" variant="secondary" pending>
                    Working
                  </Button>,
                ],
              },
              {
                label: 'Ghost',
                cells: [
                  <Button key="g1" variant="ghost">
                    Edit
                  </Button>,
                  <Button key="g2" variant="ghost" isDisabled>
                    Edit
                  </Button>,
                  <Button key="g3" variant="ghost" pending>
                    Editing
                  </Button>,
                ],
              },
              {
                label: 'Danger',
                cells: [
                  <Button key="d1" variant="danger">
                    Delete
                  </Button>,
                  <Button key="d2" variant="danger" isDisabled>
                    Delete
                  </Button>,
                  <Button key="d3" variant="danger" pending>
                    Deleting
                  </Button>,
                ],
              },
              {
                label: 'Review',
                cells: [
                  <Button key="r1" variant="primary" tone="review">
                    Confirm
                  </Button>,
                  <Button key="r2" variant="primary" tone="review" isDisabled>
                    Confirm
                  </Button>,
                  <Button key="r3" variant="primary" tone="review" pending>
                    Confirming
                  </Button>,
                ],
              },
            ]}
          />
        </Specimen>
      </DocSection>

      <DocSection title="Anatomy">
        <Specimen>
          <ol className="ws-anatomy">
            <li>
              <strong>Container</strong>: min-height from <code>--size-control</code>
            </li>
            <li>
              <strong>Label</strong>: verb-first product copy
            </li>
            <li>
              <strong>Pending marker</strong>: ellipsis + <code>aria-busy</code>
            </li>
            <li>
              <strong>Focus ring</strong>: <code>--color-focus-ring</code> on focus-visible
            </li>
          </ol>
        </Specimen>
      </DocSection>

      <DocSection title="Behavior">
        <GuidanceList
          items={[
            {
              title: 'Keyboard',
              body: 'Enter / Space activates. Focus-visible ring only for keyboard.',
            },
            {
              title: 'Pending',
              body: 'Disables further activation and exposes aria-busy. Label remains visible.',
            },
            {
              title: 'Disabled',
              body: 'Not focusable via pointer activation; stays in tab order only if required by the host form pattern.',
            },
          ]}
        />
      </DocSection>

      <DocSection title="Do / Don't">
        <DoDont
          doItems={[
            '"Confirm and save" - verb-first, specific',
            'One primary action per region',
            'Use tone="review" for agent-confirm CTAs',
          ]}
          dontItems={[
            '"OK" / "Submit" without context',
            'Five primary buttons in one toolbar',
            'Props like color="blue" or rounded',
          ]}
        />
      </DocSection>

      <DocSection title="API">
        <CodeBlock>{`<Button
  variant="primary"
  size="md"
  tone="review"
  pending={isSaving}
>
  Confirm and save
</Button>`}</CodeBlock>
      </DocSection>

      <DocSection title="Tokens">
        <TokenList
          tokens={[
            '--color-action-primary',
            '--color-text-on-action',
            '--color-focus-ring',
            '--size-control',
            '--radius-control',
            '--space-control-x',
          ]}
        />
      </DocSection>
    </DocPage>
  );
}

export function TextFieldPage() {
  return (
    <DocPage
      eyebrow="Components"
      title="Text field"
      description="Labeled fields with description and error slots. Prefer hideLabel only when a nearby visible label exists."
      wide
    >
      <DocSection title="State matrix">
        <SpecimenGrid>
          <Specimen label="Default">
            <TextField label="Internal note" placeholder="Add context for REL-8841" />
          </Specimen>
          <Specimen label="Description">
            <TextField
              label="Assignee"
              description="Visible to operators only."
              placeholder="Search operators"
            />
          </Specimen>
          <Specimen label="Invalid">
            <TextField
              label="Operator email"
              isInvalid
              errorMessage="Enter a valid address"
              defaultValue="ops@"
            />
          </Specimen>
          <Specimen label="Disabled">
            <TextField label="Case ID" isDisabled defaultValue="REL-8841" />
          </Specimen>
          <Specimen label="Read-only">
            <TextField label="Scope" isReadOnly defaultValue="REL-8841 · Northwind Analytics" />
          </Specimen>
        </SpecimenGrid>
      </DocSection>

      <DocSection title="Do / Don't">
        <DoDont
          doItems={[
            'Always provide a visible or visually-hidden label',
            'Put validation in FieldError, not placeholder text',
            'Keep helper description calm; errors use danger tone',
          ]}
          dontItems={[
            'Placeholder-only fields',
            'Using TextField as a faux select without a menu',
            'Stripping labels inside dense toolbars without accessible names',
          ]}
        />
      </DocSection>

      <DocSection title="API">
        <CodeBlock>{`<TextField
  label="Comment"
  description="Internal only"
  errorMessage={error}
  isInvalid={Boolean(error)}
/>`}</CodeBlock>
      </DocSection>
    </DocPage>
  );
}
