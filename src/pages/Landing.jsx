import { Link } from 'react-router-dom'
import styled from 'styled-components'
import { useSettings } from '../context/SettingsContext'

const features = [
  ['Задания разных форматов', 'Видео, ссылки, изображения, файлы и текст в одном месте.'],
  ['Сдача работ онлайн', 'Студент отправляет ссылку, файл, картинку или текст.'],
  ['Посещаемость и календарь', 'Кто пришёл и когда сроки сдачи — всё видно сразу.'],
]

export const Landing = () => {
  const { t } = useSettings()
  return (
    <Div>
      <Header>
        <H2>CourseLMS</H2>
        <Nav>
          <A to="/about">{t('about')}</A>
          <A to="/signin">{t('signIn')}</A>
          <Cta to="/signup">{t('signUp')}</Cta>
        </Nav>
      </Header>
      <Main>
        <H1>Курсы, задания и посещаемость — в одной системе</H1>
        <P>Преподаватель выдаёт задания и отмечает посещаемость, студент учится и сдаёт работы онлайн.</P>
        <Cta to="/signup">{t('signUp')}</Cta>
        <Ul>
          {features.map(([title, text]) => (
            <Li key={title}><H3>{title}</H3><P>{text}</P></Li>
          ))}
        </Ul>
      </Main>
    </Div>
  )
}

const Div = styled.div`max-width: 960px; margin: 0 auto; padding: 0 20px 60px;`
const Header = styled.header`display: flex; justify-content: space-between; align-items: center; padding: 20px 0;`
const H2 = styled.h2`margin: 0; color: ${(p) => p.theme.primary};`
const Nav = styled.nav`display: flex; align-items: center; gap: 18px;`
const A = styled(Link)`text-decoration: none; font-weight: 600;`
const Cta = styled(Link)`display: inline-block; padding: 10px 20px; border-radius: 10px; text-decoration: none; font-weight: 800; background: ${(p) => p.theme.accent}; color: #14201e;`
const Main = styled.main`padding-top: 56px;`
const H1 = styled.h1`max-width: 640px; margin: 0 0 16px; font-size: clamp(32px, 6vw, 56px); line-height: 1.1; font-weight: 800;`
const P = styled.p`color: ${(p) => p.theme.muted}; max-width: 560px; line-height: 1.6;`
const Ul = styled.ul`list-style: none; padding: 0; margin: 56px 0 0; display: grid; gap: 16px; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));`
const Li = styled.li`padding: 20px; border-radius: 14px; background: ${(p) => p.theme.card}; border: 1px solid ${(p) => p.theme.border};`
const H3 = styled.h3`margin: 0 0 8px;`
