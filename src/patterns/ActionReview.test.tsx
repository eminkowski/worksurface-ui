import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ActionReview } from '../patterns/ActionReview';
import { addInternalCommentAction } from '../patterns/ProposedAction';

describe('ActionReview', () => {
  it('blocks confirm while stale and allows dismiss', async () => {
    const user = userEvent.setup();
    const onConfirm = vi.fn();
    const onDismiss = vi.fn();

    render(
      <ActionReview
        action={addInternalCommentAction}
        scope="REL-8841 · Northwind Analytics"
        draft="Draft body"
        status="stale"
        onConfirm={onConfirm}
        onDismiss={onDismiss}
      />,
    );

    expect(screen.getByRole('alert')).toHaveTextContent(/stale/i);
    expect(screen.getByRole('button', { name: /confirm and save/i })).toBeDisabled();

    await user.click(screen.getByRole('button', { name: /dismiss/i }));
    expect(onDismiss).toHaveBeenCalledOnce();
    expect(onConfirm).not.toHaveBeenCalled();
  });

  it('confirms an editable draft while awaiting review', async () => {
    const user = userEvent.setup();
    const onConfirm = vi.fn();

    render(
      <ActionReview
        action={addInternalCommentAction}
        scope="REL-8841 · Northwind Analytics"
        draft="Original draft"
        status="awaiting-review"
        onConfirm={onConfirm}
        onDismiss={vi.fn()}
      />,
    );

    await user.click(screen.getByRole('button', { name: /edit/i }));
    const textarea = screen.getByRole('textbox', { name: /editable action draft/i });
    await user.clear(textarea);
    await user.type(textarea, 'Edited draft');
    await user.click(screen.getByRole('button', { name: /confirm and save/i }));

    expect(onConfirm).toHaveBeenCalledWith('Edited draft');
  });
});
