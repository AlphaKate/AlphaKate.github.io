export interface ClipboardDeps {
  clipboard?: Pick<Clipboard, 'writeText'>;
  execCommandFallback?: (text: string) => boolean;
}

function defaultExecCommandCopy(text: string): boolean {
  if (typeof document === 'undefined' || !document.body) {
    return false;
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  textarea.style.pointerEvents = 'none';

  document.body.appendChild(textarea);
  try {
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    document.body.removeChild(textarea);
  }
}

export async function copyTextToClipboard(
  text: string,
  deps?: ClipboardDeps
): Promise<boolean> {
  const trimmed = typeof text === 'string' ? text.trim() : '';
  if (!trimmed) {
    return false;
  }

  const clipboardApi =
    deps && 'clipboard' in deps ? deps.clipboard : globalThis.navigator?.clipboard;

  if (clipboardApi && typeof clipboardApi.writeText === 'function') {
    try {
      await clipboardApi.writeText(trimmed);
      return true;
    } catch {
      // Fall through to execCommand fallback
    }
  }

  const fallback = deps?.execCommandFallback ?? defaultExecCommandCopy;
  try {
    return Boolean(fallback(trimmed));
  } catch {
    return false;
  }
}
