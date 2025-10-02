import { ReactNode } from 'react'
import styled from 'styled-components'

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`

const Header = styled.header`
  background: #fff;
  border-bottom: 1px solid #e5e5e5;
  padding: 20px 0;
  margin-bottom: 40px;
`

const HeaderContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`

const Logo = styled.h1`
  font-size: 24px;
  font-weight: 600;
  color: #000;
`

const Main = styled.main`
  min-height: calc(100vh - 160px);
`

interface LayoutProps {
  children: ReactNode
}

export function Layout({ children }: LayoutProps) {
  return (
    <>
      <Header>
        <HeaderContent>
          <Logo>GammaFold</Logo>
        </HeaderContent>
      </Header>
      <Main>
        <Container>{children}</Container>
      </Main>
    </>
  )
}

