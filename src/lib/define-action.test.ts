import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { defineAction, riskLabel } from './define-action';

describe('defineAction', () => {
  it('returns a stable action contract', () => {
    const action = defineAction({
      name: 'add_internal_note',
      label: 'Add internal note',
      risk: 'write',
      confirmation: 'required',
      input: z.object({ body: z.string() }),
    });

    expect(action.name).toBe('add_internal_note');
    expect(action.confirmation).toBe('required');
    expect(riskLabel(action.risk)).toBe('Write');
  });
});
