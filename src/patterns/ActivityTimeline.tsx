import { cn } from '../lib/cn';
import { Stack } from '../primitives/Stack';
import { Text } from '../primitives/Text';

export interface ActivityEntry {
  id: string;
  title: string;
  detail?: string;
  meta?: string;
  tone?: 'default' | 'review' | 'danger' | 'success';
}

export interface ActivityTimelineProps {
  entries: ActivityEntry[];
  label?: string;
  className?: string;
  emptyMessage?: string;
}

export function ActivityTimeline({
  entries,
  label = 'Recent activity',
  className,
  emptyMessage = 'No activity yet.',
}: ActivityTimelineProps) {
  return (
    <section className={cn('ws-activity', className)} aria-label={label}>
      <Text variant="heading" style={{ marginBottom: 'var(--space-3)' }}>
        {label}
      </Text>
      {entries.length === 0 ? (
        <Text variant="body" tone="muted">
          {emptyMessage}
        </Text>
      ) : (
        <ol className="ws-activity__list">
          {entries.map((entry) => (
            <li
              key={entry.id}
              className={cn('ws-activity__item', entry.tone && `ws-activity__item--${entry.tone}`)}
            >
              <Stack gap="1">
                <Text variant="body">{entry.title}</Text>
                {entry.detail ? (
                  <Text variant="body" tone="muted">
                    {entry.detail}
                  </Text>
                ) : null}
                {entry.meta ? (
                  <Text variant="meta" tone="muted">
                    {entry.meta}
                  </Text>
                ) : null}
              </Stack>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
