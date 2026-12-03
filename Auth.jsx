import { useState } from 'react';
import { api } from './api.js';

export default function Auth({ onLogin }) {
  const [signup, setSignup] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      onLogin(await api(`/auth/${signup ? 'signup' : 'login'}`, 'POST', form));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={submit}>
      <h2>{signup ? 'Sign Up' : 'Login'}</h2>
      {signup && <input name="name" placeholder="Name" value={form.name} onChange={change} required />}
      <input name="email" type="email" placeholder="Email" value={form.email} onChange={change} required />
      <input name="password" type="password" placeholder="Password" minLength={6} value={form.password} onChange={change} required />
      <button>{signup ? 'Create account' : 'Login'}</button>
      <button type="button" onClick={() => setSignup(!signup)}>
        {signup ? 'Have an account? Login' : 'New user? Sign Up'}
      </button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}
