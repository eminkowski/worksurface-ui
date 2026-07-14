/**
 * Worksurface UI - product principles
 *
 * 1. Density without visual noise
 * 2. Semantic tokens over one-off values
 * 3. Keyboard access as a baseline
 * 4. Safe and inspectable action states
 * 5. Layout primitives before page-specific CSS
 * 6. Product-facing language instead of implementation terminology
 * 7. Calm surfaces with strong focus and selection states
 * 8. Agent writes require human review when they mutate product data
 */

export const PRINCIPLES = [
  {
    id: 'density',
    title: 'Density without visual noise',
    body: 'Operational UIs pack information tightly. Space is intentional, not decorative.',
  },
  {
    id: 'tokens',
    title: 'Semantic tokens over one-off values',
    body: 'Components reference roles such as canvas, surface, and action-primary - never raw shades.',
  },
  {
    id: 'keyboard',
    title: 'Keyboard access as a baseline',
    body: 'Focus rings, escape behavior, and arrow-key patterns are built in, not bolted on.',
  },
  {
    id: 'actions',
    title: 'Safe and inspectable action states',
    body: 'Agent-generated writes move through drafted, review, executing, completed, failed, stale, or dismissed.',
  },
  {
    id: 'primitives',
    title: 'Layout primitives before page-specific CSS',
    body: 'Stack, Inline, and Grid carry spacing roles so pages do not invent their own gaps.',
  },
  {
    id: 'language',
    title: 'Product-facing language',
    body: 'APIs use variant, tone, and risk - not blue, rounded, or shadow.',
  },
  {
    id: 'surfaces',
    title: 'Calm surfaces, strong focus',
    body: 'Quiet chrome; selection, focus, and review states carry the hierarchy.',
  },
  {
    id: 'review',
    title: 'Human review for mutating agent actions',
    body: 'Use ActionReview when automation proposes a write. Ordinary user-initiated destroys stay as Dialogs.',
  },
] as const;
