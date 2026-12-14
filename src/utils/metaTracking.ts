import type { AllowedMetaEvent } from './metaCapi';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

export const META_PIXEL_ID = '1529186532648594';

function generateEventId(): string {
  const rand = Math.random().toString(36).slice(2, 10);
  return `evt_${Date.now()}_${rand}`;
}

export function trackMetaEvent(
  eventName: AllowedMetaEvent,
  options?: { contentName?: string }
): void {
  const eventId = generateEventId();

  try {
    if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
      const params = options?.contentName
        ? { content_name: options.contentName }
        : {};
      window.fbq('track', eventName, params, { eventID: eventId });
    }
  } catch {
    // Ignore pixel script blocker errors
  }

  try {
    if (typeof window !== 'undefined' && typeof fetch === 'function') {
      void fetch('/api/meta-capi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        keepalive: true,
        body: JSON.stringify({
          eventName,
          eventId,
          sourceUrl: window.location.href,
          contentName: options?.contentName,
        }),
      }).catch(() => {
        // Ignore network errors during redirect
      });
    }
  } catch {
    // Ignore fetch errors
  }
}
