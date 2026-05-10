import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home'; // 
import Tours from './pages/Tours';
import Hotels from './pages/Hotels';
import BusTickets from './pages/BusTickets';
import Checkout from './pages/Checkout';
import Consult from './pages/Consult';
import TourDetails from './pages/TourDetails';
import Register from './pages/Register';
import Login from './pages/Login';
import MyOrders from './pages/MyOrders';

function App() {
  return (
    <div style={{ background: '#f8f9fa', minHeight: '100vh' }}>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tours" element={<Tours />} />
        <Route path="/hotels" element={<Hotels />} />
        <Route path="/bus-tickets" element={<BusTickets />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/consult" element={<Consult />} />
        <Route path="/tours/:id" element={<TourDetails />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/my-orders" element={<MyOrders />} />
      </Routes>
    </div>
  );
}

export default App;