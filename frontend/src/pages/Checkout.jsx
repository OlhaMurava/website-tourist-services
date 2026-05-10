import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';

export default function Checkout() {
  const { state } = useLocation();
  const navigate = useNavigate();
  
  // Стани для форми та статусу
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  // Перевірка, чи прийшли дані з попередньої сторінки
  if (!state || !state.item) {
    return (
      <div style={{ padding: '100px', textAlign: 'center' }}>
        <h2>Будь ласка, оберіть послугу (тур, готель або квиток)</h2>
        <button onClick={() => navigate('/')} style={btnBackStyle}>На головну</button>
      </div>
    );
  }

  // Визначаємо назву та ціну залежно від типу об'єкта
  const itemName = state.item.carrier || state.item.name || state.item.title || "Послуга TRAVEL";
  const itemPrice = state.item.price || state.item.price_per_night || 0;
  const itemType = state.type === 'bus' ? 'Автобусний квиток' : 'Бронювання';

  const handlePayment = async (e) => {
    e.preventDefault(); 
    setLoading(true);
    setStatus('💳 Обробка платежу та бронювання місця...');

    try {
      // Відправляємо запит на бекенд
      const response = await api.post('/checkout/process', {
        email: email,
        itemName: itemName,
        price: itemPrice,
        type: state.type,
        itemId: state.item.id // ПЕРЕДАЄМО ID ДЛЯ ЗМЕНШЕННЯ МІСЦЬ
      });

      if (response.data.success) {
        setStatus(`✅ Успішно! Місце заброньовано. Лист надіслано на ${email}`);
        // Повертаємо на головну через 4 секунди
        setTimeout(() => navigate('/'), 4000);
      }
    } catch (err) {
      console.error("Payment error:", err);
      // Виводимо повідомлення про помилку з бекенда (наприклад, "Місць немає")
      const serverMessage = err.response?.data?.error || 'Помилка з\'єднання з сервером';
      setStatus(`❌ ${serverMessage}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={containerStyle}>
      <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Оформлення замовлення</h2>
      
      <div style={layoutStyle}>
        {/* Інформація про замовлення */}
        <div style={infoBoxStyle}>
          <h3 style={{ marginTop: 0 }}>Деталі послуги</h3>
          <p><strong>Тип:</strong> {itemType}</p>
          <p><strong>Об'єкт:</strong> {itemName}</p>
          {state.item.departure_city && (
            <p><strong>Маршрут:</strong> {state.item.departure_city} → {state.item.arrival_city}</p>
          )}
          <hr style={{ border: 'none', borderTop: '1px solid #eee', margin: '15px 0' }} />
          <div style={{ fontSize: '22px', fontWeight: 'bold', color: '#198754' }}>
            До сплати: {itemPrice} грн
          </div>
        </div>

        {/* Форма оплати */}
        <div style={formBoxStyle}>
          <form onSubmit={handlePayment}>
            <div style={{ marginBottom: '15px' }}>
              <label style={labelStyle}>Ваш Email (для отримання квитка) *</label>
              <input 
                type="email" 
                placeholder="example@gmail.com" 
                style={inputStyle} 
                required 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div style={cardMockupStyle}>
              <label style={labelStyle}>Дані банківської картки *</label>
              <input 
                type="text" 
                placeholder="0000 0000 0000 0000" 
                pattern="\d{16}" 
                title="Введіть 16 цифр номера картки"
                style={inputStyle} 
                required 
              />
              <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                <input type="text" placeholder="MM/YY" pattern="\d{2}/\d{2}" style={inputStyle} required />
                <input type="password" placeholder="CVC" pattern="\d{3}" style={inputStyle} required />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading} 
              style={{ ...payBtnStyle, background: loading ? '#ccc' : '#007bff' }}
            >
              {loading ? 'Зачекайте...' : `Сплатити ${itemPrice} грн`}
            </button>
          </form>

          {status && (
            <div style={{ 
              marginTop: '20px', 
              padding: '12px', 
              borderRadius: '8px',
              textAlign: 'center',
              fontWeight: 'bold',
              background: status.includes('✅') ? '#d4edda' : '#f8d7da',
              color: status.includes('✅') ? '#155724' : '#721c24',
              border: `1px solid ${status.includes('✅') ? '#c3e6cb' : '#f5c6cb'}`
            }}>
              {status}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// СТИЛІ
const containerStyle = { maxWidth: '900px', margin: '40px auto', padding: '0 20px', fontFamily: 'sans-serif' };
const layoutStyle = { display: 'flex', gap: '30px', flexWrap: 'wrap' };
const infoBoxStyle = { flex: '1', minWidth: '300px', background: '#fff', padding: '25px', borderRadius: '12px', border: '1px solid #eee', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' };
const formBoxStyle = { flex: '1.2', minWidth: '300px', background: '#fff', padding: '25px', borderRadius: '12px', border: '1px solid #eee', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' };
const labelStyle = { display: 'block', fontSize: '13px', fontWeight: 'bold', color: '#666', marginBottom: '5px' };
const inputStyle = { width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px', boxSizing: 'border-box', outline: 'none' };
const cardMockupStyle = { background: '#f8f9fa', padding: '15px', borderRadius: '10px', marginBottom: '20px' };
const payBtnStyle = { width: '100%', padding: '15px', color: '#fff', border: 'none', borderRadius: '10px', fontWeight: 'bold', fontSize: '16px', cursor: 'pointer' };
const btnBackStyle = { marginTop: '20px', padding: '10px 20px', background: '#6c757d', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' };