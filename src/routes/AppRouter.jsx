import { Navigate, Route, Routes } from 'react-router-dom'
import { ProtectedRoute } from '../components/ProtectedRoute'
import { Layout } from '../components/Layout'
import { Landing } from '../pages/Landing'
import { About } from '../pages/About'
import { SignIn } from '../pages/SignIn'
import { SignUp } from '../pages/SignUp'
import { Dashboard } from '../pages/Dashboard'
import { Tasks } from '../pages/Tasks'
import { Calendar } from '../pages/Calendar'
import { Attendance } from '../pages/Attendance'
import { Students } from '../pages/Students'

export const AppRouter = () => (
  <Routes>
    <Route path="/" element={<Landing />} />
    <Route path="/about" element={<About />} />
    <Route path="/signin" element={<SignIn />} />
    <Route path="/signup" element={<SignUp />} />

    <Route element={<ProtectedRoute />}>
      <Route element={<Layout />}>
        <Route path="/app" element={<Dashboard />} />
        <Route path="/app/tasks" element={<Tasks />} />
        <Route path="/app/calendar" element={<Calendar />} />
        <Route path="/app/attendance" element={<Attendance />} />
        <Route element={<ProtectedRoute roles={['admin']} />}>
          <Route path="/app/students" element={<Students />} />
        </Route>
      </Route>
    </Route>

    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
)
