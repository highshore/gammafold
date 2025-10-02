# Deploy Your Functions NOW

## ✅ Your .env is Fixed!

Your `.env` file now has the correct settings:
```
VITE_USE_LOCAL_FUNCTIONS=false ✅
```

## 🚀 Deploy in 3 Commands

Open a **new terminal** and run these commands:

### 1. Login to Supabase
```bash
npx supabase login
```
This will open your browser. Login with your Supabase account.

### 2. Link Your Project
```bash
npx supabase link --project-ref nvnfrpvnfvcifojbucsb
```

### 3. Set API Key & Deploy Functions
```bash
npx supabase secrets set NCBI_API_KEY=e62a5f1dcd925f307a6b5027aa57e5ec0508

npx supabase functions deploy blast-submit
npx supabase functions deploy blast-status
npx supabase functions deploy blast-results
```

### 4. Restart Your Dev Server

After deploying, restart your app:
```bash
# Press Ctrl+C to stop the current server
npm run dev
```

## ✅ That's It!

Once deployed, your BLAST searches will work through the Supabase Edge Functions!

## 🔍 Verify Deployment

Check that functions are live:
```bash
npx supabase functions list
```

You should see all three functions listed.

## 🐛 If Login Fails

If `npx supabase login` doesn't work:

1. Go to https://supabase.com/dashboard/account/tokens
2. Generate a new access token
3. Run:
   ```bash
   export SUPABASE_ACCESS_TOKEN=your_token_here
   npx supabase link --project-ref nvnfrpvnfvcifojbucsb
   ```


