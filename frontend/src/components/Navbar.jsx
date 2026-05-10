import { Link, useLocation, useNavigate } from 'react-router-dom';

const navStyles = {
  header: { 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    padding: '15px 40px', 
    background: '#fff', 
    borderBottom: '1px solid #eee',
    position: 'sticky',
    top: 0,
    zIndex: 1000
  },
  logo: { 
    fontWeight: '900', 
    fontSize: '24px', 
    color: '#000', 
    textDecoration: 'none', 
    letterSpacing: '1px' 
  },
  navGroup: { display: 'flex', gap: '25px' },
  navLink: (isActive) => ({
    textDecoration: 'none', 
    color: isActive ? '#000' : '#666', 
    fontSize: '14px', 
    fontWeight: isActive ? '700' : '500',
    transition: '0.3s'
  }),
  authGroup: { display: 'flex', gap: '12px', alignItems: 'center' },
  btnOutline: { 
    padding: '8px 16px', 
    borderRadius: '6px', 
    border: '1px solid #ddd', 
    background: 'transparent', 
    cursor: 'pointer', 
    fontSize: '13px' 
  },
  btnBlue: { 
    padding: '8px 16px', 
    borderRadius: '6px', 
    border: '1px solid #007bff', 
    color: '#007bff',
    background: 'transparent', 
    cursor: 'pointer', 
    fontSize: '13px',
    fontWeight: 'bold'
  },
  btnGreen: { 
    padding: '8px 16px', 
    borderRadius: '6px', 
    border: 'none', 
    background: '#198754', 
    color: '#fff', 
    cursor: 'pointer', 
    fontSize: '13px',
    fontWeight: 'bold'
  }
};

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate(); 

  return (
    <header style={navStyles.header}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '50px' }}>
        <Link to="/" style={navStyles.logo}>TRAVEL</Link>
        
        <nav style={navStyles.navGroup}>
          <Link to="/consult" style={navStyles.navLink(location.pathname === '/consult')}>AI-помічник</Link>
          <Link to="/tours" style={navStyles.navLink(location.pathname === '/tours')}>Перелік турів</Link>
          <Link to="/hotels" style={navStyles.navLink(location.pathname === '/hotels')}>Перелік готелів</Link>
          <Link to="/bus-tickets" style={navStyles.navLink(location.pathname === '/bus-tickets')}>Квитки на автобус</Link>
        </nav>
      </div>

      <div style={navStyles.authGroup}>
        <button 
          style={navStyles.btnOutline} 
          onClick={() => navigate('/my-orders')}
        >
          Мої замовлення
        </button>
        
        <button 
          style={navStyles.btnBlue} 
          onClick={() => navigate('/login')} 
        >
          Вхід
        </button>
        
        <button 
          style={navStyles.btnGreen} 
          onClick={() => navigate('/register')} 
        >
          Реєстрація
        </button>
      </div>
    </header>
  );
}