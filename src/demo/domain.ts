/** Shared fictional product domain for docs specimens. */
export const PRODUCT = {
  name: 'Relay Operations',
  short: 'Relay',
} as const;

export const QUEUE_ITEMS = [
  {
    id: 'rel-8841',
    title: 'Billing hold on enterprise renewal',
    meta: 'REL-8841',
    status: 'Open',
    customer: 'Northwind Analytics',
    priority: 'High',
  },
  {
    id: 'rel-8847',
    title: 'Seat provision failed for new hire cohort',
    meta: 'REL-8847',
    status: 'Pending',
    customer: 'Harbor Health',
    priority: 'Medium',
  },
  {
    id: 'rel-8852',
    title: 'Audit export stuck after region failover',
    meta: 'REL-8852',
    status: 'Open',
    customer: 'Fieldstone Bank',
    priority: 'High',
  },
  {
    id: 'rel-8859',
    title: 'Customer health score dropped after price change',
    meta: 'REL-8859',
    status: 'Waiting',
    customer: 'Lumen Retail',
    priority: 'Low',
  },
] as const;

export const SAMPLE_DRAFTS = {
  billingNote:
    'Pulled Stripe invoice REL-8841-22. The hold is a failed tax ID validation on the EU entity, not a payment decline. Recommend releasing after tax ID is corrected in billing admin.',
  accessNote:
    'Provision job failed on SCIM group sync for Harbor Health. Retry after confirming the IdP mapping for `employees-eu` still includes the new cohort.',
  auditNote:
    'Export job queued before failover still points at us-east replicas. Re-run against the regional primary, then attach the new artifact to the audit request.',
} as const;

export const SAMPLE_ACTIVITY = [
  {
    id: 'a1',
    title: 'Assist proposed an internal note',
    detail: 'Add internal note · billing hold',
    meta: 'Agent · just now',
    tone: 'review' as const,
  },
  {
    id: 'a2',
    title: 'Priority raised to High',
    detail: 'Renewal window closes Friday',
    meta: 'Operator · 18m ago',
  },
  {
    id: 'a3',
    title: 'Customer replied',
    detail: 'Finance still blocked on the tax notice.',
    meta: 'Northwind · 41m ago',
  },
];
