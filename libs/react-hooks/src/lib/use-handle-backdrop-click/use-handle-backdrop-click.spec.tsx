import { fireEvent, renderHook } from '@testing-library/react';

import { useHandleBackdropClick } from './use-handle-backdrop-click';

function setup() {
  const backdrop = document.createElement('div');
  const content = document.createElement('div');
  backdrop.appendChild(content);
  document.body.appendChild(backdrop);
  const onBackdropClick = jest.fn();
  const hook = renderHook(() =>
    useHandleBackdropClick({ current: backdrop }, onBackdropClick)
  );
  return { backdrop, content, onBackdropClick, hook };
}

describe('useHandleBackdropClick', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('calls back when the press and the release are both on the backdrop', () => {
    const { backdrop, onBackdropClick } = setup();

    fireEvent.mouseDown(backdrop);
    fireEvent.click(backdrop);

    expect(onBackdropClick).toHaveBeenCalledTimes(1);
  });

  it('ignores clicks inside the content', () => {
    const { content, onBackdropClick } = setup();

    fireEvent.mouseDown(content);
    fireEvent.click(content);

    expect(onBackdropClick).not.toHaveBeenCalled();
  });

  it('ignores a drag that starts inside and ends on the backdrop', () => {
    const { backdrop, content, onBackdropClick } = setup();

    // The browser targets this click at the common ancestor: the backdrop.
    fireEvent.mouseDown(content);
    fireEvent.click(backdrop);

    expect(onBackdropClick).not.toHaveBeenCalled();
  });

  it('stops listening after unmount', () => {
    const { backdrop, onBackdropClick, hook } = setup();
    hook.unmount();

    fireEvent.mouseDown(backdrop);
    fireEvent.click(backdrop);

    expect(onBackdropClick).not.toHaveBeenCalled();
  });
});
