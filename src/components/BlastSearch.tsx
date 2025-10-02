import { useState } from 'react'
import styled from 'styled-components'
import { MagnifyingGlassIcon, ClockIcon, CheckCircleIcon } from '@heroicons/react/24/outline'
import { submitBlastSearch, checkBlastStatus, getBlastResults } from '../lib/blast'

const Container = styled.div`
  background: #fff;
  border: 1px solid #e5e5e5;
  border-radius: 8px;
  padding: 30px;
  margin-top: 40px;
`

const Title = styled.h2`
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 24px;
  color: #000;
`

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`

const Label = styled.label`
  font-size: 14px;
  font-weight: 500;
  color: #000;
`

const Textarea = styled.textarea`
  padding: 12px;
  border: 1px solid #d1d1d1;
  border-radius: 4px;
  font-size: 14px;
  font-family: 'Courier New', monospace;
  resize: vertical;
  min-height: 120px;

  &:focus {
    outline: none;
    border-color: #000;
  }
`

const Select = styled.select`
  padding: 12px;
  border: 1px solid #d1d1d1;
  border-radius: 4px;
  font-size: 14px;
  background: #fff;

  &:focus {
    outline: none;
    border-color: #000;
  }
`

const Button = styled.button`
  padding: 12px 24px;
  background: #000;
  color: #fff;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 500;
  transition: background 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  &:hover:not(:disabled) {
    background: #333;
  }

  &:disabled {
    background: #999;
    cursor: not-allowed;
  }
`

const StatusBar = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: #f7f7f7;
  border-radius: 4px;
  font-size: 14px;
  color: #666;
`

const IconWrapper = styled.div`
  width: 20px;
  height: 20px;
  color: #000;
`

const ResultsContainer = styled.div`
  margin-top: 24px;
  padding: 20px;
  background: #f7f7f7;
  border-radius: 4px;
  max-height: 600px;
  overflow-y: auto;
`

const ResultsTitle = styled.h3`
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 16px;
  color: #000;
`

const ResultsText = styled.pre`
  font-size: 12px;
  font-family: 'Courier New', monospace;
  white-space: pre-wrap;
  word-break: break-word;
  color: #000;
`

const ErrorMessage = styled.div`
  padding: 16px;
  background: #fee;
  border: 1px solid #fcc;
  border-radius: 4px;
  color: #c00;
  font-size: 14px;
`

export function BlastSearch() {
  const [query, setQuery] = useState('')
  const [database, setDatabase] = useState('nr')
  const [program, setProgram] = useState('blastp')
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState<string>('')
  const [results, setResults] = useState<string>('')
  const [error, setError] = useState<string>('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setResults('')
    setStatus('Submitting search...')

    try {
      const response = await submitBlastSearch({
        query,
        database,
        program,
      })

      if (response.results) {
        setResults(response.results)
        setStatus('Search completed')
        setLoading(false)
      } else {
        setStatus(`Search submitted (RID: ${response.rid}). Checking status...`)
        await pollForResults(response.rid, response.rtoe)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
      setLoading(false)
      setStatus('')
    }
  }

  const pollForResults = async (rid: string, estimatedTime: number) => {
    const maxAttempts = 60
    let attempts = 0
    const pollInterval = Math.max(estimatedTime * 1000, 5000)

    const poll = async () => {
      if (attempts >= maxAttempts) {
        setError('Search timed out. Please try again.')
        setLoading(false)
        setStatus('')
        return
      }

      attempts++
      setStatus(`Checking status (attempt ${attempts})...`)

      try {
        const statusResult = await checkBlastStatus(rid)

        if (statusResult.status === 'READY') {
          setStatus('Retrieving results...')
          const resultsData = await getBlastResults(rid, 'Text')
          setResults(resultsData)
          setStatus('Search completed')
          setLoading(false)
        } else if (statusResult.status === 'WAITING') {
          setTimeout(poll, pollInterval)
        } else {
          setError('Unknown status received from BLAST')
          setLoading(false)
          setStatus('')
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error checking status')
        setLoading(false)
        setStatus('')
      }
    }

    setTimeout(poll, pollInterval)
  }

  return (
    <Container>
      <Title>BLAST Search</Title>

      <Form onSubmit={handleSubmit}>
        <FormGroup>
          <Label>Query Sequence</Label>
          <Textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter sequence in FASTA format or accession number"
            required
          />
        </FormGroup>

        <FormGroup>
          <Label>Database</Label>
          <Select value={database} onChange={(e) => setDatabase(e.target.value)}>
            <option value="nr">Non-redundant protein sequences (nr)</option>
            <option value="refseq_protein">RefSeq Protein Database</option>
            <option value="swissprot">UniProtKB/Swiss-Prot</option>
            <option value="pdb">Protein Data Bank proteins</option>
            <option value="core_nt">Core nucleotide sequences</option>
            <option value="refseq_rna">RefSeq RNA sequences</option>
          </Select>
        </FormGroup>

        <FormGroup>
          <Label>Program</Label>
          <Select value={program} onChange={(e) => setProgram(e.target.value)}>
            <option value="blastp">blastp (protein-protein)</option>
            <option value="blastn">blastn (nucleotide-nucleotide)</option>
            <option value="blastx">blastx (translated nucleotide-protein)</option>
            <option value="tblastn">tblastn (protein-translated nucleotide)</option>
            <option value="tblastx">tblastx (translated-translated)</option>
          </Select>
        </FormGroup>

        <Button type="submit" disabled={loading || !query.trim()}>
          <IconWrapper>
            <MagnifyingGlassIcon />
          </IconWrapper>
          {loading ? 'Searching...' : 'Run BLAST Search'}
        </Button>
      </Form>

      {status && (
        <StatusBar>
          <IconWrapper>
            {loading ? <ClockIcon /> : <CheckCircleIcon />}
          </IconWrapper>
          {status}
        </StatusBar>
      )}

      {error && <ErrorMessage>{error}</ErrorMessage>}

      {results && (
        <ResultsContainer>
          <ResultsTitle>Results</ResultsTitle>
          <ResultsText>{results}</ResultsText>
        </ResultsContainer>
      )}
    </Container>
  )
}

