# GammaFold

A bioinformatics application for protein structure analysis using NCBI BLAST integration, built with React, TypeScript, and Supabase.

## Setup

### Quick Start (Recommended)

See [QUICK_START.md](./QUICK_START.md) for the fastest way to get up and running!

### Detailed Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file:
   ```env
   VITE_SUPABASE_URL=https://nvnfrpvnfvcifojbucsb.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   VITE_USE_LOCAL_FUNCTIONS=false
   ```

3. Login and deploy to Supabase:
   ```bash
   npx supabase login
   ./deploy.sh
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

For local development or detailed instructions, see:
- [QUICK_START.md](./QUICK_START.md) - Get started in 3 steps
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Full deployment guide
- [BLAST_SETUP.md](./BLAST_SETUP.md) - BLAST configuration details

## Features

- **NCBI BLAST Integration** - Search protein and nucleotide sequences using the NCBI BLAST API
- **Real-time Status Polling** - Automatic status checking and result retrieval
- **Multiple BLAST Programs** - Support for blastp, blastn, blastx, tblastn, and tblastx
- **Clean UI** - Professional interface for bioinformatics workflows

## Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **NCBI BLAST API** - Programmatic access to BLAST searches
- **Supabase** - Backend as a service (authentication, database, storage)
- **React Router** - Client-side routing
- **Styled Components** - CSS-in-JS styling
- **Hero Icons** - Beautiful UI icons

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/     # Reusable components
├── pages/         # Page components
├── lib/           # Utilities and configurations
└── styles/        # Global styles
```

## Using BLAST

The application integrates with the [NCBI BLAST Common URL API](https://blast.ncbi.nlm.nih.gov/doc/blast-help/urlapi.html) to perform sequence searches:

1. Enter your sequence (FASTA format or accession number)
2. Select the appropriate database (nr, swissprot, core_nt, etc.)
3. Choose the BLAST program (blastp, blastn, etc.)
4. Submit and wait for results

The app automatically:
- Submits the search to NCBI BLAST
- Polls for job completion
- Retrieves and displays results

## Supabase Setup

To use Supabase features:

1. Create a project at [supabase.com](https://supabase.com)
2. Get your project URL and anon key from Project Settings > API
3. Add them to your `.env` file
4. Import the Supabase client from `src/lib/supabase.ts`

Example usage:
```typescript
import { supabase } from './lib/supabase'

const { data, error } = await supabase.from('table_name').select('*')
```
