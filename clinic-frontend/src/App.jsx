import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import ProfilePage from './pages/ProfilePage'
import Register from './pages/Register'
import './App.css';
import Layout from './components/layout';
import AppointmentsPage from './pages/AppointmentsPage';
import BookAppointment from './pages/BookAppointment';
import HomePage from './pages/HomePage';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminAppointmentsPage from './pages/admin/AdminAppointmentsPage';
import GuestAppointmentPage from './pages/GuestAppointmentPage';
import AdminServicesPage from './pages/admin/AdminServicesPage';
import useAuth from './hooks/useAuth';
import './hooks/Responsive.css'

// Route guard: waits for auth check to complete, then either renders
// children (authenticated, and admin-check passes) or redirects to
// /login. Prevents flash-of-protected-content and stops non-admins
// from reaching /admin/* routes directly by URL.
function ProtectedRoute({ children, adminOnly = false }) {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (adminOnly && user.user_type !== 'admin') {
    return <Navigate to="/" replace />;
  }
  return children;
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/me"
          element={
            <ProtectedRoute>
              <Layout><ProfilePage /></Layout>
            </ProtectedRoute>
          }
        />
        <Route path="/register" element={<Register />} />
        <Route
          path="/appointments"
          element={
            <ProtectedRoute>
              <Layout><AppointmentsPage /></Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/book-appointment"
          element={
            <ProtectedRoute>
              <Layout><BookAppointment /></Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute adminOnly>
              <Layout><AdminDashboard /></Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/appointments"
          element={
            <ProtectedRoute adminOnly>
              <Layout><AdminAppointmentsPage /></Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/services"
          element={
            <ProtectedRoute adminOnly>
              <Layout><AdminServicesPage /></Layout>
            </ProtectedRoute>
          }
        />
        <Route path="/guest-appointment" element={<GuestAppointmentPage />} />
      </Routes>
    </Router>

  );
}

// TODO : adicionar aba de configs

export default App;
