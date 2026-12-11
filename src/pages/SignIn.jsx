
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './signIn.css';

function SignIn() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { signIn } = useAuth();
  const navigate = useNavigate();

  // Handle sign in form
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !password.trim()) {
      alert('Please fill all the fields.');
      return;
    }

    signIn(name.trim(), email.trim());
    navigate('/');
  };

  return (
    <section className="signin-section">
      <div className="signin-card">

        <div className="signin-logo">❧ HerHive</div>
        <p className="signin-tagline">YOUR STYLE. YOUR STORY.</p>

        <h2>Welcome Back</h2>
        <p className="signin-description">
          Sign in and discover your style.
        </p>

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="signin-submit">
            SIGN IN
          </button>
        </form>

        <p className="signin-note">
          Welcome to HerHive ✨
        </p>
      </div>
    </section>
  );
}

export default SignIn;
