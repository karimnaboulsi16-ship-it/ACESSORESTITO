export const ALLOWED_META_EVENTS = [
  'PageView',
  'ViewContent',
  'InitiateCheckout',
  'Lead',
] as const;

export type AllowedMetaEvent = (typeof ALLOWED_META_EVENTS)[number];

export interface MetaCapiInput {
  eventName?: unknown;
  eventId?: unknown;
  sourceUrl?: unknown;
  contentName?: unknown;
}

export interface ValidatedMetaCapiEvent {
  eventName: AllowedMetaEvent;
  eventId: string;
  sourceUrl?: string;
  contentName?: string;
}

export function isValidPixelId(pixelId: string): boolean {
  return /^\d{5,25}$/.test(pixelId.trim());
}

export function sanitizeHttpUrl(rawUrl: unknown): string | undefined {
  if (typeof rawUrl !== 'string' || !rawUrl.trim()) {
    return undefined;
  }
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString().slice(0, 500);
    }
    return undefined;
  } catch {
    return undefined;
  }
}

export function validateMetaCapiInput(
  input: MetaCapiInput
): { valid: true; data: ValidatedMetaCapiEvent } | { valid: false; error: string } {
  if (
    typeof input.eventName !== 'string' ||
    !ALLOWED_META_EVENTS.includes(input.eventName as AllowedMetaEvent)
  ) {
    return { valid: false, error: 'Unsupported Meta event name.' };
  }

  const rawEventId = typeof input.eventId === 'string' ? input.eventId.trim() : '';
  if (!/^[a-zA-Z0-9_-]{6,64}$/.test(rawEventId)) {
    return { valid: false, error: 'Invalid eventId format.' };
  }

  const sourceUrl = sanitizeHttpUrl(input.sourceUrl);
  const contentName =
    typeof input.contentName === 'string'
      ? input.contentName.trim().slice(0, 120)
      : undefined;

  return {
    valid: true,
    data: {
      eventName: input.eventName as AllowedMetaEvent,
      eventId: rawEventId,
      sourceUrl,
      contentName: contentName || undefined,
    },
  };
}

export function buildMetaGraphPayload(
  event: ValidatedMetaCapiEvent,
  accessToken: string,
  clientIp?: string,
  userAgent?: string,
  eventTime = Math.floor(Date.now() / 1000)
) {
  return {
    data: [
      {
        event_name: event.eventName,
        event_time: eventTime,
        event_id: event.eventId,
        action_source: 'website',
        ...(event.sourceUrl ? { event_source_url: event.sourceUrl } : {}),
        user_data: {
          ...(clientIp ? { client_ip_address: clientIp } : {}),
          ...(userAgent ? { client_user_agent: userAgent } : {}),
        },
        ...(event.contentName
          ? { custom_data: { content_name: event.contentName } }
          : {}),
      },
    ],
    access_token: accessToken,
  };
}
