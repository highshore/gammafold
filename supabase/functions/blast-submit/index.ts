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
    const { query, database, program, expect, hitlistSize } = await req.json()

    const formData = new URLSearchParams({
      CMD: 'Put',
      QUERY: query,
      DATABASE: database,
      PROGRAM: program,
      EXPECT: (expect || 10).toString(),
      HITLIST_SIZE: (hitlistSize || 100).toString(),
      EMAIL: 'gammafold@example.com',
      TOOL: 'GammaFold',
    })

    if (NCBI_API_KEY) {
      formData.append('api_key', NCBI_API_KEY)
    }

    console.log('Submitting to NCBI with form data')

    const response = await fetch(BLAST_BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData.toString(),
    })
    
    const text = await response.text()

    console.log('NCBI Response status:', response.status)
    console.log('NCBI Response (first 1000 chars):', text.substring(0, 1000))

    const ridMatch = text.match(/RID = (\w+)/)
    const rtoeMatch = text.match(/RTOE = (\d+)/)

    if (!ridMatch) {
      console.error('Failed to find RID in response')
      return new Response(
        JSON.stringify({ 
          error: 'Failed to get RID from BLAST', 
          details: text.substring(0, 1000),
          ncbiStatus: response.status
        }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    return new Response(
      JSON.stringify({
        rid: ridMatch[1],
        rtoe: rtoeMatch ? parseInt(rtoeMatch[1]) : 30,
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})

