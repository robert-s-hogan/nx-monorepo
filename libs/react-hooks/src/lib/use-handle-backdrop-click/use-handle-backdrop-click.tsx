'use client';

// hooks/useHandleBackdropClick.js
import { useEffect } from 'react';

export const useHandleBackdropClick = (
  ref: React.RefObject<HTMLElement>,
  onBackdropClick: () => void
) => {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // Pressing inside (e.g. selecting text) and releasing on the backdrop
    // also fires a click targeting the backdrop, so the press must start there too.
    let pressStartedOnBackdrop = false;
    const handleMouseDown = (event: MouseEvent) => {
      pressStartedOnBackdrop = event.target === element;
    };
    const handleBackdropClick = (event: MouseEvent) => {
      if (pressStartedOnBackdrop && event.target === element) {
        onBackdropClick();
      }
      pressStartedOnBackdrop = false;
    };

    element.addEventListener('mousedown', handleMouseDown);
    element.addEventListener('click', handleBackdropClick);

    return () => {
      element.removeEventListener('mousedown', handleMouseDown);
      element.removeEventListener('click', handleBackdropClick);
    };
  }, [ref, onBackdropClick]);
};

export default useHandleBackdropClick;
