import React, { useState } from 'react';
import { FaUser, FaEnvelope, FaPhone, FaLock } from 'react-icons/fa';

function Signup() {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: ''
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage('');

    if (formData.password !== formData.confirmPassword) {
      setMessage('Passwords do not match!');
      return;
    }

    setLoading(true);

    try {

      const response = await fetch('https://zerodha-springboot-backend.onrender.com/api/users/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          mobile: formData.mobile,
          password: formData.password
        })
      });

      const result = await response.text();

      if (!response.ok) {
        throw new Error(result);
      }

      setMessage(result);

      setFormData({
        name: '',
        email: '',
        mobile: '',
        password: '',
        confirmPassword: ''
      });

    } catch (error) {

      setMessage(error.message || 'Registration failed!');

    } finally {

      setLoading(false);

    }
  };

  return (
    <div className="signup-page">

      <div className="signup-card">

        <div className="signup-heading">
          <h2>Create Your Account</h2>
          <p>Start your investment journey today.</p>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="signup-input">
            <FaUser />
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="signup-input">
            <FaEnvelope />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="signup-input">
            <FaPhone />
            <input
              type="tel"
              name="mobile"
              placeholder="Mobile Number"
              value={formData.mobile}
              onChange={handleChange}
              pattern="[0-9]{10}"
              maxLength="10"
              required
            />
          </div>

          <div className="signup-input">
            <FaLock />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              minLength="6"
              required
            />
          </div>

          <div className="signup-input">
            <FaLock />
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              minLength="6"
              required
            />
          </div>

          <button
            type="submit"
            className="signup-btn"
            disabled={loading}
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>

          {message && (
            <p style={{ marginTop: '15px', textAlign: 'center' }}>
              {message}
            </p>
          )}

        </form>

        <p className="signup-login">
          Already have an account? <a href="/login">Login</a>
        </p>

        <p className="signup-demo-note">
          Your account details will be saved securely.
        </p>

      </div>

    </div>
  );
}

export default Signup;