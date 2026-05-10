import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';

export default function TourDetails() {
  const { id } = useParams(); // Отримуємо цифру з URL (наприклад, 6)
  const [tour, setTour] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/tours`) // Отримуємо всі тури (або додай ендпоінт /tours/${id} на бекенді)
      .then(res => {
        const foundTour = res.data.find(t => t.id === Number(id));
        setTour(foundTour);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div style={{ textAlign: 'center', marginTop: '50px' }}>Завантаження...</div>;
  if (!tour) return <div style={{ textAlign: 'center', marginTop: '50px' }}>Тур не знайдено 😕</div>;

  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', padding: '20px', background: 'white', borderRadius: '15px', boxShadow: '0 5px 15px rgba(0,0,0,0.1)' }}>
      <button onClick={() => navigate(-1)} style={{ marginBottom: '20px', cursor: 'pointer', background: 'none', border: 'none', color: '#007bff' }}>← Назад</button>
      
      <img src={`https://picsum.photos/seed/${tour.id}/800/400`} alt={tour.title} style={{ width: '100%', borderRadius: '10px', marginBottom: '20px' }} />
      
      <h1>{tour.title}</h1>
      <p style={{ fontSize: '18px', color: '#666', lineHeight: '1.6' }}>{tour.description}</p>
      
      <div style={{ marginTop: '30px', padding: '20px', background: '#f8f9fa', borderRadius: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <p style={{ margin: 0, color: '#888' }}>Ціна за особу</p>
          <h2 style={{ margin: 0, color: '#dc3545' }}>{tour.price} грн</h2>
        </div>
        <button 
          onClick={() => navigate('/checkout', { state: { item: tour, type: 'tour' } })}
          style={{ padding: '15px 30px', background: '#007bff', color: 'white', border: 'none', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer' }}
        >
          Забронювати зараз
        </button>
      </div>
    </div>
  );
}