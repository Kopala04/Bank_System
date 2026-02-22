// POST /api/auth/logout
// User logout endpoint

import { NextResponse } from 'next/server';
import { clearAuthCookie } from '@/lib/auth';
import type { ApiResponse } from '@/types';

export async function POST() {
  try {
    await clearAuthCookie();

    return NextResponse.json<ApiResponse>({
      success: true,
      message: 'Logout successful',
    });
  } catch (error) {
    console.error('Logout error:', error);
    return NextResponse.json<ApiResponse>({
      success: false,
      error: 'Internal server error',
    }, { status: 500 });
  }
}
