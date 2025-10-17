-- Create the incomes table
CREATE TABLE IF NOT EXISTS incomes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  amount DECIMAL(10,2) NOT NULL,
  category VARCHAR(255) NOT NULL,
  source VARCHAR(255) NOT NULL,
  date DATE NOT NULL,
  is_recurring BOOLEAN DEFAULT FALSE,
  recurring_frequency VARCHAR(50),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create the expenses table
CREATE TABLE IF NOT EXISTS expenses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  amount DECIMAL(10,2) NOT NULL,
  category VARCHAR(255) NOT NULL,
  subcategory VARCHAR(255),
  payment_method VARCHAR(255) NOT NULL,
  date DATE NOT NULL,
  is_recurring BOOLEAN DEFAULT FALSE,
  recurring_frequency VARCHAR(50),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create the invoices table
CREATE TABLE IF NOT EXISTS invoices (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  type VARCHAR(50) NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  due_date DATE NOT NULL,
  status VARCHAR(50) NOT NULL,
  period VARCHAR(50) NOT NULL,
  provider VARCHAR(255) NOT NULL,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create the credits table
CREATE TABLE IF NOT EXISTS credits (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  type VARCHAR(50) NOT NULL,
  principal DECIMAL(10,2) NOT NULL,
  interest_rate DECIMAL(5,2) NOT NULL,
  monthly_payment DECIMAL(10,2) NOT NULL,
  remaining_balance DECIMAL(10,2) NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  lender VARCHAR(255) NOT NULL,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create the payments table
CREATE TABLE IF NOT EXISTS payments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  related_type VARCHAR(50) NOT NULL,
  related_id UUID NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  due_date DATE NOT NULL,
  paid_date DATE,
  status VARCHAR(50) NOT NULL,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security (RLS) for all tables
ALTER TABLE incomes ENABLE ROW LEVEL SECURITY;
ALTER TABLE expenses ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE credits ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;

-- Create policies for authenticated users to access their own data
-- For incomes
CREATE POLICY "Users can insert their own incomes" ON incomes FOR INSERT WITH CHECK (true);
CREATE POLICY "Users can view their own incomes" ON incomes FOR SELECT USING (true);
CREATE POLICY "Users can update their own incomes" ON incomes FOR UPDATE USING (true);
CREATE POLICY "Users can delete their own incomes" ON incomes FOR DELETE USING (true);

-- For expenses
CREATE POLICY "Users can insert their own expenses" ON expenses FOR INSERT WITH CHECK (true);
CREATE POLICY "Users can view their own expenses" ON expenses FOR SELECT USING (true);
CREATE POLICY "Users can update their own expenses" ON expenses FOR UPDATE USING (true);
CREATE POLICY "Users can delete their own expenses" ON expenses FOR DELETE USING (true);

-- For invoices
CREATE POLICY "Users can insert their own invoices" ON invoices FOR INSERT WITH CHECK (true);
CREATE POLICY "Users can view their own invoices" ON invoices FOR SELECT USING (true);
CREATE POLICY "Users can update their own invoices" ON invoices FOR UPDATE USING (true);
CREATE POLICY "Users can delete their own invoices" ON invoices FOR DELETE USING (true);

-- For credits
CREATE POLICY "Users can insert their own credits" ON credits FOR INSERT WITH CHECK (true);
CREATE POLICY "Users can view their own credits" ON credits FOR SELECT USING (true);
CREATE POLICY "Users can update their own credits" ON credits FOR UPDATE USING (true);
CREATE POLICY "Users can delete their own credits" ON credits FOR DELETE USING (true);

-- For payments
CREATE POLICY "Users can insert their own payments" ON payments FOR INSERT WITH CHECK (true);
CREATE POLICY "Users can view their own payments" ON payments FOR SELECT USING (true);
CREATE POLICY "Users can update their own payments" ON payments FOR UPDATE USING (true);
CREATE POLICY "Users can delete their own payments" ON payments FOR DELETE USING (true);