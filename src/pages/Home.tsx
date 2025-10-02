import styled from 'styled-components'
import { BeakerIcon, ChartBarIcon, CubeIcon } from '@heroicons/react/24/outline'
import { BlastSearch } from '../components/BlastSearch'

const Hero = styled.div`
  text-align: center;
  padding: 60px 0;
`

const Title = styled.h1`
  font-size: 48px;
  font-weight: 600;
  margin-bottom: 20px;
  color: #000;
`

const Subtitle = styled.p`
  font-size: 20px;
  color: #666;
  margin-bottom: 40px;
  line-height: 1.6;
`

const Features = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  margin-top: 60px;
`

const FeatureCard = styled.div`
  background: #fff;
  border: 1px solid #e5e5e5;
  border-radius: 8px;
  padding: 30px;
  transition: box-shadow 0.2s;

  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  }
`

const IconWrapper = styled.div`
  width: 48px;
  height: 48px;
  margin-bottom: 20px;
  color: #000;
`

const FeatureTitle = styled.h3`
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 12px;
  color: #000;
`

const FeatureDescription = styled.p`
  font-size: 16px;
  color: #666;
  line-height: 1.6;
`

export function Home() {
  return (
    <>
      <Hero>
        <Title>Welcome to GammaFold</Title>
        <Subtitle>
          Protein structure analysis powered by NCBI BLAST
        </Subtitle>

        <Features>
          <FeatureCard>
            <IconWrapper>
              <BeakerIcon />
            </IconWrapper>
            <FeatureTitle>BLAST Integration</FeatureTitle>
            <FeatureDescription>
              Search protein and nucleotide sequences using NCBI BLAST API
            </FeatureDescription>
          </FeatureCard>

          <FeatureCard>
            <IconWrapper>
              <ChartBarIcon />
            </IconWrapper>
            <FeatureTitle>Real-time Results</FeatureTitle>
            <FeatureDescription>
              Submit searches and retrieve results programmatically with status polling
            </FeatureDescription>
          </FeatureCard>

          <FeatureCard>
            <IconWrapper>
              <CubeIcon />
            </IconWrapper>
            <FeatureTitle>Modern Interface</FeatureTitle>
            <FeatureDescription>
              Clean and intuitive UI for bioinformatics workflows
            </FeatureDescription>
          </FeatureCard>
        </Features>
      </Hero>

      <BlastSearch />
    </>
  )
}

