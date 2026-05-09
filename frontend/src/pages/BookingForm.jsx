// Booking Form Page 
import { useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import axios from 'axios';
import { useState } from 'react';

// Form Validation Schema
const schema = yup.object().shape({
  name: yup.string().required('Full name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  phone: yup.string().required('Phone number is required').min(10, 'Must be at least 10 digits'),
  notes: yup.string(),
});

export default function BookingForm() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // If user navigates directly to /book without selecting a slot, send them back
  if (!state?.expert) {
    navigate('/');
    return null;
  }

  const { expert, date, timeSlot } = state;

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setSubmitError('');

    try {
      const payload = {
        expert: expert._id,
        date,
        timeSlot,
        ...data
      };
      
      await axios.post('http://localhost:5000/api/bookings', payload);
      
      alert('Success! Your session is booked.');
      navigate('/my-bookings'); // Redirect to their bookings

    } catch (err) {
      // ⚠ CRITICAL: Handling the Race Condition (409 Conflict)
      if (err.response?.status === 409) {
        setSubmitError('Sorry! Someone just booked this exact slot. Please go back and select another.');
      } else {
        setSubmitError(err.response?.data?.message || 'Something went wrong. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="form-container" style={{ maxWidth: '500px', margin: '0 auto' }}>
      <button className="btn btn-outline" style={{ marginBottom: '20px' }} onClick={() => navigate(-1)}>← Back</button>
      
      <h2 className="page-title">Confirm Booking</h2>
      <p className="page-subtitle">
        Booking a session with <strong>{expert.name}</strong> on <strong>{date}</strong> at <strong>{timeSlot}</strong>.
      </p>

      {submitError && (
        <div style={{ padding: '15px', background: '#fee2e2', color: '#dc2626', borderRadius: '8px', marginBottom: '20px', fontWeight: '500' }}>
          {submitError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="input-group">
          <label>Full Name</label>
          <input type="text" className="form-input" placeholder="John Doe" {...register('name')} />
          {errors.name && <span className="error-text">{errors.name.message}</span>}
        </div>

        <div className="input-group">
          <label>Email Address</label>
          <input type="email" className="form-input" placeholder="john@example.com" {...register('email')} />
          {errors.email && <span className="error-text">{errors.email.message}</span>}
        </div>

        <div className="input-group">
          <label>Phone Number</label>
          <input type="tel" className="form-input" placeholder="+1 234 567 8900" {...register('phone')} />
          {errors.phone && <span className="error-text">{errors.phone.message}</span>}
        </div>

        <div className="input-group">
          <label>Notes for the Expert (Optional)</label>
          <textarea className="form-input" rows="3" placeholder="What would you like to discuss?" {...register('notes')}></textarea>
        </div>

        <button type="submit" className="btn" disabled={isSubmitting}>
          {isSubmitting ? 'Confirming...' : 'Confirm Booking'}
        </button>
      </form>
    </div>
  );
}