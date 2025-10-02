import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'

const BLAST_BASE_URL = 'https://blast.ncbi.nlm.nih.gov/blast/Blast.cgi'
const NCBI_API_KEY = Deno.env.get('NCBI_API_KEY')

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 200, headers: corsHeaders })
  }

  try {
    const { rid, formatType = 'Text' } = await req.json()

    const formData = new URLSearchParams({
      CMD: 'Get',
      RID: rid,
      FORMAT_TYPE: formatType,
      DESCRIPTIONS: '100',
      ALIGNMENTS: '100',
    })

    if (NCBI_API_KEY) {
      formData.append('api_key', NCBI_API_KEY)
    }

    const response = await fetch(BLAST_BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData.toString(),
    })
    
    const text = await response.text()

    return new Response(
      JSON.stringify({ results: text }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})

