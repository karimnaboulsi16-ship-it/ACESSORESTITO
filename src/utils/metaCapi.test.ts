import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMetaGraphPayload,
  isValidPixelId,
  sanitizeHttpUrl,
  validateMetaCapiInput,
} from './metaCapi';

test('isValidPixelId accepts numeric Meta pixel IDs and rejects invalid values', () => {
  assert.equal(isValidPixelId('1529186532648594'), true);
  assert.equal(isValidPixelId('abc123'), false);
  assert.equal(isValidPixelId('123'), false);
});

test('sanitizeHttpUrl blocks javascript and invalid schemes', () => {
  assert.equal(sanitizeHttpUrl('https://exemplo.com/vip'), 'https://exemplo.com/vip');
  assert.equal(sanitizeHttpUrl('javascript:alert(1)'), undefined);
  assert.equal(sanitizeHttpUrl('not-a-url'), undefined);
});

test('validateMetaCapiInput enforces allowlisted events and safe eventId', () => {
  const badEvent = validateMetaCapiInput({
    eventName: 'ArbitraryEvent',
    eventId: 'evt_123456',
  });
  assert.equal(badEvent.valid, false);

  const badId = validateMetaCapiInput({
    eventName: 'InitiateCheckout',
    eventId: 'bad id!',
  });
  assert.equal(badId.valid, false);

  const ok = validateMetaCapiInput({
    eventName: 'InitiateCheckout',
    eventId: 'evt_1797261330',
    sourceUrl: 'https://clube.exemplo.com/',
    contentName: 'Clube VIP 18+',
  });
  assert.equal(ok.valid, true);
  if (ok.valid) {
    assert.equal(ok.data.eventName, 'InitiateCheckout');
    assert.equal(ok.data.eventId, 'evt_1797261330');
  }
});

test('buildMetaGraphPayload builds deduplicated website CAPI payload', () => {
  const payload = buildMetaGraphPayload(
    {
      eventName: 'InitiateCheckout',
      eventId: 'evt_999999',
      sourceUrl: 'https://clube.exemplo.com/',
      contentName: 'Clube VIP 18+',
    },
    'secret_token_placeholder',
    '203.0.113.10',
    'Mozilla/5.0',
    1700000000
  );

  assert.equal(payload.data[0].event_name, 'InitiateCheckout');
  assert.equal(payload.data[0].event_id, 'evt_999999');
  assert.equal(payload.data[0].event_time, 1700000000);
  assert.equal(payload.data[0].action_source, 'website');
  assert.equal(payload.access_token, 'secret_token_placeholder');
});
