import { act, renderHook } from '@testing-library/react';

import { useModal } from './use-modal';

describe('useModal', () => {
  it('starts hidden and flips isShowing on each toggle', () => {
    const { result } = renderHook(() => useModal());
    expect(result.current.isShowing).toBe(false);

    act(() => result.current.toggle());
    expect(result.current.isShowing).toBe(true);

    act(() => result.current.toggle());
    expect(result.current.isShowing).toBe(false);
  });
});
