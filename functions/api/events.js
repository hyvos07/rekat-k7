const jsonResponse = (value, status = 200) => new Response(JSON.stringify(value), {
  status,
  headers: {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
  },
});

export async function onRequestGet({ env }) {
  if (!env.EVENTS_KV) {
    return jsonResponse({ error: 'Event storage is not configured.' }, 503);
  }

  let rawEvents;
  try {
    rawEvents = await env.EVENTS_KV.get('events.json');
  } catch {
    return jsonResponse({ error: 'Event storage is unavailable.' }, 503);
  }

  if (rawEvents === null) {
    return jsonResponse({ error: 'The events.json KV value has not been created.' }, 503);
  }

  let events;
  try {
    events = JSON.parse(rawEvents);
  } catch {
    return jsonResponse({ error: 'The events.json KV value is not valid JSON.' }, 503);
  }

  if (!Array.isArray(events) || events.some((event) => !event || typeof event !== 'object' || Array.isArray(event))) {
    return jsonResponse({ error: 'The events.json KV value must be an array of event objects.' }, 503);
  }

  return jsonResponse(events);
}
