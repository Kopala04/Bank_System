// POST /api/transactions/withdrawal
// Withdraw funds from an account

import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';
import type { WithdrawalRequest, ApiResponse } from '@/types';
import { v4 as uuidv4 } from 'uuid';

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json<ApiResponse>({
        success: false,
        error: 'Unauthorized',
      }, { status: 401 });
    }

    const body: WithdrawalRequest = await request.json();
    const { accountId, amount, description } = body;

    // Validation
    if (!accountId || !amount) {
      return NextResponse.json<ApiResponse>({
        success: false,
        error: 'Account ID and amount are required',
      }, { status: 400 });
    }

    if (amount <= 0) {
      return NextResponse.json<ApiResponse>({
        success: false,
        error: 'Amount must be greater than zero',
      }, { status: 400 });
    }

    // Get account and verify ownership
    const account = await prisma.account.findUnique({
      where: { id: accountId },
    });

    if (!account) {
      return NextResponse.json<ApiResponse>({
        success: false,
        error: 'Account not found',
      }, { status: 404 });
    }

    if (account.userId !== user.id) {
      return NextResponse.json<ApiResponse>({
        success: false,
        error: 'Unauthorized access to account',
      }, { status: 403 });
    }

    if (!account.isActive) {
      return NextResponse.json<ApiResponse>({
        success: false,
        error: 'Account is inactive',
      }, { status: 400 });
    }

    // Check sufficient funds
    if (account.balance < amount) {
      return NextResponse.json<ApiResponse>({
        success: false,
        error: 'Insufficient funds',
      }, { status: 400 });
    }

    // Perform withdrawal in a transaction
    const result = await prisma.$transaction(async (tx) => {
      const balanceBefore = account.balance;
      const balanceAfter = balanceBefore - amount;

      // Update account balance
      const updatedAccount = await tx.account.update({
        where: { id: accountId },
        data: { balance: balanceAfter },
      });

      // Create transaction record
      const transaction = await tx.transaction.create({
        data: {
          fromAccountId: accountId,
          type: 'withdrawal',
          amount,
          balanceBefore,
          balanceAfter,
          description: description || 'Withdrawal',
          reference: `WTH-${uuidv4().substring(0, 8).toUpperCase()}`,
          status: 'completed',
        },
      });

      return { account: updatedAccount, transaction };
    });

    return NextResponse.json<ApiResponse>({
      success: true,
      data: result,
      message: `Successfully withdrew $${amount.toFixed(2)}`,
    });

  } catch (error) {
    console.error('Withdrawal error:', error);
    return NextResponse.json<ApiResponse>({
      success: false,
      error: 'Internal server error',
    }, { status: 500 });
  }
}
