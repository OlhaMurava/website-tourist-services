import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';

export default function Hotels() {
  const [hotels, setHotels] = useState([]);
  const [filters, setFilters] = useState({ city: '', stars: 'All', priceMin: '' });
  const [editingHotel, setEditingHotel] = useState(null); 
  const navigate = useNavigate();


  const user = JSON.parse(localStorage.getItem('user'));
  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    // eslint-disable-next-line react-hooks/immutability
    fetchHotels();
  }, []);

  const fetchHotels = () => {
    api.get('/hotels')
      .then(res => setHotels(res.data))
      .catch(err => console.error("Помилка завантаження готелів:", err));
  };

  
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/hotels/${editingHotel.id}`, editingHotel);
      setEditingHotel(null);
      fetchHotels(); // Оновлюємо список
      alert('Дані готелю оновлено в БД! 🏨✨');
    } catch (err) {
      console.error(err);
      alert('Помилка оновлення. Перевірте права доступу.');
    }
  };

  const filteredHotels = hotels.filter(hotel => {
    const matchCity = hotel.location.toLowerCase().includes(filters.city.toLowerCase());
    const matchStars = filters.stars === 'All' ? true : hotel.stars >= Number(filters.stars);
    const matchPrice = filters.priceMin ? hotel.price_per_night >= Number(filters.priceMin) : true;
    return matchCity && matchStars && matchPrice;
  });

  return (
    <div style={{ maxWidth: '1200px', margin: '40px auto', padding: '0 20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1 style={{ fontSize: '36px', margin: 0, fontWeight: 'bold' }}>Доступні готелі</h1>
        {isAdmin && <span style={adminBadgeStyle}>Режим Адміна 🛡️</span>}
      </div>

      {/* Блок фільтрів */}
      <div style={filterBlockStyle}>
        <h4 style={{ margin: '0 0 15px 0', color: '#333', fontWeight: 'bold' }}>Фільтри підбору</h4>
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr auto', gap: '15px', alignItems: 'flex-end' }}>
          <div>
            <label style={labelStyle}>Місто</label>
            <input 
              type="text" 
              placeholder="Наприклад, Київ" 
              style={inputStyle}
              onChange={(e) => setFilters({...filters, city: e.target.value})}
            />
          </div>
          <div>
            <label style={labelStyle}>Зірок від</label>
            <select 
              style={inputStyle}
              onChange={(e) => setFilters({...filters, stars: e.target.value})}
            >
              <option value="All">Усі</option>
              <option value="5">5 зірок</option>
              <option value="4">4 зірки</option>
              <option value="3">3 зірки</option>
            </select>
          </div>
          <div>
            <label style={labelStyle}>Ціна від (грн/ніч)</label>
            <input 
              type="number" 
              style={inputStyle}
              onChange={(e) => setFilters({...filters, priceMin: e.target.value})}
            />
          </div>
          <button style={filterBtnStyle}>Фільтрувати</button>
        </div>
      </div>

      {/* Сітка готелів */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '30px' }}>
        {filteredHotels.map(hotel => (
          <div key={hotel.id} style={cardStyle}>
            <div style={{ 
              height: '220px', 
              backgroundImage: `url('https://picsum.photos/seed/hotel${hotel.id}/800/600')`, 
              backgroundSize: 'cover', 
              backgroundPosition: 'center' 
            }}></div>
            
            <div style={{ padding: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <h3 style={{ margin: '0 0 5px 0', fontSize: '20px', fontWeight: 'bold' }}>{hotel.name}</h3>
                  <p style={{ fontSize: '14px', color: '#888', margin: '0 0 10px 0' }}>
                    {hotel.location} • {hotel.stars} зірок
                  </p>
                </div>
                {isAdmin && (
                  <button 
                    onClick={() => setEditingHotel(hotel)}
                    style={editBtnStyle}
                  >✏️</button>
                )}
              </div>
              
              <p style={{ fontSize: '14px', color: '#666', height: '40px', overflow: 'hidden', lineHeight: '1.4' }}>
                {hotel.description}
              </p>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px' }}>
                <span style={{ fontSize: '22px', fontWeight: 'bold', color: '#28a745' }}>
                  {hotel.price_per_night} грн / ніч
                </span>
                <button 
                  style={orderBtnStyle}
                  onClick={() => navigate('/checkout', { state: { item: hotel, type: 'hotel' } })}
                >
                  Забронювати
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Модальне вікно редагування */}
      {editingHotel && (
        <div style={modalOverlayStyle}>
          <div style={modalStyle}>
            <h3 style={{ marginTop: 0 }}>Редагувати готель</h3>
            
            <label style={labelStyle}>Назва</label>
            <input 
              style={{...inputStyle, marginBottom: '15px'}} 
              value={editingHotel.name} 
              onChange={e => setEditingHotel({...editingHotel, name: e.target.value})} 
            />

            <label style={labelStyle}>Ціна за ніч (грн)</label>
            <input 
              type="number" 
              style={{...inputStyle, marginBottom: '15px'}} 
              value={editingHotel.price_per_night} 
              onChange={e => setEditingHotel({...editingHotel, price_per_night: e.target.value})} 
            />

            <label style={labelStyle}>Опис</label>
            <textarea 
              style={{...inputStyle, height: '80px', marginBottom: '20px', fontFamily: 'inherit'}} 
              value={editingHotel.description} 
              onChange={e => setEditingHotel({...editingHotel, description: e.target.value})} 
            />

            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={handleUpdate} style={{...filterBtnStyle, flex: 1}}>Зберегти</button>
              <button onClick={() => setEditingHotel(null)} style={{...filterBtnStyle, background: '#6c757d', flex: 1}}>Скасувати</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Стилі
const filterBlockStyle = { background: 'white', padding: '25px', borderRadius: '10px', border: '1px solid #eee', marginBottom: '40px' };
const labelStyle = { fontSize: '12px', color: '#666', fontWeight: 'bold', display: 'block', marginBottom: '5px' };
const inputStyle = { width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '5px', boxSizing: 'border-box', outline: 'none' };
const filterBtnStyle = { background: '#007bff', color: 'white', border: 'none', padding: '12px 35px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' };
const cardStyle = { background: 'white', borderRadius: '12px', overflow: 'hidden', border: '1px solid #eee', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' };
const orderBtnStyle = { background: 'transparent', color: '#007bff', border: '1px solid #007bff', padding: '8px 20px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' };
const adminBadgeStyle = { background: '#ffc107', padding: '5px 15px', borderRadius: '20px', fontWeight: 'bold', fontSize: '14px' };
const editBtnStyle = { background: '#ffc107', border: 'none', borderRadius: '5px', padding: '5px 8px', cursor: 'pointer' };
const modalOverlayStyle = { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 };
const modalStyle = { background: 'white', padding: '30px', borderRadius: '15px', width: '450px', boxShadow: '0 10px 25px rgba(0,0,0,0.2)' };