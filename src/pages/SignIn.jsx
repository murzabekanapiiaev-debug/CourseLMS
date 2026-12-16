import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { signIn } from '../api/auth'
import { useAuth } from '../context/AuthContext'
import { useSettings } from '../context/SettingsContext'
import { AuthCard, Button, Form, Input, P } from '../components/AuthCard'

export const SignIn = () => {
  const { login } = useAuth()
  const { t } = useSettings()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const { token } = await signIn(form)
      login(token)
      navigate('/app')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthCard title={t('signIn')} footer={<>Нет аккаунта? <Link to="/signup">{t('signUp')}</Link></>}>
      <Form onSubmit={handleSubmit}>
        <Input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <Input name="password" type="password" placeholder="Пароль" value={form.password} onChange={handleChange} required />
        {error && <P role="alert">{error}</P>}
        <Button disabled={loading}>{t('signIn')}</Button>
      </Form>
    </AuthCard>
  )
}
