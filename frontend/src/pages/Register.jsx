import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axiosConfig';

export default function Register() {
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/auth/register', form);
      alert('Реєстрація успішна! Тепер увійдіть.');
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.error || 'Помилка реєстрації');
    }
  };

  return (
    <div style={containerStyle}>
      <form onSubmit={handleSubmit} style={formStyle}>
        <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Реєстрація</h2>
        
        {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}

        <input 
          type="text" placeholder="Ваше ім'я" required
          style={inputStyle} onChange={e => setForm({...form, username: e.target.value})} 
        />
        <input 
          type="email" placeholder="Email" required
          style={inputStyle} onChange={e => setForm({...form, email: e.target.value})} 
        />
        <input 
          type="password" placeholder="Пароль" required
          style={inputStyle} onChange={e => setForm({...form, password: e.target.value})} 
        />

        <button type="submit" style={btnStyle}>Зареєструватися</button>
        
        <p style={{ textAlign: 'center', marginTop: '15px', fontSize: '14px' }}>
          Вже маєте акаунт? <Link to="/login" style={{ color: '#007bff' }}>Увійти</Link>
        </p>
      </form>
    </div>
  );
}


const containerStyle = { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' };
const formStyle = { background: 'white', padding: '40px', borderRadius: '15px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', width: '100%', maxWidth: '400px' };
const inputStyle = { width: '100%', padding: '12px', marginBottom: '15px', borderRadius: '8px', border: '1px solid #ddd', outline: 'none', boxSizing: 'border-box' };
const btnStyle = { width: '100%', padding: '12px', background: '#007bff', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' };