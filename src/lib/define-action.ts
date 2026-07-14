import type { z } from 'zod';

export type ActionRisk = 'read' | 'write' | 'destructive';
export type ActionConfirmation = 'none' | 'required';

export type ActionStatus =
  | 'drafted'
  | 'awaiting-review'
  | 'executing'
  | 'completed'
  | 'failed'
  | 'stale'
  | 'dismissed';

export interface ActionDefinition<TInput extends z.ZodType = z.ZodType> {
  name: string;
  label: string;
  risk: ActionRisk;
  confirmation: ActionConfirmation;
  description?: string;
  input: TInput;
}

export function defineAction<TInput extends z.ZodType>(
  definition: ActionDefinition<TInput>,
): ActionDefinition<TInput> {
  return definition;
}

export function riskLabel(risk: ActionRisk): string {
  switch (risk) {
    case 'read':
      return 'Read';
    case 'write':
      return 'Write';
    case 'destructive':
      return 'Destructive';
  }
}

export const ACTION_STATUS_LABELS: Record<ActionStatus, string> = {
  drafted: 'Drafted',
  'awaiting-review': 'Awaiting review',
  executing: 'Executing',
  completed: 'Completed',
  failed: 'Failed',
  stale: 'Stale',
  dismissed: 'Dismissed',
};
