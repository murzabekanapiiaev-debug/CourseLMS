import { useState } from 'react'
import styled from 'styled-components'
import { getUsers } from '../api/auth'
import { useAuth } from '../context/AuthContext'
import { useStore } from '../data/useStore'

const today = () => new Date().toISOString().slice(0, 10)

export const Attendance = () => {
  const { user } = useAuth()
  const [records, setRecords] = useStore('lms_attendance', {}) // { date: { studentId: true|false } }
  const [date, setDate] = useState(today())
  const isAdmin = user.role === 'admin'
  const students = getUsers().filter((u) => u.role === 'student')

  const mark = (studentId, present) =>
    setRecords({ ...records, [date]: { ...records[date], [studentId]: present } })

  const statusOf = (value) => (value === undefined ? '—' : value ? 'Был' : 'Не был')

  if (!isAdmin) {
    const dates = Object.keys(records).sort().reverse()
    return (
      <>
        <H1>Моя посещаемость</H1>
        {dates.length === 0 && <P>Отметок пока нет.</P>}
        <Ul>
          {dates.map((d) => (
            <Li key={d}><span>{d}</span><b>{statusOf(records[d][user.id])}</b></Li>
          ))}
        </Ul>
      </>
    )
  }

  return (
    <>
      <H1>Посещаемость</H1>
      <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      <Ul>
        {students.map((s) => (
          <Li key={s.id}>
            <span>{s.name}</span>
            <div>
              <Button $on={records[date]?.[s.id] === true} onClick={() => mark(s.id, true)}>Был</Button>
              <Button $on={records[date]?.[s.id] === false} onClick={() => mark(s.id, false)}>Не был</Button>
            </div>
          </Li>
        ))}
      </Ul>
    </>
  )
}

const H1 = styled.h1`margin-top: 0;`
const P = styled.p`color: ${(p) => p.theme.muted};`
const Input = styled.input`padding: 10px; border-radius: 10px; font: inherit; border: 1px solid ${(p) => p.theme.border}; background: ${(p) => p.theme.card}; color: ${(p) => p.theme.text};`
const Ul = styled.ul`list-style: none; padding: 0; display: flex; flex-direction: column; gap: 8px; max-width: 560px;`
const Li = styled.li`display: flex; justify-content: space-between; align-items: center; padding: 12px 16px; border-radius: 12px; background: ${(p) => p.theme.card}; border: 1px solid ${(p) => p.theme.border};`
const Button = styled.button`margin-left: 8px; padding: 6px 12px; border-radius: 8px; font: inherit; cursor: pointer; border: 1px solid ${(p) => p.theme.border}; background: ${(p) => (p.$on ? p.theme.primary : 'transparent')}; color: ${(p) => (p.$on ? p.theme.bg : p.theme.text)};`
