import styled from "styled-components";
import { getUsers } from "../api/auth";

export const Students = () => {
  const students = getUsers().filter((u) => u.role === "student");

  return (
    <>
      <H1>Студенты ({students.length})</H1>
      <Wrap>
        <Table>
          <thead>
            <tr>
              <Th>Имя</Th>
              <Th>Email</Th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <Td>{s.name}</Td>
                <Td>{s.email}</Td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Wrap>
    </>
  );
};

const H1 = styled.h1`
  margin-top: 0;
`;
const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  background: ${(p) => p.theme.card};
  border-radius: 12px;
`;
const Th = styled.th`
  text-align: left;
  padding: 12px;
  border-bottom: 1px solid ${(p) => p.theme.border};
`;
const Wrap = styled.div`
  overflow-x: auto;
`;
const Td = styled.td`
  padding: 12px;
  border-bottom: 1px solid ${(p) => p.theme.border};
  word-break: break-word;
`;
