// GET /api/transactions
// Get transaction history for user's accounts

import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';
import type { ApiResponse } from '@/types';

export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json<ApiResponse>({
        success: false,
        error: 'Unauthorized',
      }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const accountId = searchParams.get('accountId');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '50');
    const skip = (page - 1) * limit;

    // Get user's account IDs
    const userAccounts = await prisma.account.findMany({
      where: { userId: user.id },
      select: { id: true },
    });

    const accountIds = userAccounts.map((a) => a.id);

    // Build where clause
    const where = accountId
      ? {
          OR: [
            { fromAccountId: accountId },
            { toAccountId: accountId },
          ],
        }
      : {
          OR: [
            { fromAccountId: { in: accountIds } },
            { toAccountId: { in: accountIds } },
          ],
        };

    // Get transactions with pagination
    const [allTransactions, total] = await Promise.all([
      prisma.transaction.findMany({
        where,
        include: {
          fromAccount: {
            select: {
              id: true,
              accountNumber: true,
              accountName: true,
            },
          },
          toAccount: {
            select: {
              id: true,
              accountNumber: true,
              accountName: true,
            },
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
        skip,
        take: limit * 2, // Fetch more to account for duplicates
      }),
      prisma.transaction.count({ where }),
    ]);
    
    // Remove duplicates by grouping by reference and keeping only one per reference
    const seen = new Set<string>();
    const transactions = allTransactions.filter((tx) => {
      if (!tx.reference) return true; // Keep non-referenced transactions
      if (seen.has(tx.reference)) return false; // Skip duplicates
      seen.add(tx.reference);
      return true;
    }).slice(0, limit); // Limit to requested amount after deduplication

    return NextResponse.json<ApiResponse>({
      success: true,
      data: {
        transactions,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
        },
      },
    });
  } catch (error) {
    console.error('Get transactions error:', error);
    return NextResponse.json<ApiResponse>({
      success: false,
      error: 'Internal server error',
    }, { status: 500 });
  }
}
