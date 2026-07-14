import type { ReactNode } from 'react';
import { useState } from 'react';
import { Heading, Text } from '../../primitives/Text';
import { Inline, Stack } from '../../primitives/Stack';
import { cn } from '../../lib/cn';

export function DocPage({
  eyebrow,
  title,
  description,
  children,
  wide,
  layout = 'card',
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
  wide?: boolean;
  /** card = white editorial panel (default). flush = content on the canvas (article/report pages). */
  layout?: 'card' | 'flush';
}) {
  return (
    <article
      className={cn(
        'ws-doc-page',
        wide && 'ws-doc-page--wide',
        layout === 'flush' && 'ws-doc-page--flush',
      )}
    >
      <header className="ws-doc-page__header">
        {eyebrow ? (
          <Text variant="meta" tone="muted">
            {eyebrow}
          </Text>
        ) : null}
        <Heading level={1} className="ws-doc-page__title">
          {title}
        </Heading>
        {description ? (
          <Text variant="body" tone="muted" className="ws-doc-page__lede">
            {description}
          </Text>
        ) : null}
      </header>
      <Stack gap="section" className="ws-doc-page__body">
        {children}
      </Stack>
    </article>
  );
}

export function DocSection({
  title,
  description,
  children,
  id,
}: {
  title: string;
  description?: string;
  children: ReactNode;
  id?: string;
}) {
  return (
    <section className="ws-doc-section" id={id}>
      <div className="ws-doc-section__head">
        <Heading level={2}>{title}</Heading>
        {description ? (
          <Text variant="body" tone="muted" style={{ marginTop: 'var(--space-2)' }}>
            {description}
          </Text>
        ) : null}
      </div>
      <div className="ws-doc-section__body">{children}</div>
    </section>
  );
}

export function DocSplit({
  lead,
  aside,
}: {
  lead: ReactNode;
  aside: ReactNode;
}) {
  return (
    <div className="ws-doc-split">
      <div className="ws-doc-split__lead">{lead}</div>
      <div className="ws-doc-split__aside">{aside}</div>
    </div>
  );
}

export function Specimen({
  label,
  children,
  className,
  padded = true,
  tokens,
}: {
  label?: string;
  children: ReactNode;
  className?: string;
  padded?: boolean;
  tokens?: { group: string; items: string[] }[];
}) {
  const [showTokens, setShowTokens] = useState(false);

  return (
    <figure className={cn('ws-specimen', !padded && 'ws-specimen--flush', className)}>
      {(label || tokens) && (
        <figcaption className="ws-specimen__label">
          <Inline justify="space-between" align="center" gap="2" wrap>
            {label ? (
              <Text variant="meta" tone="muted" as="span">
                {label}
              </Text>
            ) : (
              <span />
            )}
            {tokens ? (
              <button
                type="button"
                className="ws-token-inspect"
                aria-expanded={showTokens}
                onClick={() => setShowTokens((v) => !v)}
              >
                {showTokens ? 'Hide tokens' : 'Inspect tokens'}
              </button>
            ) : null}
          </Inline>
        </figcaption>
      )}
      <div className="ws-specimen__canvas">{children}</div>
      {tokens && showTokens ? <TokenTrace groups={tokens} /> : null}
    </figure>
  );
}

export function SpecimenGrid({ children }: { children: ReactNode }) {
  return <div className="ws-specimen-grid">{children}</div>;
}

export function CodeBlock({ children }: { children: string }) {
  return (
    <pre className="ws-code-block">
      <code>{children.trim()}</code>
    </pre>
  );
}

export function TokenList({ tokens }: { tokens: string[] }) {
  return (
    <ul className="ws-token-list">
      {tokens.map((token) => (
        <li key={token}>
          <code>{token}</code>
        </li>
      ))}
    </ul>
  );
}

/** Prefer this over token pills on every page. */
export function Implementation({
  tokens,
  children,
}: {
  tokens?: string[];
  children?: ReactNode;
}) {
  return (
    <details className="ws-implementation">
      <summary>Implementation details</summary>
      <div className="ws-implementation__body">
        {tokens ? <TokenList tokens={tokens} /> : null}
        {children}
      </div>
    </details>
  );
}

export function TokenTrace({
  groups,
}: {
  groups: { group: string; items: string[] }[];
}) {
  return (
    <div className="ws-token-trace" aria-label="Token trace">
      {groups.map((group) => (
        <div key={group.group} className="ws-token-trace__group">
          <Text variant="meta" tone="muted">
            {group.group}
          </Text>
          <ul className="ws-token-list">
            {group.items.map((item) => (
              <li key={item}>
                <code>{item}</code>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function GuidanceList({
  items,
}: {
  items: { title: string; body: string }[];
}) {
  return (
    <dl className="ws-guidance">
      {items.map((item) => (
        <div key={item.title} className="ws-guidance__item">
          <dt>{item.title}</dt>
          <dd>{item.body}</dd>
        </div>
      ))}
    </dl>
  );
}

export function DoDont({
  doItems,
  dontItems,
}: {
  doItems: string[];
  dontItems: string[];
}) {
  return (
    <div className="ws-dodont">
      <div className="ws-dodont__col ws-dodont__col--do">
        <Text variant="meta" tone="muted">
          Do
        </Text>
        <ul>
          {doItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <div className="ws-dodont__col ws-dodont__col--dont">
        <Text variant="meta" tone="muted">
          Don&apos;t
        </Text>
        <ul>
          {dontItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function StateMatrix({
  columns,
  rows,
}: {
  columns: string[];
  rows: { label: string; cells: ReactNode[] }[];
}) {
  return (
    <div className="ws-state-matrix" role="table" aria-label="State matrix">
      <div className="ws-state-matrix__row ws-state-matrix__row--head" role="row">
        <div className="ws-state-matrix__cell ws-state-matrix__cell--label" role="columnheader">
          Variant
        </div>
        {columns.map((column) => (
          <div key={column} className="ws-state-matrix__cell" role="columnheader">
            {column}
          </div>
        ))}
      </div>
      {rows.map((row) => (
        <div key={row.label} className="ws-state-matrix__row" role="row">
          <div className="ws-state-matrix__cell ws-state-matrix__cell--label" role="rowheader">
            {row.label}
          </div>
          {row.cells.map((cell, index) => (
            <div key={`${row.label}-${columns[index]}`} className="ws-state-matrix__cell" role="cell">
              {cell}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export type ViewportSize = 'wide' | 'desktop' | 'tablet' | 'panel';

const VIEWPORT_WIDTH: Record<ViewportSize, string> = {
  wide: '100%',
  desktop: '72rem',
  tablet: '48rem',
  panel: '24rem',
};

export function ViewportFrame({
  children,
  defaultSize = 'desktop',
  label = 'Responsive preview',
}: {
  children: ReactNode;
  defaultSize?: ViewportSize;
  label?: string;
}) {
  const [size, setSize] = useState<ViewportSize>(defaultSize);

  return (
    <div className="ws-viewport">
      <Inline gap="2" wrap className="ws-viewport__controls" aria-label={label}>
        {(Object.keys(VIEWPORT_WIDTH) as ViewportSize[]).map((key) => (
          <button
            key={key}
            type="button"
            className={
              size === key ? 'ws-viewport__chip ws-viewport__chip--active' : 'ws-viewport__chip'
            }
            onClick={() => setSize(key)}
          >
            {key}
          </button>
        ))}
      </Inline>
      <div className="ws-viewport__stage">
        <div
          className="ws-viewport__frame"
          data-size={size}
          style={{ maxWidth: VIEWPORT_WIDTH[size] }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
