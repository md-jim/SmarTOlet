import React, { useState } from 'react';
import { FiEye, FiEyeOff, FiCheckCircle, FiXCircle } from 'react-icons/fi';
import './SignUp.css';

const SignUp = ({ onClose, onSwitchToLogin }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Password strength calculation
  const calculatePasswordStrength = (pass) => {
    let strength = 0;
    if (pass.length >= 8) strength++;
    if (pass.match(/[a-z]/) && pass.match(/[A-Z]/)) strength++;
    if (pass.match(/[0-9]/)) strength++;
    if (pass.match(/[^a-zA-Z0-9]/)) strength++;
    return strength;
  };

  const getPasswordStrengthText = (strength) => {
    switch(strength) {
      case 0: return 'Very Weak';
      case 1: return 'Weak';
      case 2: return 'Fair';
      case 3: return 'Good';
      case 4: return 'Strong';
      default: return 'Very Weak';
    }
  };

  const getPasswordStrengthColor = (strength) => {
    switch(strength) {
      case 0: return '#e74c3c';
      case 1: return '#e67e22';
      case 2: return '#f39c12';
      case 3: return '#3498db';
      case 4: return '#27ae60';
      default: return '#e74c3c';
    }
  };

  const getPasswordStrengthWidth = (strength) => {
    return (strength / 4) * 100;
  };

  const passwordStrength = calculatePasswordStrength(password);
  const passwordsMatch = password === confirmPassword && password !== '';
  const isPasswordValid = passwordStrength >= 2;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords don't match!");
      return;
    }
    if (passwordStrength < 2) {
      alert("Please use a stronger password!");
      return;
    }
    if (!agreeTerms) {
      alert("Please agree to the terms and conditions");
      return;
    }
    console.log('Sign Up:', { fullName, email, password });
    alert(`Account created successfully!\nWelcome ${fullName}`);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        
        <div className="modal-header">
          <h2>Create Account</h2>
          <p>Sign up to get started</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input 
              type="text" 
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <div className="password-input-wrapper">
              <input 
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                required
              />
              <button 
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
            
            {/* Password Strength Indicator */}
            {password && (
              <div className="password-strength">
                <div className="strength-bar">
                  <div 
                    className="strength-fill"
                    style={{ 
                      width: `${getPasswordStrengthWidth(passwordStrength)}%`,
                      background: getPasswordStrengthColor(passwordStrength)
                    }}
                  ></div>
                </div>
                <div className="strength-text" style={{ color: getPasswordStrengthColor(passwordStrength) }}>
                  {getPasswordStrengthText(passwordStrength)}
                </div>
                <ul className="password-requirements">
                  <li className={password.length >= 8 ? 'valid' : 'invalid'}>
                    {password.length >= 8 ? <FiCheckCircle /> : <FiXCircle />}
                    At least 8 characters
                  </li>
                  <li className={/[a-z]/.test(password) && /[A-Z]/.test(password) ? 'valid' : 'invalid'}>
                    {/[a-z]/.test(password) && /[A-Z]/.test(password) ? <FiCheckCircle /> : <FiXCircle />}
                    Uppercase & lowercase letters
                  </li>
                  <li className={/[0-9]/.test(password) ? 'valid' : 'invalid'}>
                    {/[0-9]/.test(password) ? <FiCheckCircle /> : <FiXCircle />}
                    Contains a number
                  </li>
                  <li className={/[^a-zA-Z0-9]/.test(password) ? 'valid' : 'invalid'}>
                    {/[^a-zA-Z0-9]/.test(password) ? <FiCheckCircle /> : <FiXCircle />}
                    Contains a special character
                  </li>
                </ul>
              </div>
            )}
          </div>

          <div className="form-group">
            <label>Confirm Password</label>
            <div className="password-input-wrapper">
              <input 
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your password"
                required
              />
              <button 
                type="button"
                className="password-toggle"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
            {confirmPassword && (
              <div className={`password-match ${passwordsMatch ? 'match' : 'mismatch'}`}>
                {passwordsMatch ? <FiCheckCircle /> : <FiXCircle />}
                {passwordsMatch ? 'Passwords match' : 'Passwords do not match'}
              </div>
            )}
          </div>

          <div className="form-options">
            <label className="checkbox-label">
              <input 
                type="checkbox" 
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
              />
              I agree to the <a href="#">Terms & Conditions</a>
            </label>
          </div>

          <button 
            type="submit" 
            className="submit-btn"
            disabled={!passwordsMatch || passwordStrength < 2 || !agreeTerms}
          >
            Sign Up
          </button>
        </form>

        <div className="modal-footer">
          <p>Already have an account? <button onClick={onSwitchToLogin} className="switch-link">Login</button></p>
        </div>

        <div className="social-login">
          <p>Or sign up with</p>
          <div className="social-icons">
            <button className="social-btn google">G</button>
            <button className="social-btn facebook">f</button>
            <button className="social-btn apple">A</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;