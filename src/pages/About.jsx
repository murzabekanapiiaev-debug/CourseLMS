import { Link } from "react-router-dom";
import styled from "styled-components";

const sections = [
  [
    "Что такое CourseLMS",
    "Система управления обучением: курсы, задания, посещаемость и календарь в одном окне.",
  ],
  [
    "Для студентов",
    "Смотрите видео и материалы, сдавайте работы ссылкой, файлом, картинкой или текстом, следите за сроками.",
  ],
  [
    "Для преподавателей",
    "Создавайте задания пяти форматов, просматривайте сданные работы и отмечайте посещаемость.",
  ],
  [
    "Роли и доступ",
    "Student видит свои задания и свою посещаемость. Admin управляет заданиями, студентами и отметками.",
  ],
  [
    "Безопасность",
    "Вход по токену с ограниченным сроком действия: после его окончания нужно войти заново.",
  ],
  [
    "Языки и тема",
    "Русский, кыргызча и English, светлая и тёмная тема — переключаются в меню.",
  ],
  [
    "Как начать",
    "Зарегистрируйтесь как студент или войдите в готовый аккаунт и откройте раздел «Задания».",
  ],
];

export const About = () => (
  <Main>
    <Link to="/">← На главную</Link>
    <H1>О нас</H1>
    {sections.map(([title, text]) => (
      <Article key={title}>
        <H2>{title}</H2>
        <P>{text}</P>
      </Article>
    ))}
  </Main>
);

const Main = styled.main`
  max-width: 720px;
  margin: 0 auto;
  padding: 24px 20px 60px;
`;
const H1 = styled.h1`
  font-size: clamp(28px, 7vw, 40px);
`;
const Article = styled.article`
  padding: 18px 0;
  border-top: 1px solid ${(p) => p.theme.border};
`;
const H2 = styled.h2`
  margin: 0 0 6px;
  font-size: 20px;
`;
const P = styled.p`
  margin: 0;
  line-height: 1.6;
  color: ${(p) => p.theme.muted};
`;
