import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

/**
 * Serves the IndexNow key file. The root `/<key>.txt` and `/indexnow.txt`
 * paths are rewritten here by next.config.mjs, so the root dynamic segment
 * no longer swallows every unknown single-segment URL and the site's real
 * 404 page can render for typos.
 */
export async function GET(request: Request) {
  const indexNowKey = process.env.INDEXNOW_KEY;
  const { searchParams } = new URL(request.url);
  const key = searchParams.get('key');

  if (!indexNowKey) {
    return new NextResponse('Key not found in environment', { status: 404 });
  }

  if (!key || key !== indexNowKey) {
    return new NextResponse('Key mismatch', { status: 404 });
  }

  return new NextResponse(indexNowKey, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
