import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axiosConfig';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login', form);
      
      // Зберігаємо токен та дані про юзера
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));

      alert(`Вітаємо, ${res.data.user.username}!`);
      navigate('/'); // Повертаємо на головну
      window.location.reload(); // Оновлюємо, щоб Navbar побачив зміни
    } catch (err) {
      setError(err.response?.data?.error || 'Помилка входу');
    }
  };

  return (
    <div style={containerStyle}>
      <form onSubmit={handleSubmit} style={formStyle}>
        <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Вхід</h2>
        {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
        
        <input 
          type="email" placeholder="Email" required style={inputStyle}
          onChange={e => setForm({...form, email: e.target.value})} 
        />
        <input 
          type="password" placeholder="Пароль" required style={inputStyle}
          onChange={e => setForm({...form, password: e.target.value})} 
        />

        <button type="submit" style={btnStyle}>Увійти</button>
        <p style={{ textAlign: 'center', marginTop: '15px' }}>
          Немає акаунту? <Link to="/register" style={{ color: '#007bff' }}>Зареєструватися</Link>
        </p>
      </form>
    </div>
  );
}

const containerStyle = { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '70vh' };
const formStyle = { background: 'white', padding: '40px', borderRadius: '15px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', width: '100%', maxWidth: '400px' };
const inputStyle = { width: '100%', padding: '12px', marginBottom: '15px', borderRadius: '8px', border: '1px solid #ddd', boxSizing: 'border-box' };
const btnStyle = { width: '100%', padding: '12px', background: '#007bff', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' };