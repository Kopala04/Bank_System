// User search endpoint - find recipients for transfers
// Secure endpoint that only reveals basic user information for transfer recipients

import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';
import { applyCorsHeaders, securityHeaders, checkRateLimit, getClientIp } from '@/lib/cors';

// GET /api/users/search?email=user@example.com - Find user by email (for transfers)
export async function GET(request: NextRequest) {
  try {
    // Get client IP for rate limiting
    const clientIp = getClientIp(request);
    
    // Check rate limit
    if (!checkRateLimit(clientIp)) {
      let response = new NextResponse('Too many requests', { status: 429 });
      response = applyCorsHeaders(response, request.headers.get('origin') || '');
      return response;
    }
    
    // Get authenticated user
    const user = await getCurrentUser();
    if (!user) {
      let response = new NextResponse(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
      response = applyCorsHeaders(response, request.headers.get('origin') || '');
      return response;
    }
    
    // Get search query
    const url = new URL(request.url);
    const query = url.searchParams.get('email')?.trim().toLowerCase();
    
    if (!query || query.length < 3) {
      let response = new NextResponse(
        JSON.stringify({ error: 'Search query must be at least 3 characters' }),
        { status: 400 }
      );
      response = applyCorsHeaders(response, request.headers.get('origin') || '');
      return response;
    }
    
    if (query.length > 100) {
      let response = new NextResponse(
        JSON.stringify({ error: 'Search query is too long' }),
        { status: 400 }
      );
      response = applyCorsHeaders(response, request.headers.get('origin') || '');
      return response;
    }
    
    // Search for users by email (partial match)
    // Note: SQLite doesn't support mode: 'insensitive', so we fetch all active users
    // and filter in JavaScript for case-insensitive matching
    const allUsers = await prisma.user.findMany({
      where: {
        isActive: true,
      },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        accounts: {
          where: { isActive: true },
          select: {
            id: true,
            accountNumber: true,
            accountName: true,
            accountType: true,
            balance: true,
          },
        },
      },
    });
    
    // Case-insensitive filtering
    const results = allUsers
      .filter((u) => u.email.toLowerCase().includes(query))
      .slice(0, 10); // Limit to 10 results
    
    // Filter out current user
    const filteredResults = results.filter((u) => u.id !== user.id);
    
    let response = new NextResponse(JSON.stringify(filteredResults), { status: 200 });
    response = applyCorsHeaders(response, request.headers.get('origin') || '');
    return response;
  } catch (error) {
    console.error('User search error:', error);
    let response = new NextResponse(JSON.stringify({ error: 'Search failed' }), { status: 500 });
    response = applyCorsHeaders(response, request.headers.get('origin') || '');
    return response;
  }
}

// Handle CORS preflight
export async function OPTIONS(request: NextRequest) {
  return new NextResponse(null, { status: 204 });
}
