# 🌐 Multi-User Development Environment Setup Guide

**For Aurelia Bank with ngrok Public Tunnel**

This guide explains how to set up the banking application for local development with ngrok, allowing multiple external users (friends) to securely access and test the system simultaneously.

---

## 📋 Quick Start (5 minutes)

### Prerequisites
- Node.js 18+ installed
- npm or yarn
- ngrok account (free or paid) - https://ngrok.com
- Git (optional, for cloning)

### 1. Install Dependencies
```bash
cd /Users/kopala04/Desktop/bank_system
npm install
```

### 2. Setup Database
```bash
# Create database schema and migrations
npx prisma migrate reset --force

# Verify database created
ls -la dev.db
```

### 3. Start Development Server
```bash
npm run dev
# Server runs on http://localhost:3000
```

### 4. Install ngrok
```bash
# Download and install
brew install ngrok  # On macOS with Homebrew

# Or visit https://ngrok.com/download for other OS
```

### 5. Start ngrok Tunnel
```bash
# In a new terminal, expose localhost:3000 to the internet
ngrok http 3000

# Output will show:
# Forwarding                    https://xxxx-xx-xxx-xxx-x.ngrok.io -> http://localhost:3000
# Copy the HTTPS URL
```

### 6. Share Public URL
```
Send this to your friends:
https://xxxx-xx-xxx-xxx-x.ngrok.io

They can now register accounts and transfer money between each other!
```

---

## 🔧 Detailed Configuration

### Environment Variables (.env.local)

The `.env.local` file controls all settings:

```bash
# Database (SQLite for development)
DATABASE_URL="file:./dev.db"

# Authentication
JWT_SECRET="aurelia-bank-dev-secret-key-change-in-production-min-32-chars"
JWT_EXPIRES_IN="7d"

# Development Mode (auto-creates accounts with $10,000 starting balance)
DEV_MODE="true"
DEV_DEFAULT_ACCOUNT_BALANCE="10000"

# Server
PORT="3000"
NODE_ENV="development"
BASE_URL="http://localhost:3000"  # Update to ngrok URL when using ngrok

# CORS (Allow ngrok and localhost)
CORS_ORIGINS="http://localhost:3000,http://localhost:3001,http://localhost:8000"
CORS_ALLOW_CREDENTIALS="true"

# Logging
LOG_LEVEL="info"
LOG_TRANSACTIONS="true"  # Log all transfers for debugging

# Features
ENABLE_USER_TRANSFERS="true"
ENABLE_NOTIFICATIONS="true"

# Security
ENABLE_SECURITY_HEADERS="true"
RATE_LIMITING_ENABLED="true"
```

### Update BASE_URL for ngrok

When using ngrok, update `.env.local`:

```bash
# Replace with your actual ngrok URL
BASE_URL="https://xxxx-xx-xxx-xxx-x.ngrok.io"
CORS_ORIGINS="https://xxxx-xx-xxx-xxx-x.ngrok.io,http://localhost:3000"
```

---

## 👥 Multi-User Testing Workflow

### Scenario: Alice transfers $100 to Bob

#### Step 1: Alice (User 1) Registers
1. Open https://xxxx-xx-xxx-xxx-x.ngrok.io (from any device/browser)
2. Click **"Create Account"**
3. Fill form:
   - First Name: Alice
   - Last Name: Smith
   - Email: alice@example.com
   - Password: AlicePass123!
4. Click **"Create Account"**
5. System auto-creates checking account with $10,000
6. Log in with alice@example.com / AlicePass123!

#### Step 2: Bob (User 2) Registers (Different Device/Browser)
1. Open the SAME ngrok URL in different browser/incognito
2. Create account:
   - First Name: Bob
   - Last Name: Johnson
   - Email: bob@example.com
   - Password: BobPass123!
3. Gets checking account with $10,000

#### Step 3: Alice Sends Money to Bob
1. On Alice's dashboard, click **"Transfer"**
2. Search for: bob@example.com
3. Select Bob's account
4. Enter amount: $100
5. Click **"Transfer"**
6. Success! Alice's balance: $9,900 → Transaction logged

#### Step 4: Bob Receives Money
1. On Bob's dashboard, balance auto-updates to $10,100
2. Bob sees incoming transfer in transaction history
3. Bob can now transfer to Alice or other users

---

## 🔐 Security Features Enabled

✅ **Per-User Sessions**
- Each user gets unique JWT token
- HttpOnly cookies prevent XSS
- Sessions persist across page refreshes
- Concurrent logins supported for multiple users

✅ **Atomic Transfers**
- Database transactions ensure money never disappears
- Race condition prevention with database locks
- Balances always correct even during concurrent transfers

✅ **Input Validation**
- Email format validation
- Password strength requirements (8+ chars, uppercase, lowercase, numbers)
- Amount validation (no negative values)
- Recipient existence verification

✅ **Rate Limiting**
- 60 requests per minute per IP
- Protects against brute force attacks
- Scales well for ngrok public access

✅ **CORS Security**
- Only allowed origins can access API
- Credentials checked per request
- ngrok URLs automatically whitelisted

---

## 🚀 Running ngrok Properly

### Option 1: Free ngrok (Recommended for Testing)
```bash
ngrok http 3000

# Connects immediately
# URL changes every time you restart
# Share new URL each session
```

### Option 2: ngrok with Auth Token (More Stable)
```bash
# Get auth token from https://dashboard.ngrok.com/auth/your-authtoken
ngrok config add-authtoken your-auth-token-here

# Now use reserved domains or longer tunnel durations
ngrok http 3000
```

### Option 3: Keep ngrok URL Stable (Pro Feature)
```bash
# If you have ngrok pro, reserve a domain
ngrok http 3000 --domain=mybank.ngrok.io

# Same URL every time you start!
```

---

## 📊 Testing Multi-User Scenarios

### Test 1: Concurrent Registrations
```
Person A and B open app simultaneously
Both fill registration forms
Both click submit within 1 second
Result: Both accounts created successfully ✓
```

### Test 2: Simultaneous Transfers
```
Alice sends $100 to Bob (click submit)
Bob sends $50 to Alice (click submit)
Both transfers process in <1 second
Result: Both complete, balances correct ✓
```

### Test 3: Insufficient Funds
```
Alice has $10,000
Alice tries to send $20,000
System shows: "Insufficient funds. Available: $10,000.00"
Balance unchanged ✓
```

### Test 4: Recipient Not Found
```
Alice searches for "unknown@example.com"
System shows: "No users found"
Transfer blocked ✓
```

### Test 5: Session Persistence
```
Alice logs in
Alice logs out
Alice logs back in
Alice sees her account with correct balance ✓
```

---

## 🐛 Troubleshooting

### Error: "Cannot GET /api/transfers"
**Problem**: CORS not configured  
**Solution**: Ensure `CORS_ORIGINS` includes your ngrok URL
```bash
# In .env.local:
CORS_ORIGINS="https://xxxx-xx-xxx-xxx-x.ngrok.io"
```

### Error: "Too many requests (429)"
**Problem**: Rate limit exceeded  
**Solution**: Either wait 1 minute or disable rate limiting
```bash
# In .env.local:
RATE_LIMITING_ENABLED="false"
```

### Error: "Recipient email not found"
**Problem**: Exact email matching is case-sensitive in database  
**Solution**: Users must use exact email (system auto-converts to lowercase on registration)
```
Register as: Bob@Example.com
Search as: bob@example.com ✓
```

### Error: "Transfer failed - Unauthorized"
**Problem**: User not logged in or session expired  
**Solution**: Log out and log back in
```bash
Cookies → Delete auth_token cookie
Or: Click "Logout" button
Re-login with credentials
```

### Database errors
**Problem**: Database corrupted or schema mismatched  
**Solution**: Reset database
```bash
npx prisma migrate reset --force
npm run dev
```

---

## 📱 Testing on Different Devices

### Scenario: Mobile and Desktop Concurrent Usage

#### Desktop (localhost:3000)
```
1. Alice opens http://localhost:3000
2. Alice registers and logs in
3. Alice's dashboard shows checking account
```

#### Mobile (ngrok URL)
```
1. Bob opens https://xxxx-xx-xxx-xxx-x.ngrok.io on phone
2. Bob registers and logs in
3. Bob sees same interface (responsive design)
```

#### Cross-Device Transfer
```
Desktop Alice sends $50 to Mobile Bob
Mobile Bob's balance updates in real-time
Both see transaction in history immediately
✓ Works seamlessly across devices!
```

---

## 📈 Scaling to More Users

### Adding 10+ Users

```bash
# Option 1: Manual Registration (Personal Testing)
- Each person registers at the ngrok URL
- Each gets $10,000 starting balance (in DEV_MODE)
- All can transfer to each other

# Option 2: Seed Script (Bulk Testing)
# Uncomment in .env.local:
# DEV_SEED_ACCOUNTS="alice@example.com,bob@example.com,carol@example.com"
# npx ts-node scripts/seed.ts
```

### Testing with Load

```bash
# Install load testing tool
npm install -D artillery

# Create test file: load-test.yml
# Run: artillery run load-test.yml
```

---

## 🔄 Development Workflow

### Making Changes

```bash
# 1. Edit code in src/
# Next.js watches for changes

# 2. Save file
# Turbopack recompiles automatically

# 3. Refresh browser
# Changes appear instantly (no restart needed!)

# 4. Test with friends on ngrok URL
# They see your changes immediately
```

### Common Development Tasks

#### Add a new transfer field
```typescript
// src/app/api/transfers/route.ts
// Add: const { description } = body;
// Update: description || 'Transfer'
```

#### Change starting balance
```bash
# .env.local
DEV_DEFAULT_ACCOUNT_BALANCE="50000"  # Changed from 10000
# Reset DB: npx prisma migrate reset --force
```

#### Adjust rate limiting
```bash
# .env.local
RATE_LIMIT_REQUESTS_PER_MINUTE="120"  # More requests allowed
```

---

## 🚢 When Ready for Real Deployment

### Switching from Development to Production

```bash
# 1. Update .env.local
NODE_ENV="production"
DEV_MODE="false"  # Disable demo accounts
DATABASE_URL="postgresql://user:pass@host:port/aurelia"  # Real DB

# 2. Build for production
npm run build
npm start  # Runs optimized production build

# 3. Use production URL
BASE_URL="https://aurelia.bank"

# 4. Update security settings
ENABLE_SECURITY_HEADERS="true"
CSP_ENABLED="true"
RATE_LIMITING_ENABLED="true"
```

---

## 📚 API Reference for External Integrations

### Register User
```bash
curl -X POST https://xxxx-xx-xxx-xxx-x.ngrok.io/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "password": "SecurePass123!"
  }'

# Response:
{
  "success": true,
  "userId": "uuid",
  "accountId": "uuid",
  "message": "Welcome John! Your account created with $10,000."
}
```

### Login User
```bash
curl -X POST https://xxxx-xx-xxx-xxx-x.ngrok.io/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePass123!"
  }' \
  -c cookies.txt

# Response:
{
  "success": true,
  "user": {
    "id": "uuid",
    "email": "john@example.com",
    "firstName": "John",
    "lastName": "Doe"
  }
}
```

### Transfer Money
```bash
curl -X POST https://xxxx-xx-xxx-xxx-x.ngrok.io/api/transfers \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -b cookies.txt \
  -d '{
    "fromAccountId": "account-uuid",
    "recipientEmail": "jane@example.com",
    "amount": 100,
    "description": "Payment for lunch"
  }'

# Response:
{
  "success": true,
  "transactionReference": "TXN-1707123456-ABC123XYZ",
  "message": "Successfully transferred $100.00 to Jane Doe"
}
```

### Search for Users (for transfers)
```bash
curl -X GET 'https://xxxx-xx-xxx-xxx-x.ngrok.io/api/users/search?email=jane' \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -b cookies.txt

# Response:
[
  {
    "id": "uuid",
    "email": "jane@example.com",
    "firstName": "Jane",
    "lastName": "Smith",
    "accounts": [
      {
        "id": "account-uuid",
        "accountNumber": "4000123456789012",
        "accountName": "Jane's Checking Account",
        "balance": 10000
      }
    ]
  }
]
```

---

## ✅ Verification Checklist

Before inviting friends to test:

- [ ] Database initialized: `npx prisma migrate reset --force`
- [ ] Dev server running: `npm run dev`
- [ ] ngrok tunnel active: `ngrok http 3000`
- [ ] Can register at ngrok URL
- [ ] Receiving $10,000 starting balance (DEV_MODE=true)
- [ ] Can log in with new account
- [ ] Can see dashboard with account info
- [ ] Can search for other users
- [ ] Can send transfer to other user
- [ ] Recipient receives transfer immediately
- [ ] Both users see transaction in history
- [ ] Refresh page keeps data persistent
- [ ] Multiple devices show same data

---

## 🎉 Success Indicators

You'll know it's working when:

1. ✅ Friends can access via public ngrok URL
2. ✅ Each friend gets unique session (no account mixups)
3. ✅ Transfers complete in <2 seconds
4. ✅ Balances update instantly across users
5. ✅ Transaction history shows all transfers
6. ✅ No errors in browser console
7. ✅ No errors in server logs
8. ✅ Rate limiting doesn't trigger during normal use
9. ✅ Logout properly clears sessions
10. ✅ Data persists across page refreshes

---

## 📞 Support & Resources

- **ngrok Docs**: https://ngrok.com/docs
- **Next.js Docs**: https://nextjs.org/docs
- **Prisma Docs**: https://www.prisma.io/docs
- **Project README**: [README.md](./README.md)
- **API Reference**: [QUICK_REFERENCE.md](./QUICK_REFERENCE.md)

---

**Happy Testing! 🚀**

Your Aurelia Bank development environment is ready for collaborative testing with multiple external users.

