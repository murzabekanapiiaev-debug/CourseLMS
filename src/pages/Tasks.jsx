import { useState } from 'react'
import styled from 'styled-components'
import { useAuth } from '../context/AuthContext'
import { useSettings } from '../context/SettingsContext'
import { useStore } from '../data/useStore'
import { Modal } from '../components/Modal'

const taskTypes = ['text', 'link', 'image', 'video', 'file']
const submitTypes = ['text', 'link', 'image', 'file']

export const TaskContent = ({ task }) => {
  switch (task.type) {
    case 'video':
      return <Iframe src={task.content} title={task.title} allowFullScreen />
    case 'image':
      return <Img src={task.content} alt={task.title} />
    case 'link':
    case 'file':
      return <a href={task.content} target="_blank" rel="noreferrer">{task.content}</a>
    default:
      return <P>{task.content}</P>
  }
}

// Admin: create a task (video / link / image / file need a URL, text needs a text)
export const TaskForm = ({ onSave }) => {
  const [form, setForm] = useState({ title: '', type: 'text', content: '', deadline: '' })
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = (e) => {
    e.preventDefault()
    onSave({ ...form, id: Date.now() })
  }

  return (
    <Form onSubmit={handleSubmit}>
      <Input name="title" placeholder="Название" value={form.title} onChange={handleChange} required />
      <Select name="type" value={form.type} onChange={handleChange}>
        {taskTypes.map((type) => <option key={type}>{type}</option>)}
      </Select>
      {form.type === 'text'
        ? <Textarea name="content" placeholder="Текст задания" value={form.content} onChange={handleChange} required />
        : <Input name="content" type="url" placeholder="https://..." value={form.content} onChange={handleChange} required />}
      <Input name="deadline" type="date" value={form.deadline} onChange={handleChange} />
      <Button>Сохранить</Button>
    </Form>
  )
}

// Student: submit a link / file / image / text
export const SubmitForm = ({ onSave }) => {
  const { t } = useSettings()
  const [type, setType] = useState('text')
  const [value, setValue] = useState('')
  const isFile = type === 'file' || type === 'image'
  const handleFile = (e) => setValue(e.target.files[0]?.name || '')
  const handleSubmit = (e) => {
    e.preventDefault()
    onSave({ type, value })
  }

  return (
    <Form onSubmit={handleSubmit}>
      <Select value={type} onChange={(e) => { setType(e.target.value); setValue('') }}>
        {submitTypes.map((item) => <option key={item}>{item}</option>)}
      </Select>
      {isFile
        ? <Input type="file" accept={type === 'image' ? 'image/*' : undefined} onChange={handleFile} required />
        : type === 'link'
          ? <Input type="url" placeholder="https://..." value={value} onChange={(e) => setValue(e.target.value)} required />
          : <Textarea placeholder="Ваш ответ" value={value} onChange={(e) => setValue(e.target.value)} required />}
      <Button>{t('submit')}</Button>
    </Form>
  )
}

export const Tasks = () => {
  const { user } = useAuth()
  const { t } = useSettings()
  const [tasks, setTasks] = useStore('lms_tasks', [])
  const [subs, setSubs] = useStore('lms_subs', [])
  const [modal, setModal] = useState(null) // null | { kind: 'create' } | { kind: 'submit', task }
  const isAdmin = user.role === 'admin'

  const addTask = (task) => {
    setTasks([...tasks, task])
    setModal(null)
  }
  const deleteTask = (id) => setTasks(tasks.filter((task) => task.id !== id))
  const addSubmission = (task, data) => {
    setSubs([...subs, { ...data, id: Date.now(), taskId: task.id, userId: user.id, userName: user.name }])
    setModal(null)
  }

  return (
    <>
      <Header>
        <H1>{t('tasks')}</H1>
        {isAdmin && <Button onClick={() => setModal({ kind: 'create' })}>+ {t('add')}</Button>}
      </Header>

      {tasks.length === 0 && <P>{isAdmin ? 'Заданий нет. Добавьте первое.' : 'Заданий пока нет.'}</P>}

      {tasks.map((task) => {
        const taskSubs = subs.filter((s) => s.taskId === task.id && (isAdmin || s.userId === user.id))
        return (
          <Article key={task.id}>
            <H3>{task.title} <Small>{task.type}{task.deadline && `, до ${task.deadline}`}</Small></H3>
            <TaskContent task={task} />
            <Ul>
              {taskSubs.map((s) => (
                <Li key={s.id}>{isAdmin && `${s.userName}: `}{s.type} — {s.value}</Li>
              ))}
            </Ul>
            {isAdmin
              ? <Button onClick={() => deleteTask(task.id)}>Удалить</Button>
              : <Button onClick={() => setModal({ kind: 'submit', task })}>{t('submit')}</Button>}
          </Article>
        )
      })}

      {modal?.kind === 'create' && (
        <Modal title="Новое задание" onClose={() => setModal(null)}>
          <TaskForm onSave={addTask} />
        </Modal>
      )}
      {modal?.kind === 'submit' && (
        <Modal title={modal.task.title} onClose={() => setModal(null)}>
          <SubmitForm onSave={(data) => addSubmission(modal.task, data)} />
        </Modal>
      )}
    </>
  )
}

const Header = styled.header`display: flex; justify-content: space-between; align-items: center;`
const H1 = styled.h1`margin: 0;`
const H3 = styled.h3`margin: 0 0 8px;`
const Small = styled.small`color: ${(p) => p.theme.muted}; font-weight: 400;`
const P = styled.p`color: ${(p) => p.theme.muted};`
const Article = styled.article`max-width: 680px; margin-top: 16px; padding: 20px; border-radius: 14px; background: ${(p) => p.theme.card}; border: 1px solid ${(p) => p.theme.border};`
const Iframe = styled.iframe`width: 100%; aspect-ratio: 16 / 9; border: 0; border-radius: 10px;`
const Img = styled.img`max-width: 100%; border-radius: 10px;`
const Ul = styled.ul`padding-left: 18px; color: ${(p) => p.theme.muted};`
const Li = styled.li`margin: 4px 0;`
const Form = styled.form`display: flex; flex-direction: column; gap: 12px;`
const Input = styled.input`padding: 10px; border-radius: 10px; font: inherit; border: 1px solid ${(p) => p.theme.border}; background: ${(p) => p.theme.bg}; color: ${(p) => p.theme.text};`
const Select = styled.select`padding: 10px; border-radius: 10px; font: inherit; border: 1px solid ${(p) => p.theme.border}; background: ${(p) => p.theme.bg}; color: ${(p) => p.theme.text};`
const Textarea = styled.textarea`min-height: 90px; padding: 10px; border-radius: 10px; font: inherit; border: 1px solid ${(p) => p.theme.border}; background: ${(p) => p.theme.bg}; color: ${(p) => p.theme.text};`
const Button = styled.button`padding: 10px 16px; border: 0; border-radius: 10px; font: inherit; font-weight: 800; cursor: pointer; background: ${(p) => p.theme.primary}; color: ${(p) => p.theme.bg};`
