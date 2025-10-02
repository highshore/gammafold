const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY
const USE_LOCAL = import.meta.env.VITE_USE_LOCAL_FUNCTIONS === 'true'
const PYTHON_BLAST_API = import.meta.env.VITE_PYTHON_BLAST_API

const getFunctionUrl = (functionName: string) => {
  if (PYTHON_BLAST_API) {
    return `${PYTHON_BLAST_API}/${functionName}`
  }
  if (USE_LOCAL) {
    return `http://localhost:54321/functions/v1/${functionName}`
  }
  return `${SUPABASE_URL}/functions/v1/${functionName}`
}

const getHeaders = () => {
  if (PYTHON_BLAST_API) {
    return {
      'Content-Type': 'application/json',
    }
  }
  return {
    'Content-Type': 'application/json',
    'apikey': SUPABASE_ANON_KEY,
    'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
  }
}

export interface BlastSubmitParams {
  query: string
  database: string
  program: string
  expect?: number
  hitlistSize?: number
  formatType?: string
}

export interface BlastJobStatus {
  status: 'WAITING' | 'READY' | 'UNKNOWN'
  rid: string
}

export interface BlastSubmitResponse {
  rid: string
  rtoe: number
  results?: string
}

export async function submitBlastSearch(params: BlastSubmitParams): Promise<BlastSubmitResponse> {
  const response = await fetch(getFunctionUrl('blast-submit'), {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({
      query: params.query,
      database: params.database,
      program: params.program,
      expect: params.expect || 10,
      hitlistSize: params.hitlistSize || 100,
    }),
  })

  const data = await response.json()

  if (!response.ok || data.error) {
    const errorMsg = data.error || data.detail || 'Failed to submit BLAST search'
    const details = data.details ? `\n\nNCBI Response:\n${data.details}` : ''
    throw new Error(errorMsg + details)
  }

  if (data.status === 'completed') {
    return {
      rid: 'immediate',
      rtoe: 0,
      results: data.results,
    }
  }

  return {
    rid: data.rid,
    rtoe: data.rtoe,
  }
}

export async function checkBlastStatus(rid: string): Promise<BlastJobStatus> {
  const response = await fetch(getFunctionUrl('blast-status'), {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ rid }),
  })

  const data = await response.json()

  if (!response.ok || data.error) {
    throw new Error(data.error || 'Failed to check BLAST status')
  }

  return {
    status: data.status,
    rid: data.rid,
  }
}

export async function getBlastResults(rid: string, formatType: string = 'Text'): Promise<string> {
  const response = await fetch(getFunctionUrl('blast-results'), {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ rid, formatType }),
  })

  const data = await response.json()

  if (!response.ok || data.error) {
    throw new Error(data.error || 'Failed to get BLAST results')
  }

  return data.results
}

