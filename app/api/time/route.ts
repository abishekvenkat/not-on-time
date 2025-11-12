import { getApproximateTime } from '@/lib/time-utils';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const timezone = searchParams.get('tz');

  const approximateTime = getApproximateTime(timezone || undefined);

  return NextResponse.json({
    time: approximateTime,
  });
}
