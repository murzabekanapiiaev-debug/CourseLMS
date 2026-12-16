import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import styled from "styled-components";
import { useAuth } from "../context/AuthContext";
import { useSettings } from "../context/SettingsContext";

export const Layout = () => {
  const { user, logout } = useAuth();
  const { t, lang, setLang, mode, setMode } = useSettings();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const links = [
    ["/app", "home"],
    ["/app/tasks", "tasks"],
    ["/app/calendar", "calendar"],
    ["/app/attendance", "attendance"],
    ...(user.role === "admin" ? [["/app/students", "students"]] : []),
  ];

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <Div>
      <Aside>
        <H2>CourseLMS</H2>
        {links.map(([to, key]) => (
          <A key={to} to={to} end={to === "/app"}>
            {t(key)}
          </A>
        ))}
      </Aside>
      <Main>
        <Header>
          <Span>
            {user.name} ({user.role})
          </Span>
          <Button onClick={() => setOpen(!open)} aria-label="menu">
            ☰
          </Button>
          {open && (
            <Nav>
              <Label>
                {t("language")}
                <Select value={lang} onChange={(e) => setLang(e.target.value)}>
                  <option value="ru">Русский</option>
                  <option value="ky">Кыргызча</option>
                  <option value="en">English</option>
                </Select>
              </Label>
              <Label>
                <input
                  type="checkbox"
                  checked={mode === "dark"}
                  onChange={(e) => setMode(e.target.checked ? "dark" : "light")}
                />
                {t("theme")}
              </Label>
              <Button onClick={handleLogout}>{t("logout")}</Button>
            </Nav>
          )}
        </Header>
        <Section>
          <Outlet />
        </Section>
      </Main>
    </Div>
  );
};

const Div = styled.div`
  display: flex;
  min-height: 100vh;
  @media (max-width: 720px) {
    flex-direction: column;
  }
`;
const Aside = styled.aside`
  width: 220px;
  padding: 24px 16px;
  background: ${(p) => p.theme.primary};
  display: flex;
  flex-direction: column;
  gap: 6px;
  @media (max-width: 720px) {
    width: 100%;
    flex-direction: row;
    align-items: center;
    gap: 4px;
    padding: 10px 12px;
    overflow-x: auto;
  }
`;
const H2 = styled.h2`
  margin: 0 12px 16px;
  color: #fff;
  width: 100%;
  @media (max-width: 720px) {
    width: auto;
    margin: 0 8px 0 0;
    font-size: 18px;
    flex-shrink: 0;
  }
`;
const A = styled(NavLink)`
  color: #ffffffcc;
  text-decoration: none;
  padding: 10px 12px;
  border-radius: 8px;
  flex-shrink: 0;
  white-space: nowrap;
  &.active {
    background: #ffffff26;
    color: #fff;
    font-weight: 800;
  }
  @media (max-width: 720px) {
    padding: 8px 12px;
    font-size: 14px;
  }
`;
const Main = styled.main`
  flex: 1;
  min-width: 0;
`;
const Header = styled.header`
  position: relative;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 12px;
  padding: 14px 24px;
  border-bottom: 1px solid ${(p) => p.theme.border};
  @media (max-width: 720px) {
    padding: 10px 12px;
  }
`;
const Nav = styled.nav`
  position: absolute;
  top: 56px;
  right: 24px;
  z-index: 5;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px;
  background: ${(p) => p.theme.card};
  border: 1px solid ${(p) => p.theme.border};
  border-radius: 12px;
  min-width: 200px;
  @media (max-width: 720px) {
    top: 52px;
    right: 12px;
  }
`;
const Section = styled.section`
  padding: 24px;
  @media (max-width: 720px) {
    padding: 16px 12px;
  }
`;

const Span = styled.span`
  color: ${(p) => p.theme.muted};
  font-size: 14px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;
const Button = styled.button`
  cursor: pointer;
  border: 1px solid ${(p) => p.theme.border};
  background: ${(p) => p.theme.card};
  color: ${(p) => p.theme.text};
  padding: 8px 12px;
  border-radius: 8px;
  font: inherit;
`;
const Label = styled.label`
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 14px;
`;
const Select = styled.select`
  padding: 8px;
  border-radius: 8px;
  border: 1px solid ${(p) => p.theme.border};
  background: ${(p) => p.theme.bg};
  color: ${(p) => p.theme.text};
`;
