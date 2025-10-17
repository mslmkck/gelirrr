# Supabase Migration Guide

This document outlines the steps needed to complete the migration from Prisma/SQLite to Supabase.

## Current Status

✅ **Completed:**
- Supabase client configuration
- Migration of all service files to use Supabase instead of Prisma
- Update of all API routes to use new Supabase services
- Environment variable setup
- README documentation update

⚠️ **Pending:**
- Actual Supabase project setup with correct API keys
- Database table creation
- Testing of data operations (CRUD)

## Steps to Complete Migration

### 1. Supabase Project Setup

1. Create a new project in Supabase dashboard
2. Get your project URL and API keys:
   - Project URL (e.g., `https://your-project.supabase.co`)
   - Anonymous key (for client-side operations)
   - Service role key (for server-side operations)

### 2. Update Environment Variables

Update your `.env` file with the actual keys:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

### 3. Create Database Tables

Run the following SQL commands in the Supabase SQL editor:

```sql
-- Gelirler tablosu
CREATE TABLE incomes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  amount DECIMAL NOT NULL,
  category VARCHAR(255) NOT NULL,
  source VARCHAR(255) NOT NULL,
  date DATE NOT NULL,
  isRecurring BOOLEAN DEFAULT false,
  recurringFrequency VARCHAR(50),
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Giderler tablosu
CREATE TABLE expenses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  amount DECIMAL NOT NULL,
  category VARCHAR(255) NOT NULL,
  subcategory VARCHAR(255),
  paymentMethod VARCHAR(255) NOT NULL,
  date DATE NOT NULL,
  isRecurring BOOLEAN DEFAULT false,
  recurringFrequency VARCHAR(50),
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Faturalar tablosu
CREATE TABLE invoices (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  type VARCHAR(255) NOT NULL,
  amount DECIMAL NOT NULL,
  dueDate DATE NOT NULL,
  status VARCHAR(50) NOT NULL,
  period VARCHAR(255) NOT NULL,
  provider VARCHAR(255) NOT NULL,
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Krediler tablosu
CREATE TABLE credits (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  type VARCHAR(255) NOT NULL,
  principal DECIMAL NOT NULL,
  interestRate DECIMAL NOT NULL,
  monthlyPayment DECIMAL NOT NULL,
  remainingBalance DECIMAL NOT NULL,
  startDate DATE NOT NULL,
  endDate DATE NOT NULL,
  lender VARCHAR(255) NOT NULL,
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Ödemeler tablosu
CREATE TABLE payments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  relatedType VARCHAR(50) NOT NULL,
  relatedId UUID NOT NULL,
  amount DECIMAL NOT NULL,
  dueDate DATE NOT NULL,
  paidDate DATE,
  status VARCHAR(50) NOT NULL,
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Kategoriler tablosu
CREATE TABLE categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  type VARCHAR(50) NOT NULL,
  icon VARCHAR(255),
  color VARCHAR(50),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### 4. Test Data Operations

After setting up the database, test all CRUD operations:

1. Start the development server: `npm run dev`
2. Visit the application in your browser
3. Test creating, reading, updating, and deleting records for each entity:
   - Incomes
   - Expenses
   - Invoices
   - Credits
   - Payments
   - Categories

### 5. Verify Analytics

Ensure that all analytics functions work correctly:
- Overview data
- Trend analysis
- Category-based expense data
- Cash flow data

## Troubleshooting

### Common Issues

1. **Authentication Errors**: Verify that your API keys are correct and have the proper permissions.

2. **Network Errors**: Ensure that your Supabase project is not blocked by firewall or network restrictions.

3. **Table Not Found**: Make sure all tables are created with the exact schema provided above.

4. **Type Mismatches**: Check that the data types in your TypeScript interfaces match the database schema.

### Testing Supabase Connection

You can test the Supabase connection using the test endpoint:

```bash
curl http://localhost:3000/api/test-supabase
```

## Rollback Plan

If you need to rollback to the Prisma/SQLite version:

1. Restore the original service files
2. Restore the original API routes
3. Restore the Prisma configuration
4. Restore the original database files

## Next Steps

1. Complete the Supabase setup with actual credentials
2. Test all functionality thoroughly
3. Deploy to production
4. Monitor for any issues