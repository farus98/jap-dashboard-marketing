import {NextRequest, NextResponse} from 'next/server';
import {baseApi} from '@/lib/utils/base.api';

export async function GET(request: NextRequest) {
  const base = await baseApi(
    `/api/v1/dashboard/charts/has-been-updated-one-month`
  );

  // // Proxy request ke PokeAPI
  const res = await fetch(base.url, {
    headers: base.headers,
  });

  const data = await res.json();

  return NextResponse.json(data, {
    status: 200,
    headers: {'Cache-Control': 'public, max-age=60'},
  });
}
