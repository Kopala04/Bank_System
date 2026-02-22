// POST /api/auth/register
// User registration endpoint with multi-user ngrok support

import { NextRequest, NextResponse } from 'next/server';
import { registerUser } from '@/lib/registration';
import { generateToken, setAuthCookie } from '@/lib/auth';
import { applyCorsHeaders, securityHeaders } from '@/lib/cors';
import type { RegisterRequest, ApiResponse } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body: RegisterRequest = await request.json();
    const { email, password, firstName, lastName, phone } = body;

    // Register user with default checking account
    const result = await registerUser({
      firstName,
      lastName,
      email,
      password,
      phone,
    });

    if (!result.success) {
      let response = NextResponse.json<ApiResponse>({
        success: false,
        error: result.error || 'Registration failed',
      }, { status: 400 });
      response = applyCorsHeaders(response, request.headers.get('origin') || '');
      return response;
    }

    // Generate JWT token
    const token = generateToken({
      userId: result.userId!,
      email: email.toLowerCase(),
      isAdmin: false,
    });

    // Set authentication cookie
    await setAuthCookie(token);

    let response = NextResponse.json<ApiResponse>({
      success: true,
      data: { userId: result.userId, accountId: result.accountId, token },
      message: result.message || 'Registration successful',
    }, { status: 201 });
    
    response = applyCorsHeaders(response, request.headers.get('origin') || '');
    response = securityHeaders(response);
    return response;

  } catch (error) {
    console.error('Registration error:', error);
    let response = NextResponse.json<ApiResponse>({
      success: false,
      error: 'Internal server error',
    }, { status: 500 });
    response = applyCorsHeaders(response, request.headers.get('origin') || '');
    return response;
  }
}

// Handle CORS preflight
export async function OPTIONS(request: NextRequest) {
  let response = new NextResponse(null, { status: 204 });
  response = applyCorsHeaders(response, request.headers.get('origin') || '');
  return response;
}
