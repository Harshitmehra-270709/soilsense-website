# Supabase Setup Instructions

## 1. Install Supabase Client
```bash
npm install @supabase/supabase-js
```

## 2. Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Get your project URL and anon key from Settings > API

## 3. Set Environment Variables
Create a `.env.local` file in the root directory with:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## 4. Create Database Table
Run the SQL from `supabase-schema.sql` in your Supabase SQL editor:

```sql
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
```

## 5. Test the Setup
1. Start the development server: `npm run dev`
2. Try subscribing with an email address
3. Check your Supabase dashboard to see the stored emails

## Migration from Redis
The code has been updated to use Supabase instead of Redis. All frontend components remain unchanged.
