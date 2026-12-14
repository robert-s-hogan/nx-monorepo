import { render, waitFor } from '@testing-library/react';

import GoogleTagManager from './google-tag-manager';

describe('GoogleTagManager', () => {
  const originalId = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS;

  afterEach(() => {
    process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS = originalId;
  });

  // One render per file: next/script caches loaded scripts at module level,
  // so a second render here would skip injecting them.
  it('should render successfully and load gtag with the analytics id', async () => {
    process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS = 'G-TEST123';
    const { baseElement } = render(<GoogleTagManager />);
    expect(baseElement).toBeTruthy();

    await waitFor(() => {
      expect(
        document.querySelector(
          'script[src="https://www.googletagmanager.com/gtag/js?id=G-TEST123"]'
        )
      ).not.toBeNull();
    });
    const inline = document.getElementById('google-analytics');
    expect(inline?.textContent).toContain("gtag('config', 'G-TEST123')");
  });
});
