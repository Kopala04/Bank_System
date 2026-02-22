// Global middleware for CORS, security headers, and rate limiting
// Applied to all API routes for ngrok and external access support

import { NextRequest, NextResponse } from 'next/server';
import { applyCorsHeaders, securityHeaders, checkRateLimit, getClientIp } from './src/lib/cors';

export function middleware(request: NextRequest) {
  // Check if this is an API route
  if (request.nextUrl.pathname.startsWith('/api/')) {
    // Get client IP for rate limiting
    const clientIp = getClientIp(request);
    
    // Check rate limit
    if (!checkRateLimit(clientIp)) {
      const response = new NextResponse('Too many requests', { status: 429 });
      return applyCorsHeaders(response, request.headers.get('origin') || '');
    }
    
    // Handle OPTIONS (CORS preflight)
    if (request.method === 'OPTIONS') {
      const response = new NextResponse(null, { status: 204 });
      return applyCorsHeaders(response, request.headers.get('origin') || '');
    }
  }
  
  // Continue to next middleware/handler
  return NextResponse.next();
}

// Configure which paths should use this middleware
export const config = {
  matcher: ['/api/:path*'],
};
