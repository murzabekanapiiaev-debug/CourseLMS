import styled from "styled-components";
import { getUsers } from "../api/auth";
import { useAuth } from "../context/AuthContext";
import { useStore } from "../data/useStore";

export const Dashboard = () => {
  const { user } = useAuth();
  const [tasks] = useStore("lms_tasks", []);
  const [subs] = useStore("lms_subs", []);
  const students = getUsers().filter((u) => u.role === "student");

  const stats = [
    ["Заданий", tasks.length],
    [
      "Сдано работ",
      user.role === "admin"
        ? subs.length
        : subs.filter((s) => s.userId === user.id).length,
    ],
    ...(user.role === "admin" ? [["Студентов", students.length]] : []),
  ];

  return (
    <>
      <H1>Привет, {user.name}!</H1>
      <Ul>
        {stats.map(([label, value]) => (
          <Li key={label}>
            <Strong>{value}</Strong>
            <Span>{label}</Span>
          </Li>
        ))}
      </Ul>
    </>
  );
};

const H1 = styled.h1`
  margin-top: 0;
`;
const Ul = styled.ul`
  list-style: none;
  padding: 0;
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
`;
const Li = styled.li`
  flex: 1 1 140px;
  padding: 20px;
  border-radius: 14px;
  background: ${(p) => p.theme.card};
  border: 1px solid ${(p) => p.theme.border};
`;
const Strong = styled.strong`
  display: block;
  font-size: 36px;
  color: ${(p) => p.theme.primary};
`;
const Span = styled.span`
  color: ${(p) => p.theme.muted};
`;
