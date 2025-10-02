#!/bin/bash

echo "🚀 GammaFold Deployment Script"
echo "================================"
echo ""

echo "Checking Supabase login status..."
if ! npx supabase projects list > /dev/null 2>&1; then
    echo ""
    echo "❌ Not logged in to Supabase!"
    echo ""
    echo "Please run: npx supabase login"
    echo "Then run this script again."
    exit 1
fi

echo "✅ Logged in!"
echo ""

echo "Step 1: Linking to Supabase project..."
npx supabase link --project-ref nvnfrpvnfvcifojbucsb

if [ $? -ne 0 ]; then
    echo "❌ Failed to link project"
    exit 1
fi

echo ""
echo "Step 2: Setting NCBI API Key secret..."
npx supabase secrets set NCBI_API_KEY=e62a5f1dcd925f307a6b5027aa57e5ec0508

if [ $? -ne 0 ]; then
    echo "❌ Failed to set secret"
    exit 1
fi

echo ""
echo "Step 3: Deploying Edge Functions..."
echo ""

echo "Deploying blast-submit..."
npx supabase functions deploy blast-submit

echo "Deploying blast-status..."
npx supabase functions deploy blast-status

echo "Deploying blast-results..."
npx supabase functions deploy blast-results

echo ""
echo "✅ Deployment complete!"
echo ""
echo "Next steps:"
echo "1. Make sure your .env file has:"
echo "   VITE_USE_LOCAL_FUNCTIONS=false"
echo ""
echo "2. Start your app:"
echo "   npm run dev"
echo ""

