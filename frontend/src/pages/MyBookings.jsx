import { useState } from 'react';
import axios from 'axios';

export default function MyBookings() {
  const [email, setEmail] = useState('');
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const fetchBookings = async (e) => {
    e.preventDefault();
    if (!email) return;
    
    setLoading(true);
    try {
      const response = await axios.get(`http://localhost:5000/api/bookings?email=${email}`);
      setBookings(response.data);
      setSearched(true);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h2 className="page-title">My Bookings</h2>
      <p className="page-subtitle">Enter your email to view your session history.</p>

      <form onSubmit={fetchBookings} style={{ display: 'flex', gap: '10px', marginBottom: '30px' }}>
        <input 
          type="email" 
          className="form-input" 
          placeholder="Enter your email..." 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit" className="btn" style={{ width: 'auto' }}>
          {loading ? 'Searching...' : 'Find'}
        </button>
      </form>

      {searched && bookings.length === 0 && (
        <div style={{ textAlign: 'center', color: '#64748b', padding: '40px' }}>
          No bookings found for this email.
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {bookings.map((booking) => (
          <div key={booking._id} className="expert-card" style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h3 style={{ fontSize: '18px' }}>Session with {booking.expert.name}</h3>
              <p style={{ color: '#64748b', fontSize: '14px', marginTop: '4px' }}>
                📅 {booking.date} • ⏰ {booking.timeSlot}
              </p>
            </div>
            <div>
              <span className={`badge ${booking.status.toLowerCase()}`}>
                {booking.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}