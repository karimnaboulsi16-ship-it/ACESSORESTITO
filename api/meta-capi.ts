import {
  buildMetaGraphPayload,
  isValidPixelId,
  validateMetaCapiInput,
} from '../src/utils/metaCapi.ts';

interface ServerlessReq {
  method?: string;
  body?: unknown;
  headers?: Record<string, string | string[] | undefined>;
}

interface ServerlessRes {
  status: (code: number) => ServerlessRes;
  json: (payload: unknown) => void;
}

export default async function handler(req: ServerlessReq, res: ServerlessRes) {
  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Method not allowed' });
    return;
  }

  const parsed = validateMetaCapiInput((req.body ?? {}) as Record<string, unknown>);
  if (!parsed.valid) {
    res.status(400).json({ ok: false, error: parsed.error });
    return;
  }

  const pixelId = (process.env.META_PIXEL_ID || '1529186532648594').trim();
  const accessToken = (process.env.META_ADS_ACCESS_TOKEN || '').trim();

  if (!isValidPixelId(pixelId)) {
    res.status(500).json({ ok: false, error: 'Invalid pixel configuration' });
    return;
  }

  if (!accessToken) {
    res.status(200).json({
      ok: true,
      forwarded: false,
      reason: 'META_ADS_ACCESS_TOKEN not configured',
    });
    return;
  }

  const forwardedFor = req.headers?.['x-forwarded-for'];
  const clientIp = Array.isArray(forwardedFor)
    ? forwardedFor[0]
    : typeof forwardedFor === 'string'
      ? forwardedFor.split(',')[0]?.trim()
      : undefined;
  const userAgentHeader = req.headers?.['user-agent'];
  const userAgent = Array.isArray(userAgentHeader) ? userAgentHeader[0] : userAgentHeader;

  const payload = buildMetaGraphPayload(
    parsed.data,
    accessToken,
    clientIp,
    userAgent
  );

  try {
    const response = await fetch(
      `https://graph.facebook.com/v21.0/${pixelId}/events`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      }
    );

    if (!response.ok) {
      res.status(502).json({ ok: false, forwarded: false });
      return;
    }

    res.status(200).json({ ok: true, forwarded: true });
  } catch {
    res.status(502).json({ ok: false, forwarded: false });
  }
}
