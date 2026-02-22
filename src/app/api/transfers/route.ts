// Inter-user transfer endpoint
// Enables secure transfers between users with atomic transactions

import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';
import { applyCorsHeaders, securityHeaders, checkRateLimit, getClientIp } from '@/lib/cors';

interface TransferRequest {
  fromAccountId: string;
  recipientEmail: string;
  toAccountId?: string; // If provided, direct account-to-account transfer
  amount: number;
  description?: string;
}

// POST /api/transfers - Create a new transfer between users
export async function POST(request: NextRequest) {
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
    
    // Parse request body
    const body: TransferRequest = await request.json();
    const { fromAccountId, recipientEmail, toAccountId, amount, description } = body;
    
    // Validation
    const validationErrors: string[] = [];
    
    if (!fromAccountId) validationErrors.push('From account is required');
    if (!recipientEmail) validationErrors.push('Recipient email is required');
    if (!amount || amount <= 0) validationErrors.push('Amount must be greater than 0');
    if (amount > 999999999) validationErrors.push('Amount exceeds maximum limit');
    
    if (validationErrors.length > 0) {
      let response = new NextResponse(
        JSON.stringify({ error: validationErrors.join(', ') }),
        { status: 400 }
      );
      response = applyCorsHeaders(response, request.headers.get('origin') || '');
      return response;
    }
    
    // Atomic transaction for safe concurrent transfers
    const result = await prisma.$transaction(async (tx) => {
      // Verify sender owns the from account
      const fromAccount = await tx.account.findUnique({
        where: { id: fromAccountId },
        include: { user: true },
      });
      
      if (!fromAccount) {
        throw new Error('From account not found');
      }
      
      if (fromAccount.userId !== user.id) {
        throw new Error('You do not own this account');
      }
      
      if (!fromAccount.isActive) {
        throw new Error('From account is not active');
      }
      
      // Verify sufficient balance
      if (fromAccount.balance < amount) {
        throw new Error(`Insufficient funds. Available: $${fromAccount.balance.toFixed(2)}`);
      }
      
      // Find recipient by email
      const recipient = await tx.user.findUnique({
        where: { email: recipientEmail.toLowerCase() },
      });
      
      if (!recipient) {
        throw new Error('Recipient email not found');
      }
      
      if (recipient.id === user.id) {
        throw new Error('Cannot transfer to yourself');
      }
      
      if (!recipient) {
        throw new Error('Recipient not found');
      }
      
      // Find recipient's account (use provided account or default to first active checking account)
      let recipientAccount = null;
      
      if (toAccountId) {
        // Use specified recipient account
        recipientAccount = await tx.account.findUnique({
          where: { id: toAccountId },
        });
        
        if (!recipientAccount) {
          throw new Error('Recipient account not found');
        }
        
        if (recipientAccount.userId !== recipient.id) {
          throw new Error('Recipient does not own this account');
        }
      } else {
        // Default to recipient's first active account
        recipientAccount = await tx.account.findFirst({
          where: {
            userId: recipient.id,
            isActive: true,
          },
        });
      }
      
      if (!recipientAccount) {
        throw new Error('Recipient has no active accounts');
      }
      
      if (!recipientAccount.isActive) {
        throw new Error('Recipient account is not active');
      }
      
      // Generate transaction reference
      const txRef = `TXN-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
      
      // Deduct from sender's account
      const updatedFromAccount = await tx.account.update({
        where: { id: fromAccountId },
        data: {
          balance: fromAccount.balance - amount,
        },
      });
      
      // Add to recipient's account
      const updatedToAccount = await tx.account.update({
        where: { id: recipientAccount.id },
        data: {
          balance: recipientAccount.balance + amount,
        },
      });
      
      // Create transaction record (FROM)
      const fromTransaction = await tx.transaction.create({
        data: {
          id: `${txRef}-FROM`,
          fromAccountId: fromAccountId,
          toAccountId: recipientAccount.id,
          type: 'transfer',
          amount: amount,
          balanceBefore: fromAccount.balance,
          balanceAfter: updatedFromAccount.balance,
          description: description || `Transfer to ${recipient.firstName} ${recipient.lastName}`,
          reference: txRef,
          status: 'completed',
        },
      });
      
      // Create transaction record (TO)
      const toTransaction = await tx.transaction.create({
        data: {
          id: `${txRef}-TO`,
          fromAccountId: fromAccountId,
          toAccountId: recipientAccount.id,
          type: 'transfer',
          amount: amount,
          balanceBefore: recipientAccount.balance,
          balanceAfter: updatedToAccount.balance,
          description: description || `Transfer from ${user.firstName} ${user.lastName}`,
          reference: txRef,
          status: 'completed',
        },
      });
      
      // Log transfer
      if (process.env.LOG_TRANSACTIONS === 'true') {
        console.log(
          `[TRANSFER] ${user.email} → ${recipientEmail}: $${amount.toFixed(2)} (Ref: ${txRef})`
        );
      }
      
      return {
        success: true,
        transactionReference: txRef,
        fromAccount: updatedFromAccount,
        toAccount: updatedToAccount,
        senderTransaction: fromTransaction,
        recipientTransaction: toTransaction,
        message: `Successfully transferred $${amount.toFixed(2)} to ${recipient.firstName} ${recipient.lastName}`,
      };
    });
    
    let response = new NextResponse(JSON.stringify(result), { status: 201 });
    response = applyCorsHeaders(response, request.headers.get('origin') || '');
    response = securityHeaders(response);
    return response;
  } catch (error: any) {
    console.error('Transfer error:', error);
    
    let errorMessage = 'Transfer failed';
    let statusCode = 500;
    
    if (error.message.includes('Insufficient funds')) {
      errorMessage = error.message;
      statusCode = 400;
    } else if (error.message.includes('not found')) {
      errorMessage = error.message;
      statusCode = 404;
    } else if (error.message.includes('not own')) {
      errorMessage = error.message;
      statusCode = 403;
    } else if (error.message.includes('not active')) {
      errorMessage = error.message;
      statusCode = 400;
    }
    
    let response = new NextResponse(JSON.stringify({ error: errorMessage }), { status: statusCode });
    response = applyCorsHeaders(response, request.headers.get('origin') || '');
    return response;
  }
}

// GET /api/transfers - Get transfer history for user
export async function GET(request: NextRequest) {
  try {
    // Get authenticated user
    const user = await getCurrentUser();
    if (!user) {
      let response = new NextResponse(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
      response = applyCorsHeaders(response, request.headers.get('origin') || '');
      return response;
    }
    
    // Get user's accounts
    const accounts = await prisma.account.findMany({
      where: { userId: user.id },
      select: { id: true },
    });
    
    const accountIds = accounts.map((a) => a.id);
    
    // Get transfer history (all transactions where user is sender or recipient)
    const transfers = await prisma.transaction.findMany({
      where: {
        OR: [
          { fromAccountId: { in: accountIds } },
          { toAccountId: { in: accountIds } },
        ],
        type: 'transfer',
      },
      include: {
        fromAccount: {
          include: { user: { select: { firstName: true, lastName: true, email: true } } },
        },
        toAccount: {
          include: { user: { select: { firstName: true, lastName: true, email: true } } },
        },
      },
      orderBy: { createdAt: 'desc' },
      take: 50, // Last 50 transfers
    });
    
    let response = new NextResponse(JSON.stringify(transfers), { status: 200 });
    response = applyCorsHeaders(response, request.headers.get('origin') || '');
    return response;
  } catch (error) {
    console.error('Transfer history error:', error);
    let response = new NextResponse(JSON.stringify({ error: 'Failed to fetch transfer history' }), {
      status: 500,
    });
    response = applyCorsHeaders(response, request.headers.get('origin') || '');
    return response;
  }
}

// Handle CORS preflight
export async function OPTIONS(request: NextRequest) {
  return new NextResponse(null, { status: 204 });
}
