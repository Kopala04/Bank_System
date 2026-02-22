// POST /api/transactions/transfer
// Transfer funds between accounts

import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';
import type { TransferRequest, ApiResponse } from '@/types';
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

    const body: TransferRequest = await request.json();
    const { fromAccountId, toAccountId, amount, description } = body;

    // Validation
    if (!fromAccountId || !toAccountId || !amount) {
      return NextResponse.json<ApiResponse>({
        success: false,
        error: 'From account, to account, and amount are required',
      }, { status: 400 });
    }

    if (fromAccountId === toAccountId) {
      return NextResponse.json<ApiResponse>({
        success: false,
        error: 'Cannot transfer to the same account',
      }, { status: 400 });
    }

    if (amount <= 0) {
      return NextResponse.json<ApiResponse>({
        success: false,
        error: 'Amount must be greater than zero',
      }, { status: 400 });
    }

    // Get both accounts
    const [fromAccount, toAccount] = await Promise.all([
      prisma.account.findUnique({ where: { id: fromAccountId } }),
      prisma.account.findUnique({ where: { id: toAccountId } }),
    ]);

    if (!fromAccount || !toAccount) {
      return NextResponse.json<ApiResponse>({
        success: false,
        error: 'One or both accounts not found',
      }, { status: 404 });
    }

    // Verify ownership of source account
    if (fromAccount.userId !== user.id) {
      return NextResponse.json<ApiResponse>({
        success: false,
        error: 'Unauthorized access to source account',
      }, { status: 403 });
    }

    if (!fromAccount.isActive || !toAccount.isActive) {
      return NextResponse.json<ApiResponse>({
        success: false,
        error: 'One or both accounts are inactive',
      }, { status: 400 });
    }

    // Check sufficient funds
    if (fromAccount.balance < amount) {
      return NextResponse.json<ApiResponse>({
        success: false,
        error: 'Insufficient funds in source account',
      }, { status: 400 });
    }

    // Perform transfer in an atomic transaction
    const result = await prisma.$transaction(async (tx) => {
      const fromBalanceBefore = fromAccount.balance;
      const fromBalanceAfter = fromBalanceBefore - amount;
      const toBalanceBefore = toAccount.balance;
      const toBalanceAfter = toBalanceBefore + amount;

      // Update both accounts
      const [updatedFromAccount, updatedToAccount] = await Promise.all([
        tx.account.update({
          where: { id: fromAccountId },
          data: { balance: fromBalanceAfter },
        }),
        tx.account.update({
          where: { id: toAccountId },
          data: { balance: toBalanceAfter },
        }),
      ]);

      // Create transaction record
      const reference = `TRF-${uuidv4().substring(0, 8).toUpperCase()}`;
      const transaction = await tx.transaction.create({
        data: {
          fromAccountId,
          toAccountId,
          type: 'transfer',
          amount,
          balanceBefore: fromBalanceBefore,
          balanceAfter: fromBalanceAfter,
          description: description || 'Transfer',
          reference,
          status: 'completed',
        },
        include: {
          fromAccount: {
            select: { accountNumber: true, accountName: true },
          },
          toAccount: {
            select: { accountNumber: true, accountName: true },
          },
        },
      });

      return {
        fromAccount: updatedFromAccount,
        toAccount: updatedToAccount,
        transaction,
      };
    });

    return NextResponse.json<ApiResponse>({
      success: true,
      data: result,
      message: `Successfully transferred $${amount.toFixed(2)}`,
    });

  } catch (error) {
    console.error('Transfer error:', error);
    return NextResponse.json<ApiResponse>({
      success: false,
      error: 'Internal server error',
    }, { status: 500 });
  }
}
