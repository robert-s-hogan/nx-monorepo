import { fireEvent, render, screen } from '@testing-library/react';
import { FloatingFooter } from './floating-footer';

// @with-nx/constants isn't set up to transform through this project's Jest
// config when pulled in transitively (a workspace-wide Jest gap, not a
// react-ui-specific one) -- mocked here rather than reworking cross-project
// Jest transform config for one test file. Jest hoists jest.mock() calls
// above imports automatically, so placement here doesn't change behavior.
jest.mock('@with-nx/constants', () => ({
  SIBLING_APPS: [{ id: 'play2winff', name: 'Play 2 Win', shortLabel: 'P2W', url: '#', icon: 'football-helmet' }],
}));

describe('FloatingFooter', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<FloatingFooter currentApp="play2winff" />);
    expect(baseElement).toBeTruthy();
  });

  it('keeps the menu in the DOM and toggles it with the hidden attribute', () => {
    render(<FloatingFooter currentApp="play2winff" />);
    const toggle = screen.getByRole('button', { name: 'Open family apps menu' });
    // Hidden elements have no accessible name, so find the (only) nav by role.
    const menu = screen.getByRole('navigation', { hidden: true });

    // aria-controls must point at an element that exists even while closed.
    expect(toggle.getAttribute('aria-controls')).toBe(menu.id);
    expect(menu.hidden).toBe(true);

    fireEvent.click(toggle);
    expect(menu.hidden).toBe(false);

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(menu.hidden).toBe(true);
  });
});
