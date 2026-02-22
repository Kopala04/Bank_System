// User registration utility with multi-user support for ngrok
// Creates users with default accounts and enables simultaneous sessions

import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';
import prisma from './prisma';

export interface RegistrationData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone?: string;
}

export interface RegisterResponse {
  success: boolean;
  userId?: string;
  accountId?: string;
  message?: string;
  error?: string;
}

// Validate registration data
export function validateRegistration(data: RegistrationData): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  
  // Validate name
  if (!data.firstName || data.firstName.trim().length < 2) {
    errors.push('First name must be at least 2 characters');
  }
  if (!data.lastName || data.lastName.trim().length < 2) {
    errors.push('Last name must be at least 2 characters');
  }
  
  // Validate email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email || !emailRegex.test(data.email)) {
    errors.push('Please provide a valid email address');
  }
  
  // Validate password
  if (!data.password || data.password.length < 8) {
    errors.push('Password must be at least 8 characters');
  }
  if (!/[A-Z]/.test(data.password)) {
    errors.push('Password must contain at least one uppercase letter');
  }
  if (!/[a-z]/.test(data.password)) {
    errors.push('Password must contain at least one lowercase letter');
  }
  if (!/[0-9]/.test(data.password)) {
    errors.push('Password must contain at least one number');
  }
  
  return {
    valid: errors.length === 0,
    errors,
  };
}

// Hash password with bcryptjs (12 rounds for security)
async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(12);
  return bcrypt.hash(password, salt);
}

// Generate unique account number
function generateAccountNumber(): string {
  const prefix = '4000'; // Bank routing prefix
  const random = Math.floor(Math.random() * 1000000000000).toString().padStart(12, '0');
  return prefix + random;
}

// Register new user with default checking account (for multi-user ngrok support)
export async function registerUser(data: RegistrationData): Promise<RegisterResponse> {
  try {
    // Validate input
    const validation = validateRegistration(data);
    if (!validation.valid) {
      return {
        success: false,
        error: validation.errors.join('; '),
      };
    }
    
    // Check if email already exists
    const existingUser = await prisma.user.findUnique({
      where: { email: data.email.toLowerCase() },
    });
    
    if (existingUser) {
      return {
        success: false,
        error: 'An account with this email already exists',
      };
    }
    
    // Hash password
    const hashedPassword = await hashPassword(data.password);
    
    // Create user and default checking account in a transaction
    const result = await prisma.$transaction(async (tx) => {
      // Create user
      const user = await tx.user.create({
        data: {
          id: uuidv4(),
          email: data.email.toLowerCase(),
          password: hashedPassword,
          firstName: data.firstName.trim(),
          lastName: data.lastName.trim(),
          phone: data.phone?.trim(),
          isActive: true,
          isAdmin: false,
        },
      });
      
      // Create default checking account with development mode balance
      const defaultBalance = process.env.DEV_MODE === 'true' 
        ? parseFloat(process.env.DEV_DEFAULT_ACCOUNT_BALANCE || '10000')
        : 0;
      
      const account = await tx.account.create({
        data: {
          id: uuidv4(),
          userId: user.id,
          accountNumber: generateAccountNumber(),
          accountType: 'checking',
          accountName: `${user.firstName}'s Checking Account`,
          balance: defaultBalance,
          currency: 'USD',
          isActive: true,
        },
      });
      
      // Log registration transaction in development mode
      if (process.env.LOG_TRANSACTIONS === 'true') {
        console.log(`[REGISTRATION] New user registered: ${user.email}, Account: ${account.accountNumber}, Balance: $${defaultBalance}`);
      }
      
      return { user, account };
    });
    
    return {
      success: true,
      userId: result.user.id,
      accountId: result.account.id,
      message: `Welcome ${result.user.firstName}! Your checking account has been created with a starting balance of $${parseFloat(process.env.DEV_DEFAULT_ACCOUNT_BALANCE || '10000').toFixed(2)}.`,
    };
  } catch (error) {
    console.error('Registration error:', error);
    return {
      success: false,
      error: 'An error occurred during registration. Please try again.',
    };
  }
}

// Get user by ID (for session validation)
export async function getUserById(userId: string) {
  try {
    return await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        phone: true,
        isActive: true,
        isAdmin: true,
        createdAt: true,
      },
    });
  } catch (error) {
    console.error('Error fetching user:', error);
    return null;
  }
}

// Get user by email (for login validation)
export async function getUserByEmail(email: string) {
  try {
    return await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        password: true,
        isActive: true,
        isAdmin: true,
      },
    });
  } catch (error) {
    console.error('Error fetching user by email:', error);
    return null;
  }
}

// Get user with accounts (for dashboard)
export async function getUserWithAccounts(userId: string) {
  try {
    return await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        phone: true,
        createdAt: true,
        accounts: {
          select: {
            id: true,
            accountNumber: true,
            accountType: true,
            accountName: true,
            balance: true,
            currency: true,
            isActive: true,
            createdAt: true,
          },
          where: { isActive: true },
        },
      },
    });
  } catch (error) {
    console.error('Error fetching user with accounts:', error);
    return null;
  }
}

export default {
  validateRegistration,
  registerUser,
  getUserById,
  getUserByEmail,
  getUserWithAccounts,
};
