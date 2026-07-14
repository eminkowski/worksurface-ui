import { Link } from 'react-router-dom';
import { useState } from 'react';
import { ActionReview } from '../../patterns/ActionReview';
import { addInternalCommentAction } from '../../patterns/ProposedAction';
import { Button } from '../../components/Button';
import { Inline, Stack } from '../../primitives/Stack';
import { Text } from '../../primitives/Text';
import { SAMPLE_DRAFTS } from '../domain';
import { DocSection } from '../components/DocChrome';

export function IntroductionPage() {
  const [status, setStatus] = useState<'awaiting-review' | 'executing' | 'completed'>(
    'awaiting-review',
  );

  return (
    <article className="ws-doc-page ws-intro">
      <header className="ws-intro-simple">
        <Text variant="meta" tone="muted">
          Worksurface UI · v0.1
        </Text>
        <h1 className="ws-intro-hero__title">
          A React system for dense operational interfaces
        </h1>
        <Text variant="body" tone="muted" className="ws-intro-hero__lede">
          Semantic tokens, layout primitives, and accessible overlays for products where operators
          work in dense queues for hours. Relay Operations is the fictional reference product used
          in examples. ActionReview covers the case where an agent proposes a write and a human must
          confirm it before data changes.
        </Text>
        <Inline gap="2" wrap style={{ marginTop: 'var(--space-panel)' }}>
          <Link className="ws-docs-cta ws-docs-cta--primary" to="/patterns/action-review">
            Action review
          </Link>
          <Link className="ws-docs-cta" to="/foundations/decisions">
            Design decisions
          </Link>
          <Link className="ws-docs-cta" to="/compositions/operations-workspace">
            Relay workspace
          </Link>
        </Inline>
      </header>

      <DocSection
        title="Relay example"
        description="Billing hold REL-8841. Step through review, executing, and completed - the same contract used in the full workspace composition."
      >
        <Inline gap="2" wrap style={{ marginBottom: 'var(--space-3)' }}>
          <Button
            size="sm"
            variant={status === 'awaiting-review' ? 'primary' : 'secondary'}
            tone={status === 'awaiting-review' ? 'review' : 'default'}
            onPress={() => setStatus('awaiting-review')}
          >
            Review
          </Button>
          <Button
            size="sm"
            variant={status === 'executing' ? 'primary' : 'secondary'}
            onPress={() => setStatus('executing')}
          >
            Executing
          </Button>
          <Button
            size="sm"
            variant={status === 'completed' ? 'primary' : 'secondary'}
            onPress={() => setStatus('completed')}
          >
            Completed
          </Button>
        </Inline>
        <div className="ws-intro-hero__card">
          <ActionReview
            action={addInternalCommentAction}
            scope="REL-8841 · Northwind Analytics"
            draft={SAMPLE_DRAFTS.billingNote}
            status={status}
            onConfirm={async () => {
              setStatus('executing');
              await wait(700);
              setStatus('completed');
            }}
            onDismiss={() => setStatus('awaiting-review')}
            onRegenerate={() => setStatus('awaiting-review')}
          />
        </div>
      </DocSection>

      <DocSection title="Where depth lives">
        <Stack gap="2">
          <Text variant="body" tone="muted">
            Flagship pages carry the system story: Color, Surfaces, Button, Dialog, Action review,
            Design decisions, Quality & scope, and Relay workspace. Supporting entries are denser
            reference collections rather than thin standalone showcases.
          </Text>
          <Inline gap="2" wrap>
            <Link className="ws-docs-cta" to="/foundations/color">
              Color
            </Link>
            <Link className="ws-docs-cta" to="/foundations/quality">
              Quality & scope
            </Link>
          </Inline>
        </Stack>
      </DocSection>
    </article>
  );
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
