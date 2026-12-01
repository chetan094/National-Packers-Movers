import { NextResponse } from 'next/server';
import { getActiveSession } from '@/lib/auth';

export async function GET() {
  try {
    const session = await getActiveSession();
    if (session) {
      return NextResponse.json({ authenticated: true, user: session });
    }

    return NextResponse.json({ authenticated: false }, { status: 401 });
  } catch (error) {
    console.error('Session verify error:', error);
    return NextResponse.json({ authenticated: false }, { status: 500 });
  }
}

