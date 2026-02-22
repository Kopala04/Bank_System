// CORS and security middleware for multi-user ngrok access
// Supports external users, ngrok tunnels, and secure session handling

import { NextRequest, NextResponse } from 'next/server';

// Get allowed origins from environment
function getAllowedOrigins(): string[] {
  const corsOrigins = process.env.CORS_ORIGINS || 'http://localhost:3000';
  return corsOrigins.split(',').map((origin) => origin.trim());
}

// Check if origin is allowed
function isOriginAllowed(origin: string | null): boolean {
  if (!origin) return false;
  
  const allowedOrigins = getAllowedOrigins();
  
  // Allow exact matches
  if (allowedOrigins.includes(origin)) return true;
  
  // Allow ngrok tunnels (https://*.ngrok.io)
  if (origin.includes('.ngrok.io')) return true;
  
  // Allow localhost variants
  if (origin.includes('localhost') || origin.includes('127.0.0.1')) {
    return true;
  }
  
  return false;
}

// Main CORS handler
export function corsHeaders(request: NextRequest): NextResponse {
  const origin = request.headers.get('origin') || '';
  const isAllowed = isOriginAllowed(origin);
  
  if (isAllowed) {
    return new NextResponse(null, {
      status: 200,
      headers: {
        'Access-Control-Allow-Origin': origin,
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS, PATCH',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With, Accept',
        'Access-Control-Allow-Credentials': process.env.CORS_ALLOW_CREDENTIALS === 'true' ? 'true' : 'false',
        'Access-Control-Max-Age': '86400', // 24 hours
      },
    });
  }
  
  return new NextResponse('Forbidden', {
    status: 403,
    headers: { 'Content-Type': 'text/plain' },
  });
}

// Apply CORS headers to response
export function applyCorsHeaders(response: NextResponse, origin: string): NextResponse {
  const isAllowed = isOriginAllowed(origin);
  
  if (isAllowed) {
    response.headers.set('Access-Control-Allow-Origin', origin);
    response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS, PATCH');
    response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With, Accept');
    response.headers.set(
      'Access-Control-Allow-Credentials',
      process.env.CORS_ALLOW_CREDENTIALS === 'true' ? 'true' : 'false'
    );
    response.headers.set('Access-Control-Max-Age', '86400');
  }
  
  return response;
}

// Security headers for production and ngrok
export function securityHeaders(response: NextResponse): NextResponse {
  if (process.env.ENABLE_SECURITY_HEADERS === 'true') {
    // Prevent clickjacking
    response.headers.set('X-Frame-Options', 'SAMEORIGIN');
    
    // Prevent MIME type sniffing
    response.headers.set('X-Content-Type-Options', 'nosniff');
    
    // Enable XSS protection
    response.headers.set('X-XSS-Protection', '1; mode=block');
    
    // Referrer policy
    response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
    
    // HSTS (HTTPS only)
    if (process.env.NODE_ENV === 'production') {
      const hstsMaxAge = process.env.HSTS_MAX_AGE || '31536000';
      response.headers.set('Strict-Transport-Security', `max-age=${hstsMaxAge}; includeSubDomains`);
    }
    
    // CSP Header (permissive for development)
    if (process.env.CSP_ENABLED === 'true') {
      const csp = `
        default-src 'self';
        script-src 'self' 'unsafe-inline' 'unsafe-eval';
        style-src 'self' 'unsafe-inline';
        img-src 'self' data: https:;
        font-src 'self';
        connect-src 'self' https: wss: ws:;
        frame-ancestors 'self';
      `.replace(/\n/g, ' ').replace(/\s+/g, ' ');
      response.headers.set('Content-Security-Policy', csp);
    }
  }
  
  return response;
}

// Rate limiting helper (simple in-memory implementation)
const rateLimitStore = new Map<string, number[]>();

export function checkRateLimit(identifier: string): boolean {
  if (process.env.RATE_LIMITING_ENABLED !== 'true') {
    return true; // No rate limiting
  }
  
  const limit = parseInt(process.env.RATE_LIMIT_REQUESTS_PER_MINUTE || '60', 10);
  const windowMs = (parseInt(process.env.RATE_LIMIT_WINDOW_MINUTES || '1', 10)) * 60 * 1000;
  
  const now = Date.now();
  const requests = rateLimitStore.get(identifier) || [];
  
  // Remove old requests outside the window
  const recentRequests = requests.filter((timestamp) => now - timestamp < windowMs);
  
  if (recentRequests.length >= limit) {
    return false; // Rate limit exceeded
  }
  
  // Add current request
  recentRequests.push(now);
  rateLimitStore.set(identifier, recentRequests);
  
  return true; // Request allowed
}

// Get client IP for rate limiting
export function getClientIp(request: NextRequest): string {
  const forwardedFor = request.headers.get('x-forwarded-for');
  const realIp = request.headers.get('x-real-ip');
  
  if (forwardedFor) {
    return forwardedFor.split(',')[0].trim();
  }
  
  if (realIp) {
    return realIp;
  }
  
  // Fallback (may not work in all environments)
  return 'unknown';
}

export default {
  corsHeaders,
  applyCorsHeaders,
  securityHeaders,
  checkRateLimit,
  getClientIp,
};
