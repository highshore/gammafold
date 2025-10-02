# BLAST API Setup Guide

The BLAST integration requires Supabase Edge Functions to proxy requests to NCBI BLAST API (to avoid CORS issues).

## Quick Start with Local Development

### 1. Update your .env file

Add this line to your `.env` file:

```env
VITE_USE_LOCAL_FUNCTIONS=true
```

Your complete `.env` should look like:

```env
VITE_SUPABASE_URL=http://localhost:54321
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_USE_LOCAL_FUNCTIONS=true
```

### 2. Start Supabase locally

Run the Supabase local development server:

```bash
npx supabase start
```

This will start:
- Local Supabase instance on port 54321
- Edge Functions server
- Local database

### 3. Serve the Edge Functions

In a new terminal, run:

```bash
npx supabase functions serve
```

This starts all Edge Functions in the `supabase/functions/` directory:
- `blast-submit` - Submit BLAST searches
- `blast-status` - Check job status
- `blast-results` - Retrieve results

### 4. Run your app

In another terminal:

```bash
npm run dev
```

Visit `http://localhost:5173` and the BLAST search should work!

## Production Deployment

### 1. Link to your Supabase project

```bash
npx supabase login
npx supabase link --project-ref your-project-ref
```

### 2. Deploy Edge Functions

```bash
npx supabase functions deploy blast-submit
npx supabase functions deploy blast-status
npx supabase functions deploy blast-results
```

### 3. Update production .env

Set `VITE_USE_LOCAL_FUNCTIONS=false` (or remove it) and use your production Supabase URL:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-production-anon-key
VITE_USE_LOCAL_FUNCTIONS=false
```

## How It Works

The Edge Functions act as a proxy between your React app and the NCBI BLAST API:

```
React App → Supabase Edge Function → NCBI BLAST API → Response → React App
```

This architecture:
- Bypasses CORS restrictions
- Keeps API logic server-side
- Allows for future enhancements (caching, rate limiting, etc.)

## Testing Without Supabase

If you want to test without setting up Supabase, you can temporarily modify `src/lib/blast.ts` to make direct requests (note: this may not work due to CORS):

```typescript
// For testing only - direct BLAST API calls
const BLAST_BASE_URL = 'https://blast.ncbi.nlm.nih.gov/Blast.cgi'
```

However, the recommended approach is to use the Edge Functions as designed.

