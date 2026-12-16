import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { signUp } from '../api/auth'
import { useAuth } from '../context/AuthContext'
import { useSettings } from '../context/SettingsContext'
import { AuthCard, Button, Form, Input, P } from '../components/AuthCard'

export const SignUp = () => {
  const { login } = useAuth()
  const { t } = useSettings()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const { token } = await signUp(form)
      login(token)
      navigate('/app')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthCard title={t('signUp')} footer={<>Уже есть аккаунт? <Link to="/signin">{t('signIn')}</Link></>}>
      <Form onSubmit={handleSubmit}>
        <Input name="name" placeholder="Имя" value={form.name} onChange={handleChange} required />
        <Input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <Input name="password" type="password" placeholder="Пароль (от 6 символов)" minLength={6} value={form.password} onChange={handleChange} required />
        {error && <P role="alert">{error}</P>}
        <Button disabled={loading}>{t('signUp')}</Button>
      </Form>
    </AuthCard>
  )
}
