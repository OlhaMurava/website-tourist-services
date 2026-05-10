import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // 1. Додаємо імпорт
import api from '../api/axiosConfig';

export default function BusTickets() {
  const [tickets, setTickets] = useState([]);
  const navigate = useNavigate(); // 2. Ініціалізуємо навігацію

  useEffect(() => {
    api.get('/bus-tickets')
      .then(res => setTickets(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ maxWidth: '1000px', margin: '40px auto', padding: '0 20px' }}>
      <h1 style={{ marginBottom: '30px', fontWeight: 'bold' }}>Квитки на автобус</h1>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {tickets.map(ticket => (
          <div key={ticket.id} style={{ background: 'white', padding: '25px', borderRadius: '12px', border: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
            
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 'bold', fontSize: '18px', color: '#198754' }}>🚌 {ticket.carrier}</div>
              <div style={{ fontSize: '12px', color: '#888', marginTop: '5px' }}>{ticket.bus_model}</div>
            </div>

            <div style={{ flex: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '20px', fontWeight: 'bold' }}>{ticket.departure_city}</div>
                <div style={{ color: '#666' }}>{new Date(ticket.departure_time).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
              </div>
              
              <div style={{ textAlign: 'center', minWidth: '80px', borderBottom: '2px dashed #ccc', paddingBottom: '5px' }}>
                 <span style={{ fontSize: '12px', color: '#999' }}>в дорозі</span>
              </div>

              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: '20px', fontWeight: 'bold' }}>{ticket.arrival_city}</div>
                <div style={{ color: '#666' }}>{new Date(ticket.arrival_time).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
              </div>
            </div>

            <div style={{ flex: 1, textAlign: 'right' }}>
              <div style={{ fontSize: '14px', color: ticket.free_seats < 10 ? '#dc3545' : '#28a745', marginBottom: '5px' }}>
                Залишилось: {ticket.free_seats} місць
              </div>
              <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{ticket.price} грн</div>
              
              {/* 3. Додаємо обробник події onClick */}
              <button 
                onClick={() => navigate('/checkout', { state: { item: ticket, type: 'bus' } })}
                style={{ 
                  marginTop: '10px', 
                  padding: '10px 25px', 
                  background: '#198754', 
                  color: 'white', 
                  border: 'none', 
                  borderRadius: '6px', 
                  fontWeight: 'bold', 
                  cursor: 'pointer' 
                }}
              >
                Обрати місце
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}