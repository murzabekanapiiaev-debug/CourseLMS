import { useState } from "react";
import styled from "styled-components";
import { useStore } from "../data/useStore";

const weekDays = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

export const Calendar = () => {
  const [tasks] = useStore("lms_tasks", []);
  const [current, setCurrent] = useState(new Date());
  const year = current.getFullYear();
  const month = current.getMonth();
  const offset = (new Date(year, month, 1).getDay() + 6) % 7; // week starts on Monday
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const shift = (step) => setCurrent(new Date(year, month + step, 1));
  const tasksOn = (day) => {
    const key = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return tasks.filter((t) => t.deadline === key);
  };

  const cells = [
    ...Array(offset).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <>
      <Header>
        <Button onClick={() => shift(-1)}>←</Button>
        <H1>
          {current.toLocaleString("ru", { month: "long", year: "numeric" })}
        </H1>
        <Button onClick={() => shift(1)}>→</Button>
      </Header>
      <Grid>
        {weekDays.map((d) => (
          <Head key={d}>{d}</Head>
        ))}
        {cells.map((day, i) => (
          <Cell key={i} $empty={!day}>
            {day}
            {day && tasksOn(day).map((t) => <Tag key={t.id}>{t.title}</Tag>)}
          </Cell>
        ))}
      </Grid>
    </>
  );
};

const Header = styled.header`
  display: flex;
  align-items: center;
  gap: 16px;
`;
const H1 = styled.h1`
  margin: 0;
  font-size: clamp(18px, 5vw, 24px);
  text-transform: capitalize;
  flex: 1;
  text-align: center;
`;
const Button = styled.button`
  padding: 8px 14px;
  border-radius: 8px;
  cursor: pointer;
  font: inherit;
  border: 1px solid ${(p) => p.theme.border};
  background: ${(p) => p.theme.card};
  color: ${(p) => p.theme.text};
`;
const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 4px;
  margin-top: 16px;
  @media (min-width: 721px) {
    gap: 6px;
  }
`;
const Head = styled.b`
  text-align: center;
  color: ${(p) => p.theme.muted};
`;
const Cell = styled.div`
  min-width: 0;
  min-height: 60px;
  padding: 4px;
  font-size: 12px;
  border-radius: 8px;
  visibility: ${(p) => (p.$empty ? "hidden" : "visible")};
  background: ${(p) => p.theme.card};
  border: 1px solid ${(p) => p.theme.border};
  @media (min-width: 721px) {
    min-height: 84px;
    padding: 6px;
    font-size: 13px;
  }
`;
const Tag = styled.small`
  display: block;
  margin-top: 4px;
  padding: 2px 6px;
  border-radius: 6px;
  background: ${(p) => p.theme.accent};
  color: #14201e;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;
