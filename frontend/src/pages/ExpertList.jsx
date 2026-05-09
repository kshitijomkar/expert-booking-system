// Expert List Page 
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/experts';

export default function ExpertList() {
  const [experts, setExperts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchExperts();
  }, [search]);

  const fetchExperts = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await axios.get(`${API_URL}?search=${search}`);
      setExperts(response.data.experts);
    } catch (err) {
      console.error(err);
      setError('Failed to load experts. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <input
        type="text"
        className="search-input"
        placeholder="Search experts by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading ? (
        <div className="loader">Loading experts...</div>
      ) : error ? (
        <div className="error">{error}</div>
      ) : experts.length === 0 ? (
        <div className="empty">No experts found.</div>
      ) : (
        experts.map((expert) => (
          <div 
            key={expert._id} 
            className="expert-card"
            onClick={() => navigate(`/expert/${expert._id}`)}
          >
            <h3>{expert.name}</h3>
            <p>{expert.category} • {expert.experience} years experience</p>
            <p className="rating">⭐ {expert.rating}</p>
          </div>
        ))
      )}
    </div>
  );
}