// Expert Detail Page 
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { io } from 'socket.io-client';

const socket = io('http://localhost:5000');

export default function ExpertDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [expert, setExpert] = useState(null);
  const [bookedSlots, setBookedSlots] = useState([]); // Array of {date, timeSlot}
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();

    // REAL-TIME LISTENER: Listen for anyone else booking a slot
    socket.on('slotBooked', (data) => {
      if (data.expertId === id) {
        setBookedSlots((prev) => [...prev, { date: data.date, timeSlot: data.timeSlot }]);
      }
    });

    // Cleanup listener when component unmounts
    return () => socket.off('slotBooked');
  }, [id]);

  const fetchData = async () => {
    try {
      // Fetch expert details AND already booked slots concurrently
      const [expertRes, bookedRes] = await Promise.all([
        axios.get(`http://localhost:5000/api/experts/${id}`),
        axios.get(`http://localhost:5000/api/bookings/expert/${id}`)
      ]);
      setExpert(expertRes.data);
      setBookedSlots(bookedRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Helper to check if a specific slot on a specific date is booked
  const isSlotBooked = (date, timeSlot) => {
    return bookedSlots.some(slot => slot.date === date && slot.timeSlot === timeSlot);
  };

  const handleBookClick = (date, timeSlot) => {
    // Pass the selected expert, date, and time to the booking form via state
    navigate('/book', { state: { expert, date, timeSlot } });
  };

  if (loading) return <div className="loader">Loading expert details...</div>;
  if (!expert) return <div className="error">Expert not found.</div>;

  return (
    <div className="detail-container">
      <button className="back-btn" onClick={() => navigate('/')}>← Back</button>
      <h2>{expert.name}</h2>
      <p className="subtitle">{expert.category} • {expert.experience} yrs exp • ⭐ {expert.rating}</p>

      <h3 className="slots-title">Available Time Slots</h3>
      
      {Object.entries(expert.availableSlots).map(([date, slots]) => (
        <div key={date} className="date-group">
          <h4>📅 {date}</h4>
          <div className="slots-grid">
            {slots.map((time) => {
              const booked = isSlotBooked(date, time);
              return (
                <button
                  key={time}
                  disabled={booked}
                  className={`slot-btn ${booked ? 'booked' : 'available'}`}
                  onClick={() => handleBookClick(date, time)}
                >
                  {time} {booked ? '(Booked)' : ''}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}