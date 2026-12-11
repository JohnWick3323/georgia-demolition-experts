export function onRequest() {
  return new Response('410 Gone — Georgia Demolition & Removal serves Georgia only.', {
    status: 410,
    statusText: 'Gone',
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow',
      'Cache-Control': 'public, max-age=86400',
    },
  });
}
