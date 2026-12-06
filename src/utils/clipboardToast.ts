export interface ToastNotification {
  id: number;
  message: string;
  detail?: string;
}

type ToastListener = (toast: ToastNotification | null) => void;

let activeToast: ToastNotification | null = null;
let dismissTimer: ReturnType<typeof setTimeout> | null = null;
let toastCounter = 0;
const listeners = new Set<ToastListener>();

const TOAST_DURATION_MS = 2500;

function emitToast(toast: ToastNotification | null) {
  activeToast = toast;
  listeners.forEach((listener) => listener(toast));
}

export function subscribeToast(listener: ToastListener): () => void {
  listeners.add(listener);
  listener(activeToast);
  return () => {
    listeners.delete(listener);
  };
}

export function dismissToast(): void {
  if (dismissTimer) {
    clearTimeout(dismissTimer);
    dismissTimer = null;
  }
  emitToast(null);
}

export function showToast(message: string, detail?: string): void {
  if (dismissTimer) {
    clearTimeout(dismissTimer);
    dismissTimer = null;
  }

  toastCounter += 1;
  emitToast({
    id: toastCounter,
    message,
    detail,
  });

  dismissTimer = setTimeout(() => {
    dismissTimer = null;
    emitToast(null);
  }, TOAST_DURATION_MS);
}

/**
 * Reliably copy text via Clipboard API with a safe mobile-friendly textarea fallback,
 * then immediately trigger the glassmorphic "Copied to clipboard!" toast notification.
 */
export async function copyToClipboard(
  text: string,
  detail?: string
): Promise<boolean> {
  let copied = false;

  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      copied = true;
    }
  } catch {
    copied = false;
  }

  if (!copied) {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.top = '0';
      textarea.style.left = '-9999px';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      textarea.setSelectionRange(0, text.length);
      copied = document.execCommand('copy');
      document.body.removeChild(textarea);
    } catch {
      copied = false;
    }
  }

  showToast('Copied to clipboard!', detail ?? text);
  return copied;
}
