import type { ComponentProps } from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { ThemeProvider, useTheme } from './theme';

type Themes = ComponentProps<typeof ThemeProvider>['themes'];

const baseColors: Omit<Themes['light'], 'sound'> = {
  'primary-color': '#000',
  'secondary-color': '#000',
  'accent-color': '#000',
  'bg-color': '#000',
  'surface-color': '#000',
  'text-color': '#000',
  'text-on-primary-color': '#000',
  'text-on-secondary-color': '#000',
  'primary-fill': '#000',
  'primary-stroke': '#000',
  'secondary-fill': '#000',
  'secondary-stroke': '#000',
  'success-color': '#000',
  'error-color': '#000',
  'warning-color': '#000',
  'info-color': '#000',
  'border-color': '#000',
  'hover-color': '#000',
  'active-color': '#000',
  'hover-secondary-color': '#000',
  'active-secondary-color': '#000',
  'disabled-color': '#000',
  'sun-icon-color': '#000',
  'moon-icon-color': '#000',
  'bg-opacity-color': '#000',
};

const themes: Themes = {
  light: { ...baseColors, sound: '/light.mp3' },
  dark: { ...baseColors, sound: '/dark.mp3' },
};

function LockProbe() {
  const { toggleTheme, isToggleLocked } = useTheme();
  return (
    <button type="button" onClick={toggleTheme}>
      {isToggleLocked ? 'locked' : 'unlocked'}
    </button>
  );
}

describe('ThemeProvider toggle sound', () => {
  let played: HTMLMediaElement[];
  let play: jest.SpyInstance<Promise<void>, []>;

  beforeEach(() => {
    jest.useFakeTimers();
    window.localStorage.clear();
    played = [];
    play = jest
      .spyOn(window.HTMLMediaElement.prototype, 'play')
      .mockImplementation(function (this: HTMLMediaElement) {
        played.push(this);
        return Promise.resolve();
      });
    jest.spyOn(console, 'log').mockImplementation(() => undefined);
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.useRealTimers();
  });

  // The theme switches (and the sound starts) 300ms after the click.
  async function toggleAndPlay() {
    render(
      <ThemeProvider themes={themes}>
        <LockProbe />
      </ThemeProvider>
    );
    fireEvent.click(screen.getByRole('button'));
    expect(screen.getByRole('button').textContent).toBe('locked');
    await act(async () => {
      jest.advanceTimersByTime(300);
    });
  }

  it('stays locked while the sound plays and unlocks when it ends', async () => {
    await toggleAndPlay();

    expect(played).toHaveLength(1);
    expect(played[0].getAttribute('src')).toBe('/dark.mp3');
    expect(screen.getByRole('button').textContent).toBe('locked');

    act(() => {
      played[0].dispatchEvent(new Event('ended'));
    });
    expect(screen.getByRole('button').textContent).toBe('unlocked');
  });

  it('unlocks and logs when the sound fails to load', async () => {
    const error = jest.spyOn(console, 'error').mockImplementation(() => undefined);
    await toggleAndPlay();

    act(() => {
      played[0].dispatchEvent(new Event('error'));
    });
    expect(screen.getByRole('button').textContent).toBe('unlocked');
    expect(error).toHaveBeenCalledWith(
      '@with-nx/theme: failed to load sound',
      '/dark.mp3'
    );
  });

  it('logs a failed load once, not again when play() rejects for it', async () => {
    const error = jest.spyOn(console, 'error').mockImplementation(() => undefined);
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => undefined);
    play.mockImplementation(function (this: HTMLMediaElement) {
      played.push(this);
      return Promise.reject(new DOMException('no source', 'NotSupportedError'));
    });

    await toggleAndPlay();
    act(() => {
      played[0].dispatchEvent(new Event('error'));
    });

    expect(screen.getByRole('button').textContent).toBe('unlocked');
    expect(error).toHaveBeenCalledTimes(1);
    expect(warn).not.toHaveBeenCalled();
  });

  it('unlocks and warns when the browser blocks playback', async () => {
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => undefined);
    const blocked = new DOMException('blocked', 'NotAllowedError');
    play.mockRejectedValue(blocked);

    await toggleAndPlay();

    expect(screen.getByRole('button').textContent).toBe('unlocked');
    expect(warn).toHaveBeenCalledWith('@with-nx/theme: sound did not play', blocked);
  });
});
