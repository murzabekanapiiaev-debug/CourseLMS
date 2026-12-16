import styled from 'styled-components'

export const AuthCard = ({ title, footer, children }) => (
  <Main>
    <Article>
      <H1>{title}</H1>
      {children}
      <P>{footer}</P>
    </Article>
  </Main>
)

export const Main = styled.main`min-height: 100vh; display: grid; place-items: center; padding: 16px;`
export const Article = styled.article`width: 100%; max-width: 380px; padding: 32px; background: ${(p) => p.theme.card}; border: 1px solid ${(p) => p.theme.border}; border-radius: 16px;`
export const H1 = styled.h1`margin: 0 0 20px; font-size: 26px;`
export const Form = styled.form`display: flex; flex-direction: column; gap: 12px;`
export const Input = styled.input`padding: 12px; border-radius: 10px; font: inherit; border: 1px solid ${(p) => p.theme.border}; background: ${(p) => p.theme.bg}; color: ${(p) => p.theme.text};`
export const Button = styled.button`padding: 12px; border: 0; border-radius: 10px; font: inherit; font-weight: 800; cursor: pointer; background: ${(p) => p.theme.primary}; color: ${(p) => p.theme.bg}; &:disabled { opacity: 0.6; }`
export const P = styled.p`margin: 16px 0 0; font-size: 14px; color: ${(p) => p.theme.muted};`
