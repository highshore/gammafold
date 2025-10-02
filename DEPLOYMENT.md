# Deployment Guide

## Step 1: Configure Environment Variables

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=https://nvnfrpvnfvcifojbucsb.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im52bmZycHZuZnZjaWZvamJ1Y3NiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg3Nzg0NDgsImV4cCI6MjA3NDM1NDQ0OH0.puxFK_mXYnUMwVnP75RI_d8j-yQY3IRHQ774LqLe-MY
VITE_USE_LOCAL_FUNCTIONS=false
```

Note: `VITE_USE_LOCAL_FUNCTIONS=false` means we'll use the deployed functions on Supabase.

## Step 2: Login to Supabase

```bash
npx supabase login
```

Follow the prompts to authenticate.

## Step 3: Link Your Project

```bash
npx supabase link --project-ref nvnfrpvnfvcifojbucsb
```

## Step 4: Set the NCBI API Key Secret

The NCBI API key needs to be set as a secret in your Supabase project:

```bash
npx supabase secrets set NCBI_API_KEY=e62a5f1dcd925f307a6b5027aa57e5ec0508
```

This stores the API key securely and makes it available to all Edge Functions.

## Step 5: Deploy All Edge Functions

Deploy all three functions at once:

```bash
npm run functions:deploy
```

Or deploy them individually:

```bash
npx supabase functions deploy blast-submit
npx supabase functions deploy blast-status
npx supabase functions deploy blast-results
```

## Step 6: Verify Deployment

Check that your functions are deployed:

```bash
npx supabase functions list
```

You should see:
- blast-submit
- blast-status
- blast-results

## Step 7: Test the Application

Start your development server:

```bash
npm run dev
```

Visit `http://localhost:5173` and try a BLAST search!

## Benefits of NCBI API Key

The NCBI API key provides:
- **Higher rate limits** - More requests per second
- **Priority processing** - Faster queue times
- **Better reliability** - Reduced chance of throttling

Without an API key, NCBI limits you to 3 requests per second. With a key, you get significantly higher limits.

## Troubleshooting

### Functions not working?

1. Check function logs:
```bash
npx supabase functions logs blast-submit
```

2. Verify the secret is set:
```bash
npx supabase secrets list
```

3. Make sure CORS is enabled in your Supabase dashboard

### Still getting CORS errors?

Make sure `VITE_USE_LOCAL_FUNCTIONS=false` in your `.env` file when using deployed functions.

### Local Development

If you want to test locally with the API key:

1. Create a `.env.local` file:
```env
NCBI_API_KEY=e62a5f1dcd925f307a6b5027aa57e5ec0508
```

2. Start Supabase with the env file:
```bash
npx supabase functions serve --env-file .env.local
```

3. Update your `.env`:
```env
VITE_USE_LOCAL_FUNCTIONS=true
```

