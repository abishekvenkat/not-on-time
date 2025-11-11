import { getApproximateTime } from '@/lib/time-utils';
import { NextResponse } from 'next/server';

export async function GET() {
  const approximateTime = getApproximateTime();

  return NextResponse.json({
    time: approximateTime,
  });
}
