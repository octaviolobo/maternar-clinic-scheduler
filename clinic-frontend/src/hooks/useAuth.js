import { useState, useEffect } from 'react';
import api from '../api/api';

function useAuth() {
  const [user, setUser] = useState(null);
  // `loading` lets callers distinguish "still checking token" from
  // "checked and definitely not logged in" so they can avoid a
  // flash of protected content or an infinite loading spinner.
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const token = localStorage.getItem('token');
    if (!token) {
      setUser(null);
      setLoading(false);
      return () => {
        cancelled = true;
      };
    }
    api.get('/api/v1/auth/me')
      .then(res => {
        if (cancelled) return;
        setUser(res.data.user);
      })
      .catch(() => {
        if (cancelled) return;
        setUser(null);
      })
      .finally(() => {
        if (cancelled) return;
        setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const logout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  return { user, loading, logout };
}
export default useAuth;
