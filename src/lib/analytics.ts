declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function trackEvent(eventName: string, detail: Record<string, unknown> = {}): void {
  try {
    if (typeof window === 'undefined') return;
    const payload = {
      event: eventName,
      timestamp: Date.now(),
      ...detail,
    };
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push(payload);
    }
    window.dispatchEvent(new CustomEvent('park:analytics', { detail: payload }));
  } catch {
    // Analytics should never interrupt user interaction
  }
}
