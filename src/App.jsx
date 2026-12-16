import { SettingsProvider } from './context/SettingsContext'
import { AuthProvider } from './context/AuthContext'
import { AppRouter } from './routes/AppRouter'

export const App = () => (
  <SettingsProvider>
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
  </SettingsProvider>
)
