# Quick Start Guide

## ✅ What You Have

Your credentials are ready:
- ✅ Supabase Project: `nvnfrpvnfvcifojbucsb`
- ✅ NCBI API Key: `e62a5f1dcd925f307a6b5027aa57e5ec0508`
- ✅ Edge Functions with API key support

## 🚀 Deploy in 3 Steps

### 1. Login to Supabase

Open your terminal and run:

```bash
npx supabase login
```

This will open your browser to authenticate.

### 2. Run the Deployment Script

```bash
./deploy.sh
```

This script will:
- Link to your Supabase project
- Set the NCBI API key as a secure secret
- Deploy all three Edge Functions

### 3. Update Your .env File

Create a `.env` file with:

```env
VITE_SUPABASE_URL=https://nvnfrpvnfvcifojbucsb.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im52bmZycHZuZnZjaWZvamJ1Y3NiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg3Nzg0NDgsImV4cCI6MjA3NDM1NDQ0OH0.puxFK_mXYnUMwVnP75RI_d8j-yQY3IRHQ774LqLe-MY
VITE_USE_LOCAL_FUNCTIONS=false
```

**Important:** Set `VITE_USE_LOCAL_FUNCTIONS=false` to use deployed functions!

### 4. Start Your App

```bash
npm run dev
```

Visit `http://localhost:5173` and test BLAST!

## 📝 Manual Deployment (Alternative)

If the script doesn't work, run these commands manually:

```bash
# Login
npx supabase login

# Link project
npx supabase link --project-ref nvnfrpvnfvcifojbucsb

# Set API key secret
npx supabase secrets set NCBI_API_KEY=e62a5f1dcd925f307a6b5027aa57e5ec0508

# Deploy functions
npx supabase functions deploy blast-submit --no-verify-jwt
npx supabase functions deploy blast-status --no-verify-jwt
npx supabase functions deploy blast-results --no-verify-jwt
```

## 🔍 Verify Deployment

Check deployed functions:

```bash
npx supabase functions list
```

Check function logs:

```bash
npx supabase functions logs blast-submit
```

## 💡 Why NCBI API Key?

Your NCBI API key provides:
- **10x higher rate limits** (3 → 30+ requests/second)
- **Priority queue** access for faster results
- **Better reliability** with reduced throttling

## 🐛 Troubleshooting

### "Failed to get RID" error?

1. Check `.env` has `VITE_USE_LOCAL_FUNCTIONS=false`
2. Verify functions are deployed: `npx supabase functions list`
3. Check logs: `npx supabase functions logs blast-submit`

### CORS errors?

Make sure you're using deployed functions (`VITE_USE_LOCAL_FUNCTIONS=false`)

### Can't login?

Visit https://supabase.com/dashboard and get your access token, then:

```bash
export SUPABASE_ACCESS_TOKEN=your_token_here
npx supabase link --project-ref nvnfrpvnfvcifojbucsb
```

