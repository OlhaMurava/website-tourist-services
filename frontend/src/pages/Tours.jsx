import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';

export default function Tours() {
  const [tours, setTours] = useState([]);
  const [filters, setFilters] = useState({ days: '', priceFrom: '', priceTo: '' });
  const [editingTour, setEditingTour] = useState(null); // Стан для модалки редагування
  const navigate = useNavigate();

  
  const user = JSON.parse(localStorage.getItem('user'));
  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    // eslint-disable-next-line react-hooks/immutability
    fetchTours();
  }, []);

  const fetchTours = () => {
    api.get('/tours')
      .then(res => setTours(res.data))
      .catch(err => console.error("Помилка завантаження турів:", err));
  };


  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/tours/${editingTour.id}`, editingTour);
      setEditingTour(null);
      fetchTours(); // Оновлюємо список після редагування
      alert('Тур успішно оновлено! ✅');
    } catch (err) {
      console.error(err);
      alert('Помилка при оновленні туру');
    }
  };

  const filteredTours = tours.filter(tour => {
    const duration = tour.duration || 7; 
    const matchDays = filters.days ? duration >= Number(filters.days) : true;
    const matchPriceFrom = filters.priceFrom ? Number(tour.price) >= Number(filters.priceFrom) : true;
    const matchPriceTo = filters.priceTo ? Number(tour.price) <= Number(filters.priceTo) : true;
    return matchDays && matchPriceFrom && matchPriceTo;
  });

  return (
    <div style={{ maxWidth: '1200px', margin: '40px auto', padding: '0 20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1 style={{ fontSize: '36px', margin: 0 }}>Доступні тури</h1>
        {isAdmin && <span style={{ background: '#ffc107', padding: '5px 15px', borderRadius: '20px', fontWeight: 'bold', fontSize: '14px' }}>Режим Адміна 🛡️</span>}
      </div>

      {/* Блок фільтрів */}
      <div style={{ background: 'white', padding: '25px', borderRadius: '10px', border: '1px solid #eee', marginBottom: '40px' }}>
        <h4 style={{ margin: '0 0 15px 0', color: '#333' }}>Фільтри підбору</h4>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: '20px', alignItems: 'flex-end' }}>
          <div>
            <label style={labelStyle}>Тривалість від (днів)</label>
            <input type="number" placeholder="Мінімум днів" style={inputStyle} onChange={e => setFilters({...filters, days: e.target.value})} />
          </div>
          <div>
            <label style={labelStyle}>Ціна від (грн)</label>
            <input type="number" placeholder="0" style={inputStyle} onChange={e => setFilters({...filters, priceFrom: e.target.value})} />
          </div>
          <div>
            <label style={labelStyle}>Ціна до (грн)</label>
            <input type="number" placeholder="100000" style={inputStyle} onChange={e => setFilters({...filters, priceTo: e.target.value})} />
          </div>
          <button style={filterBtnStyle}>Фільтрувати</button>
        </div>
      </div>

     
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '30px' }}>
        {filteredTours.map(tour => (
          <div key={tour.id} style={cardStyle}>
            <div style={{ 
              height: '200px', 
              backgroundImage: `url('https://picsum.photos/seed/${tour.id}/800/600')`, 
              backgroundSize: 'cover', backgroundPosition: 'center', borderBottom: '1px solid #eee'
            }}></div>
            
            <div style={{ padding: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <h3 style={{ margin: '0 0 10px 0', fontSize: '18px' }}>{tour.title}</h3>
                {isAdmin && (
                  <button 
                    onClick={() => setEditingTour(tour)}
                    style={{ background: '#ffc107', border: 'none', borderRadius: '5px', padding: '5px 8px', cursor: 'pointer' }}
                  >✏️</button>
                )}
              </div>
              <p style={{ fontSize: '14px', color: '#666', height: '40px', overflow: 'hidden' }}>{tour.description}</p>
              <p style={{ fontSize: '14px', margin: '15px 0', color: '#444' }}>
                Тривалість: <b>{tour.duration || 7} днів</b>
              </p>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px' }}>
                <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#dc3545' }}>{tour.price} грн</span>
                <button 
                  style={orderBtnStyle}
                  onClick={() => navigate('/checkout', { state: { item: tour, type: 'tour' } })}
                >Замовити</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      
      {editingTour && (
        <div style={modalOverlayStyle}>
          <div style={modalStyle}>
            <h3 style={{ marginTop: 0 }}>Редагування туру</h3>
            <label style={labelStyle}>Назва туру</label>
            <input 
              style={{...inputStyle, marginBottom: '15px'}} 
              value={editingTour.title} 
              onChange={e => setEditingTour({...editingTour, title: e.target.value})} 
            />
            <label style={labelStyle}>Ціна (грн)</label>
            <input 
              type="number" 
              style={{...inputStyle, marginBottom: '20px'}} 
              value={editingTour.price} 
              onChange={e => setEditingTour({...editingTour, price: e.target.value})} 
            />
            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={handleUpdate} style={{...filterBtnStyle, flex: 1}}>Зберегти</button>
              <button onClick={() => setEditingTour(null)} style={{...filterBtnStyle, background: '#6c757d', flex: 1}}>Скасувати</button>
            </div>
          </div>
        </div>
      )}

      {filteredTours.length === 0 && (
        <p style={{ textAlign: 'center', color: '#888', marginTop: '50px', fontSize: '18px' }}>
          За вашими критеріями турів не знайдено 😔
        </p>
      )}
    </div>
  );
}


const labelStyle = { fontSize: '12px', color: '#666', display: 'block', marginBottom: '5px' };
const inputStyle = { width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '5px', boxSizing: 'border-box' };
const filterBtnStyle = { background: '#007bff', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold', height: '38px' };
const cardStyle = { background: 'white', borderRadius: '10px', overflow: 'hidden', border: '1px solid #eee', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' };
const orderBtnStyle = { background: '#007bff', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' };
const modalOverlayStyle = { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 };
const modalStyle = { background: 'white', padding: '30px', borderRadius: '15px', width: '400px', boxShadow: '0 10px 25px rgba(0,0,0,0.2)' };