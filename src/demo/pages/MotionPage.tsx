import { useEffect, useState } from 'react';
import { DocPage, DocSection, DoDont, GuidanceList, Specimen, TokenList } from '../components/DocChrome';
import { Button } from '../../components/Button';
import { Inline, Stack } from '../../primitives/Stack';
import { Surface } from '../../primitives/Surface';
import { Text } from '../../primitives/Text';
import { cn } from '../../lib/cn';

export function MotionPage() {
  const [phase, setPhase] = useState<'idle' | 'enter' | 'confirm' | 'stale'>('idle');
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    const sequence: Array<'idle' | 'enter' | 'confirm' | 'stale'> = [
      'enter',
      'confirm',
      'idle',
      'stale',
      'idle',
    ];
    let i = 0;
    const id = window.setInterval(() => {
      setPhase(sequence[i % sequence.length]!);
      i += 1;
    }, 1600);
    return () => window.clearInterval(id);
  }, [auto]);

  return (
    <DocPage
      eyebrow="Foundations"
      title="Motion"
      description="Motion explains state - proposal arrival, confirmation, interruption - not decoration. Toggle Reduced in the top bar to collapse durations to 0."
    >
      <DocSection title="State transitions">
        <Specimen label="Proposal lifecycle motion">
          <Stack gap="panel">
            <Inline gap="2" wrap>
              <Button size="sm" variant={auto ? 'primary' : 'secondary'} onPress={() => setAuto((v) => !v)}>
                {auto ? 'Pause' : 'Autoplay'}
              </Button>
              {(
                [
                  ['enter', 'Proposal enters'],
                  ['confirm', 'Confirm → done'],
                  ['stale', 'Stale interrupt'],
                  ['idle', 'Reset'],
                ] as const
              ).map(([key, label]) => (
                <Button
                  key={key}
                  size="sm"
                  variant={phase === key ? 'primary' : 'ghost'}
                  tone={phase === key ? 'review' : 'default'}
                  onPress={() => {
                    setAuto(false);
                    setPhase(key);
                  }}
                >
                  {label}
                </Button>
              ))}
            </Inline>

            <div className="ws-motion-stage">
              <Surface
                variant={phase === 'stale' ? 'review' : phase === 'confirm' ? 'elevated' : 'elevated'}
                padding="panel"
                className={cn(
                  'ws-motion-card',
                  phase === 'enter' && 'ws-motion-card--enter',
                  phase === 'confirm' && 'ws-motion-card--confirm',
                  phase === 'stale' && 'ws-motion-card--stale',
                  phase === 'idle' && 'ws-motion-card--idle',
                )}
              >
                <Text variant="meta" tone={phase === 'stale' ? 'review' : 'muted'}>
                  {phase === 'stale'
                    ? 'Stale · interrupted'
                    : phase === 'confirm'
                      ? 'Completed'
                      : phase === 'enter'
                        ? 'Awaiting review'
                        : 'Idle surface'}
                </Text>
                <Text variant="heading" style={{ marginTop: 'var(--space-2)' }}>
                  Add internal comment
                </Text>
                <Text variant="body" tone="muted" style={{ marginTop: 'var(--space-2)' }}>
                  Motion should clarify whether a write is proposed, committing, done, or blocked.
                </Text>
              </Surface>
            </div>
          </Stack>
        </Specimen>
      </DocSection>

      <DocSection title="Usage">
        <GuidanceList
          items={[
            {
              title: 'When to animate',
              body: 'Overlay entry, proposal appearance, confirm → completed, stale interruption.',
            },
            {
              title: 'When not to',
              body: 'Do not animate every control or loop attention on static chrome.',
            },
            {
              title: 'Reduced motion',
              body: 'data-motion="reduced" and prefers-reduced-motion zero the duration tokens.',
            },
          ]}
        />
      </DocSection>

      <DocSection title="Do / Don't">
        <DoDont
          doItems={[
            'Animate meaning (proposal → confirm → done)',
            'Origin overlays from their trigger when possible',
            'Respect reduced motion as a first-class mode',
          ]}
          dontItems={[
            'Bounce buttons for delight',
            'Use motion as the only stale indicator',
            'Ship animations that ignore prefers-reduced-motion',
          ]}
        />
      </DocSection>

      <DocSection title="Tokens">
        <TokenList
          tokens={[
            '--duration-fast',
            '--duration-normal',
            '--duration-slow',
            '--ease-standard',
            'data-motion="reduced"',
          ]}
        />
      </DocSection>
    </DocPage>
  );
}
