import styled from 'styled-components'

export const Modal = ({ title, onClose, children }) => (
  <Div onClick={onClose}>
    <Dialog onClick={(e) => e.stopPropagation()}>
      <Header>
        <H3>{title}</H3>
        <Button onClick={onClose} aria-label="close">✕</Button>
      </Header>
      {children}
    </Dialog>
  </Div>
)

const Div = styled.div`position: fixed; inset: 0; z-index: 10; display: grid; place-items: center; padding: 16px; background: #000a;`
const Dialog = styled.dialog`position: static; display: block; width: 100%; max-width: 460px; padding: 24px; border: 0; border-radius: 16px; background: ${(p) => p.theme.card}; color: ${(p) => p.theme.text};`
const Header = styled.header`display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;`
const H3 = styled.h3`margin: 0;`
const Button = styled.button`border: 0; background: none; cursor: pointer; color: inherit; font-size: 18px;`
