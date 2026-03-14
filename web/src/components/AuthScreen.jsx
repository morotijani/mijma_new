import { useState } from 'react';
import './AuthScreen.css'; // Create next
import { api } from '../apiClient';

export default function AuthScreen({ onContinue, mode }) {
  const [step, setStep] = useState('phone'); // 'phone' or 'otp'
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (phone.length > 5) {
      setLoading(true);
      setError('');
      try {
        const res = await api.auth.requestOtp(phone);
        if (res.mock_otp) {
          setOtp(res.mock_otp); // Auto-fill for MVP testing purposes
        }
        setStep('otp');
      } catch (err) {
        setError(err.message || 'Failed to send OTP');
      }
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (otp.length === 4) {
      setLoading(true);
      setError('');
      try {
        const res = await api.auth.verifyOtp(phone, otp);
        localStorage.setItem('mijma_token', res.token);
        localStorage.setItem('mijma_userId', res.user.id);
        
        if (res.isNewUser || !res.profile) {
           onContinue('cultural_setup');
        } else {
           onContinue('feed');
        }
      } catch (err) {
        setError(err.message || 'Failed to verify OTP');
      }
      setLoading(false);
    }
  };

  const title = mode === 'signup' ? 'Join the Village' : 'Welcome Back';

  return (
    <div className="auth-container">
      <div className="auth-header">
        <button onClick={() => setStep('phone')} disabled={step === 'phone'} className="back-button">
          {step === 'otp' ? '← Back' : ''}
        </button>
        <button onClick={() => onContinue('welcome')} className="close-button">✕</button>
      </div>

      <div className="auth-content">
        <h1 className="auth-title">{title}</h1>
        
        {step === 'phone' ? (
          <>
            <p className="auth-subtitle">Enter your phone number to continue. We will send an SMS with a confirmation code.</p>
            {error ? <p className="error-text" style={{color: 'red', textAlign: 'center'}}>{error}</p> : null}
            <form onSubmit={handleSendOtp} className="auth-form">
               <div className="phone-input-group">
                  <span className="country-code">+234</span>
                  <input 
                    type="tel" 
                    placeholder="Phone number" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="phone-input"
                    autoFocus
                  />
               </div>
               <button type="submit" className="btn-primary full-width mt-4" disabled={phone.length < 5 || loading}>
                 {loading ? 'Sending...' : 'Send OTP'}
               </button>
            </form>

            <div className="divider">
              <span>OR</span>
            </div>

            <div className="social-auth-area">
               <button className="btn-social google">Continue with Google</button>
               <button className="btn-social facebook">Continue with Facebook</button>
            </div>
          </>
        ) : (
          <>
            <p className="auth-subtitle">We sent a 4-digit code to <strong>+234 {phone}</strong></p>
            {error ? <p className="error-text" style={{color: 'red', textAlign: 'center'}}>{error}</p> : null}
            <form onSubmit={handleVerifyOtp} className="auth-form">
               <input 
                  type="number" 
                  placeholder="0000" 
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="otp-input"
                  maxLength={4}
                  autoFocus
               />
               <button type="submit" className="btn-primary full-width mt-4" disabled={otp.length !== 4 || loading}>
                 {loading ? 'Verifying...' : 'Verify & Continue'}
               </button>
            </form>
            <p className="resend-text">Didn't receive the code? <button type="button" className="btn-link" onClick={handleSendOtp}>Resend</button></p>
          </>
        )}
      </div>
    </div>
  );
}
