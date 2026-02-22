// POST /api/transactions/deposit
// Deposit funds into an account

import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';
import type { DepositRequest, ApiResponse } from '@/types';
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

    const body: DepositRequest = await request.json();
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

    if (amount > 1000000) {
      return NextResponse.json<ApiResponse>({
        success: false,
        error: 'Amount exceeds maximum deposit limit',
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

    // Perform deposit in a transaction
    const result = await prisma.$transaction(async (tx) => {
      const balanceBefore = account.balance;
      const balanceAfter = balanceBefore + amount;

      // Update account balance
      const updatedAccount = await tx.account.update({
        where: { id: accountId },
        data: { balance: balanceAfter },
      });

      // Create transaction record
      const transaction = await tx.transaction.create({
        data: {
          toAccountId: accountId,
          type: 'deposit',
          amount,
          balanceBefore,
          balanceAfter,
          description: description || 'Deposit',
          reference: `DEP-${uuidv4().substring(0, 8).toUpperCase()}`,
          status: 'completed',
        },
      });

      return { account: updatedAccount, transaction };
    });

    return NextResponse.json<ApiResponse>({
      success: true,
      data: result,
      message: `Successfully deposited $${amount.toFixed(2)}`,
    });

  } catch (error) {
    console.error('Deposit error:', error);
    return NextResponse.json<ApiResponse>({
      success: false,
      error: 'Internal server error',
    }, { status: 500 });
  }
}
