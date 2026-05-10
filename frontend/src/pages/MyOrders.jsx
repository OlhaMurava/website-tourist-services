import { useState, useEffect } from 'react';
import api from '../api/axiosConfig';

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/immutability
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await api.get('/checkout/my-orders');
      setOrders(res.data);
    // eslint-disable-next-line no-unused-vars
    } catch (err) {
      console.error("Помилка завантаження замовлень");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (id) => {
    if (window.confirm("Ви впевнені, що хочете скасувати це замовлення?")) {
      try {
        await api.delete(`/checkout/my-orders/${id}`);
        setOrders(orders.filter(order => order.id !== id)); // Миттєво видаляємо зі списку
        alert("Замовлення скасовано ❌");
      // eslint-disable-next-line no-unused-vars
      } catch (err) {
        alert("Не вдалося скасувати замовлення");
      }
    }
  };

  if (loading) return <p style={{ textAlign: 'center', marginTop: '50px' }}>Завантаження...</p>;

  return (
    <div style={{ maxWidth: '900px', margin: '40px auto', padding: '0 20px' }}>
      <h2 style={{ marginBottom: '30px' }}>📦 Мої замовлення</h2>
      
      {orders.length === 0 ? (
        <div style={emptyStyle}>
          <p>У вас ще немає замовлень.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {orders.map(order => (
            <div key={order.id} style={orderCardStyle}>
              <div>
                <span style={typeBadgeStyle(order.item_type)}>{order.item_type.toUpperCase()}</span>
                <h3 style={{ margin: '10px 0 5px 0' }}>{order.item_name}</h3>
                <p style={{ color: '#666', fontSize: '14px' }}>Дата замовлення: {new Date(order.created_at).toLocaleDateString()}</p>
              </div>
              
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#28a745', marginBottom: '10px' }}>
                  {order.total_price} грн
                </div>
                <button 
                  onClick={() => handleCancel(order.id)}
                  style={cancelBtnStyle}
                >
                  Скасувати
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Стилі
const orderCardStyle = { background: 'white', padding: '20px', borderRadius: '12px', border: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' };
const cancelBtnStyle = { background: '#fff', color: '#dc3545', border: '1px solid #dc3545', padding: '8px 15px', borderRadius: '6px', cursor: 'pointer', fontWeight: '500', transition: '0.3s' };
const emptyStyle = { textAlign: 'center', padding: '50px', background: '#f9f9f9', borderRadius: '15px', color: '#888' };
const typeBadgeStyle = (type) => ({ fontSize: '10px', padding: '3px 8px', borderRadius: '4px', color: 'white', background: type === 'tour' ? '#007bff' : type === 'hotel' ? '#ffc107' : '#17a2b8' });