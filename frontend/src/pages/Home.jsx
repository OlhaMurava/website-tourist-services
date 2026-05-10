import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div style={{ textAlign: 'center', padding: '100px 20px', background: 'white' }}>
      <h1 style={{ fontSize: '48px', fontWeight: '900', marginBottom: '20px' }}>ПОДОРОЖУЙТЕ РАЗОМ З TRAVEL</h1>
      <p style={{ fontSize: '18px', color: '#666', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px' }}>
        Ми пропонуємо найкращі авторські тури Україною, затишні готелі та незабутні враження.
      </p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
        <Link to="/tours" style={{ padding: '15px 30px', background: '#007bff', color: 'white', textDecoration: 'none', borderRadius: '8px', fontWeight: 'bold' }}>
          Дивитися тури
        </Link>
        <Link to="/hotels" style={{ padding: '15px 30px', border: '1px solid #007bff', color: '#007bff', textDecoration: 'none', borderRadius: '8px', fontWeight: 'bold' }}>
          Шукати готелі
        </Link>
      </div>
      
      <div style={{ marginTop: '60px' }}>
        <img src="https://picsum.photos/seed/travelhome/1200/400" alt="Travel" style={{ borderRadius: '20px', maxWidth: '100%', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} />
      </div>
    </div>
  );
}