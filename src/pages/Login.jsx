import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEnvelope, FaLock } from 'react-icons/fa';

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const API = 'https://zerodha-springboot-backend.onrender.com';

  const handleLogin = async (e) => {

    e.preventDefault();
    setMessage('');
    setLoading(true);

    try {

      const response = await fetch(
        `${API}/api/users/login`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            email: email,
            password: password
          })
        }
      );

      const result = await response.text();

      if (!response.ok) {
        throw new Error(result);
      }

      localStorage.setItem('user', JSON.stringify({
        email: email
      }));

      setMessage(result);

      alert('Login Successful!');

      navigate('/dashboard');

    } catch (error) {

      setMessage(error.message || 'Login failed!');

    } finally {

      setLoading(false);

    }
  };

  return (
    <section className="login-section">

      <div className="login-container">

        <div className="login-header">
          <h2>Welcome Back!</h2>
          <p>Login to access your dashboard</p>
        </div>

        <form onSubmit={handleLogin}>

          <div className="login-input-group">
            <FaEnvelope />

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="login-input-group">
            <FaLock />

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="login-options">

            <label>
              <input type="checkbox" /> Remember Me
            </label>

            <Link to="/forgot-password">
              Forgot Password?
            </Link>

          </div>

          <button
            type="submit"
            className="login-button"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>

          {message && (
            <p style={{ textAlign: 'center', marginTop: '15px' }}>
              {message}
            </p>
          )}

        </form>

        <p className="login-register">
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>

      </div>

    </section>
  );
}

export default Login;