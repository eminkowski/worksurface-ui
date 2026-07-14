export type DocNavItem = {
  path: string;
  label: string;
};

export type DocNavGroup = {
  id: string;
  label: string;
  items: DocNavItem[];
};

/** Paths that use the wide content canvas (specimen-heavy / compositions). */
export const WIDE_PATHS = [
  '/foundations/color',
  '/foundations/surfaces',
  '/primitives/grid',
  '/primitives/inline',
  '/components/button',
  '/components/text-field',
  '/components/dialog',
  '/components/overlays',
  '/patterns/action-review',
  '/patterns/queue-controls',
  '/compositions/operations-workspace',
] as const;

export function isWidePath(pathname: string): boolean {
  return WIDE_PATHS.some((path) => pathname === path || pathname.startsWith(`${path}/`));
}

export const DOC_NAV: DocNavGroup[] = [
  {
    id: 'foundations',
    label: 'Foundations',
    items: [
      { path: '/', label: 'Introduction' },
      { path: '/foundations/color', label: 'Color' },
      { path: '/foundations/typography', label: 'Typography' },
      { path: '/foundations/spacing', label: 'Spacing' },
      { path: '/foundations/surfaces', label: 'Surfaces' },
      { path: '/foundations/focus', label: 'Focus' },
      { path: '/foundations/density', label: 'Density' },
      { path: '/foundations/motion', label: 'Motion' },
      { path: '/foundations/decisions', label: 'Design decisions' },
      { path: '/foundations/adoption', label: 'Adoption' },
      { path: '/foundations/quality', label: 'Quality & scope' },
    ],
  },
  {
    id: 'primitives',
    label: 'Primitives',
    items: [
      { path: '/primitives/stack', label: 'Stack' },
      { path: '/primitives/inline', label: 'Inline' },
      { path: '/primitives/grid', label: 'Grid' },
    ],
  },
  {
    id: 'components',
    label: 'Components',
    items: [
      { path: '/components/button', label: 'Button' },
      { path: '/components/text-field', label: 'Text field' },
      { path: '/components/selection', label: 'Selection controls' },
      { path: '/components/overlays', label: 'Overlays & disclosure' },
      { path: '/components/dialog', label: 'Dialog' },
    ],
  },
  {
    id: 'patterns',
    label: 'Patterns',
    items: [
      { path: '/patterns/action-review', label: 'Action review' },
      { path: '/patterns/activity-timeline', label: 'Activity timeline' },
      { path: '/patterns/queue-controls', label: 'Queue controls' },
    ],
  },
  {
    id: 'compositions',
    label: 'Compositions',
    items: [{ path: '/compositions/operations-workspace', label: 'Relay workspace' }],
  },
];
