import { render } from '@testing-library/react';

import { ToggleButton } from './toggle-button';

// ToggleButton only reads from the theme context; a stub avoids needing a full themes fixture here.
jest.mock('../theme', () => ({
  useTheme: () => ({ toggleTheme: jest.fn(), theme: 'light', fadeClass: '' }),
}));

describe('ToggleButton', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ToggleButton />);
    expect(baseElement).toBeTruthy();
  });
});
