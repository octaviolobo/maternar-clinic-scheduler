import './Register.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/api';

const RegisterPage = () => {
    const [phone, setPhone] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        // Wrapped in a <form>; preventDefault stops the native
        // page reload that would otherwise wipe React state.
        if (e && e.preventDefault) e.preventDefault();
        if (submitting) return;

        if (!firstName.trim() || !lastName.trim() || !email.trim() ||
            !phone.trim() || !password || !confirmPassword) {
            setError('Por favor preencha todos os campos');
            return;
        }
        if (password !== confirmPassword) {
            setError('As senhas não coincidem');
            return;
        }
        if (password.length < 6) {
            setError('A senha deve ter pelo menos 6 caracteres');
            return;
        }

        setError('');
        setSubmitting(true);
        try {
            await api.post('/api/v1/auth/register', {
                first_name: firstName,
                last_name: lastName,
                phone_number: phone,
                email: email,
                password: password
            });
            alert('Registro bem-sucedido');
            navigate('/login');
        } catch (err) {
            const msg =
                (err.response && err.response.data && err.response.data.message) ||
                'Erro ao registrar';
            setError(msg);
            setSubmitting(false);
        }
    };

    return (
        <div className='register-container'>
            <h2 className="register-title">Registrar</h2>
            <form onSubmit={handleRegister} style={{ width: '100%' }}>
                <input
                    className="register-input"
                    placeholder="Nome"
                    value={firstName}
                    onChange={e => setFirstName(e.target.value)}
                />
                <input
                    className="register-input"
                    placeholder="Sobrenome"
                    value={lastName}
                    onChange={e => setLastName(e.target.value)}
                />
                <input
                    className="register-input"
                    placeholder="Telefone"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                />
                <input
                    className="register-input"
                    placeholder="Email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                />
                <input
                    className="register-input"
                    placeholder="Senha"
                    type="password"
                    autoComplete="new-password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                />
                <input
                    className="register-input"
                    placeholder="Confirmar Senha"
                    type="password"
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)}
                />
                {error && (
                    <p style={{ color: '#c0392b', marginBottom: 12 }}>{error}</p>
                )}
                <button className="register-btn" type="submit" disabled={submitting}>
                    {submitting ? 'Registrando...' : 'Registrar'}
                </button>
            </form>
        </div>
    );
};

export default RegisterPage;
