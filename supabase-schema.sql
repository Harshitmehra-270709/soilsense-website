-- Create email_subscriptions table
CREATE TABLE IF NOT EXISTS email_subscriptions (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  subscribed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index on email for faster lookups
CREATE INDEX IF NOT EXISTS idx_email_subscriptions_email ON email_subscriptions(email);

-- Enable Row Level Security (RLS)
ALTER TABLE email_subscriptions ENABLE ROW LEVEL SECURITY;

-- Create policy to allow public inserts (for newsletter signups)
CREATE POLICY "Allow public inserts" ON email_subscriptions
  FOR INSERT WITH CHECK (true);

-- Create policy to allow public selects (for checking existing emails)
CREATE POLICY "Allow public selects" ON email_subscriptions
  FOR SELECT USING (true);
