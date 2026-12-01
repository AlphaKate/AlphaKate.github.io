import { describe, expect, it, vi } from 'vitest';
import { copyTextToClipboard } from '../src/utils/clipboard';

describe('copyTextToClipboard', () => {
  it('returns false for empty or whitespace-only input without invoking clipboard APIs', async () => {
    const writeText = vi.fn(async () => undefined);
    const execCommandFallback = vi.fn(() => true);

    expect(await copyTextToClipboard('', { clipboard: { writeText }, execCommandFallback })).toBe(
      false
    );
    expect(
      await copyTextToClipboard('   \n  ', { clipboard: { writeText }, execCommandFallback })
    ).toBe(false);
    expect(writeText).not.toHaveBeenCalled();
    expect(execCommandFallback).not.toHaveBeenCalled();
  });

  it('uses clipboard.writeText and returns true when successful', async () => {
    const writeText = vi.fn(async () => undefined);
    const url = 'https://alphakate.github.io/DocScannerWeb/';

    const ok = await copyTextToClipboard(url, { clipboard: { writeText } });
    expect(ok).toBe(true);
    expect(writeText).toHaveBeenCalledTimes(1);
    expect(writeText).toHaveBeenCalledWith(url);
  });

  it('falls back gracefully when clipboard.writeText throws or is missing', async () => {
    const failingWriteText = vi.fn(async () => {
      throw new Error('NotAllowedError');
    });
    const fallbackOk = vi.fn(() => true);

    expect(
      await copyTextToClipboard('https://alphakate.github.io/Mom70PartyApp/', {
        clipboard: { writeText: failingWriteText },
        execCommandFallback: fallbackOk,
      })
    ).toBe(true);
    expect(fallbackOk).toHaveBeenCalledWith('https://alphakate.github.io/Mom70PartyApp/');

    expect(
      await copyTextToClipboard('https://alphakate.github.io/daily-process/', {
        clipboard: undefined,
        execCommandFallback: () => {
          throw new Error('Blocked');
        },
      })
    ).toBe(false);

    expect(
      await copyTextToClipboard('https://alphakate.github.io/playlist-studio/', {})
    ).toBe(false);
  });
});
