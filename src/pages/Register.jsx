import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../style/Register.css';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { signup, loginWithGoogle, loginWithGithub } = useAuth();
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setError('');
  
  // Validation...
  
  setLoading(true);
  
  try {
    await signup(formData.email, formData.password);
    navigate('/dashboard');
  } catch (error) {
    setError(getErrorMessage(error.code));
    setLoading(false);
  }
};

  const handleGoogleRegister = async () => {
    try {
      await loginWithGoogle();
      navigate('/dashboard');
    } catch (error) {
      setError(getErrorMessage(error.code));
    }
  };

  const handleGithubRegister = async () => {
    try {
      await loginWithGithub();
      navigate('/dashboard');
    } catch (error) {
      setError(getErrorMessage(error.code));
    }
  };

  const getErrorMessage = (errorCode) => {
    switch (errorCode) {
      case 'auth/email-already-in-use':
        return 'An account already exists with this email';
      case 'auth/invalid-email':
        return 'Invalid email address';
      case 'auth/weak-password':
        return 'Password is too weak. Use at least 6 characters';
      case 'auth/operation-not-allowed':
        return 'Email/password accounts are not enabled';
      default:
        return 'Failed to create account. Please try again';
    }
  };

  return (
    <div className="register">
      <div className="container">
        <div className="register-card">
          <div className="register-header">
            <h1 className="page-title">Create Account</h1>
            <p className="page-subtitle">Join our community of readers and writers</p>
          </div>

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <form className="register-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                placeholder="Enter your full name"
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                placeholder="Enter your email"
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                required
                placeholder="Create a password"
                disabled={loading}
              />
              <small className="password-hint">
                Must be at least 6 characters long
              </small>
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                required
                placeholder="Confirm your password"
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="agreeTerms"
                  checked={formData.agreeTerms}
                  onChange={handleInputChange}
                  required
                  disabled={loading}
                />
                <span>
                  I agree to the{' '}
                  <Link to="/terms" className="link">
                    Terms and Conditions
                  </Link>{' '}
                  and{' '}
                  <Link to="/privacy" className="link">
                    Privacy Policy
                  </Link>
                </span>
              </label>
            </div>

            <button 
              type="submit" 
              className="btn-register"
              disabled={loading}
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>

            <div className="register-divider">
              <span>Or sign up with</span>
            </div>

            <div className="social-register">
              <button 
                type="button" 
                className="btn-social google"
                onClick={handleGoogleRegister}
                disabled={loading}
              >
                <span className="social-icon">G</span>
                Sign up with Google
              </button>
              <button 
                type="button" 
                className="btn-social github"
                onClick={handleGithubRegister}
                disabled={loading}
              >
                <span className="social-icon">GH</span>
                Sign up with GitHub
              </button>
            </div>

            <div className="register-footer">
              <p>
                Already have an account?{' '}
                <Link to="/login" className="link">
                  Sign in
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;