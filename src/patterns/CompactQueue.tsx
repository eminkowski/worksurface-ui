import { cn } from '../lib/cn';
import { Text } from '../primitives/Text';

export interface QueueItem {
  id: string;
  title: string;
  meta?: string;
  status?: string;
  selected?: boolean;
}

export interface CompactQueueProps {
  items: QueueItem[];
  label?: string;
  selectedId?: string | null;
  onSelect?: (id: string) => void;
  className?: string;
  emptyMessage?: string;
}

export function CompactQueue({
  items,
  label = 'Queue',
  selectedId,
  onSelect,
  className,
  emptyMessage = 'No items match the current filters.',
}: CompactQueueProps) {
  return (
    <div className={cn('ws-queue', className)} role="listbox" aria-label={label}>
      {items.length === 0 ? (
        <div className="ws-queue__empty">
          <Text variant="body" tone="muted">
            {emptyMessage}
          </Text>
        </div>
      ) : (
        items.map((item) => {
          const selected = item.selected ?? item.id === selectedId;
          return (
            <button
              key={item.id}
              type="button"
              role="option"
              aria-selected={selected}
              className={cn('ws-queue__item', selected && 'ws-queue__item--selected')}
              onClick={() => onSelect?.(item.id)}
            >
              <span className="ws-queue__title">{item.title}</span>
              <span className="ws-queue__meta">
                {item.meta}
                {item.status ? (
                  <>
                    {item.meta ? ' · ' : null}
                    {item.status}
                  </>
                ) : null}
              </span>
            </button>
          );
        })
      )}
    </div>
  );
}
