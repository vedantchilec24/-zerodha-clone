import React, { useState } from 'react';
import { FaEnvelope, FaArrowLeft, FaLock, FaKey } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';

function ForgotPassword() {

  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const navigate = useNavigate();

  // STEP 1: SEND OTP

  const handleSendOtp = async (e) => {

    e.preventDefault();
    setLoading(true);
    setMessage('');
    setError('');

    try {

      const response = await fetch(
        'https://zerodha-springboot-backend.onrender.com/api/users/forgot-password',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ email })
        }
      );

      const result = await response.text();

      if (!response.ok) {
        throw new Error(result);
      }

      setMessage('OTP sent successfully! Please check your Gmail.');
      setStep(2);

    } catch (err) {

      setError(err.message);

    } finally {

      setLoading(false);

    }
  };


  // STEP 2: VERIFY OTP

  const handleVerifyOtp = async (e) => {

    e.preventDefault();
    setLoading(true);
    setMessage('');
    setError('');

    try {

      const response = await fetch(
        'https://zerodha-springboot-backend.onrender.com/api/users/verify-otp',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ email, otp })
        }
      );

      const result = await response.text();

      if (!response.ok) {
        throw new Error(result);
      }

      setMessage('OTP verified successfully!');
      setStep(3);

    } catch (err) {

      setError(err.message);

    } finally {

      setLoading(false);

    }
  };


  // STEP 3: RESET PASSWORD

  const handleResetPassword = async (e) => {

    e.preventDefault();

    setMessage('');
    setError('');

    if (newPassword.length < 8) {
      setError('Password must contain at least 8 characters!');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match!');
      return;
    }

    setLoading(true);

    try {

      const response = await fetch(
        'https://zerodha-springboot-backend.onrender.com/api/users/reset-password',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            email,
            newPassword
          })
        }
      );

      const result = await response.text();

      if (!response.ok) {
        throw new Error(result);
      }

      setMessage('Password reset successfully!');

      setTimeout(() => {
        navigate('/login');
      }, 2000);

    } catch (err) {

      setError(err.message);

    } finally {

      setLoading(false);

    }
  };


  return (

    <div className="forgot-page">

      <div className="forgot-card">

        <div className="forgot-icon">
          {step === 1 && <FaEnvelope />}
          {step === 2 && <FaKey />}
          {step === 3 && <FaLock />}
        </div>

        <div className="forgot-heading">

          <h2>
            {step === 1 && 'Forgot Password?'}
            {step === 2 && 'Verify OTP'}
            {step === 3 && 'Create New Password'}
          </h2>

          <p>
            {step === 1 && 'Enter your registered email address.'}
            {step === 2 && `Enter the OTP sent to ${email}`}
            {step === 3 && 'Enter your new password below.'}
          </p>

        </div>


        {/* STEP 1 */}

        {step === 1 && (

          <form onSubmit={handleSendOtp}>

            <div className="forgot-input">

              <FaEnvelope />

              <input
                type="email"
                placeholder="Enter Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

            </div>

            <button
              type="submit"
              className="forgot-btn"
              disabled={loading}
            >
              {loading ? 'Sending OTP...' : 'Send OTP'}
            </button>

          </form>

        )}


        {/* STEP 2 */}

        {step === 2 && (

          <form onSubmit={handleVerifyOtp}>

            <div className="forgot-input">

              <FaKey />

              <input
                type="text"
                placeholder="Enter 6 Digit OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                maxLength="6"
                pattern="[0-9]{6}"
                required
              />

            </div>

            <button
              type="submit"
              className="forgot-btn"
              disabled={loading}
            >
              {loading ? 'Verifying...' : 'Verify OTP'}
            </button>

            <button
              type="button"
              className="forgot-btn"
              style={{ marginTop: '10px', background: '#777' }}
              onClick={() => {
                setStep(1);
                setOtp('');
                setMessage('');
                setError('');
              }}
            >
              Change Email
            </button>

          </form>

        )}


        {/* STEP 3 */}

        {step === 3 && (

          <form onSubmit={handleResetPassword}>

            <div className="forgot-input">

              <FaLock />

              <input
                type="password"
                placeholder="Enter New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                minLength="8"
              />

            </div>

            <div className="forgot-input">

              <FaLock />

              <input
                type="password"
                placeholder="Confirm New Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                minLength="8"
              />

            </div>

            <button
              type="submit"
              className="forgot-btn"
              disabled={loading}
            >
              {loading ? 'Resetting...' : 'Reset Password'}
            </button>

          </form>

        )}


        {message && (

          <p style={{
            textAlign: 'center',
            marginTop: '15px',
            color: 'green'
          }}>
            {message}
          </p>

        )}


        {error && (

          <p style={{
            textAlign: 'center',
            marginTop: '15px',
            color: 'red'
          }}>
            {error}
          </p>

        )}


        <Link to="/login" className="forgot-back">
          <FaArrowLeft /> Back to Login
        </Link>

      </div>

    </div>

  );

}

export default ForgotPassword;