import './LoginPage.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/api';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    // Wrapped in a <form> so Enter submits; must preventDefault
    // to stop the browser from doing a full-page GET reload.
    if (e && e.preventDefault) e.preventDefault();
    if (submitting) return;
    if (!email.trim() || !password) {
      setError('Por favor preencha email e senha');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      const res = await api.post('/api/v1/auth/login', { email, password });
      localStorage.setItem('token', res.data.access_token);
      window.location.href = '/me';
    } catch (err) {
      const msg =
        (err.response && err.response.data && err.response.data.message) ||
        'Login failed';
      setError(msg);
      setSubmitting(false);
    }
  };

  return (
    <div className='login-container'>
      <div className='logo-row' onClick={() => navigate('/')}>
        <span className='logo-box'>M</span>
        <span className='font-bold text-xl text-gray-700'>Maternar</span>
      </div>
      <p className="login-subtitle">Por favor insira seus dados</p>
      <h2 className="login-title">Login</h2>

      <form onSubmit={handleLogin}>
        <input
          className="login-input"
          placeholder="Email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <input
          className="login-input"
          placeholder="Senha"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        {error && (
          <p className="login-error" style={{ color: '#c0392b', marginBottom: 12 }}>
            {error}
          </p>
        )}
        <button className="login-btn" type="submit" disabled={submitting}>
          {submitting ? 'Entrando...' : 'Login'}
        </button>
      </form>

      <div className="login-links">
        <button
          className="forgot-btn"
          type="button"
          onClick={() => navigate('/forgot-password')}
        >
          Esqueceu a senha?
        </button>
        <button
          className="register-btn"
          type="button"
          onClick={() => navigate('/register')}
        >
          Registrar
        </button>
      </div>


    </div>
  );
};

export default LoginPage;
