import CartIcon from './CartIcon';
import React, { useState } from 'react';
import logoImage from '../asset/Givenchy SA_id1NNdwJGB_0.svg';
import Footer from './Footer';
import { useAuth } from '../context/AuthContext';

const SignIn = ({
  onBack,
  onContactClick,
  onCartClick,
  cartItemCount = 0, // default count
  onProfileClick,
  onSearchClick,
  onMenuClick,
  onLogoClick,
  onSignInSuccess,
}) => {
  const { login, signup, loginWithGoogle } = useAuth();

  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Email/password submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      if (mode === 'login') {
        await login(email, password);
        setSuccess('✅ Logged in successfully!');
        setTimeout(() => {
          if (onSignInSuccess) onSignInSuccess();
          if (onBack) onBack();
        }, 1000);
      } else {
        await signup(email, password, fullName);
        setSuccess('✅ Account created! You can now sign in.');
        setTimeout(() => setMode('login'), 2000);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Google login — redirects to Google
  const handleGoogleLogin = async () => {
    setError('');
    setGoogleLoading(true);
    try {
      await loginWithGoogle();
      // Page will redirect to Google — no need to do anything else here
    } catch (err) {
      setError('Google login failed. Please try again.');
      setGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Navbar */}
      <header className="w-full fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <nav className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex-1 flex items-center">
              <button onClick={onBack} className="text-sm font-medium tracking-wider uppercase hover:opacity-70 transition-opacity luxury-ease">
                ← Back
              </button>
            </div>
            <div className="flex-1 flex justify-center">
              <button onClick={onLogoClick} className="cursor-pointer hover:opacity-70 transition-opacity luxury-ease" aria-label="Home">
                <img src={logoImage} alt="Givenchy" className="w-auto h-8 md:h-10 object-contain" />
              </button>
            </div>
            <div className="flex-1 flex items-center justify-end gap-6">
              <CartIcon onClick={onCartClick} count={cartItemCount} />
              <button onClick={onProfileClick} className="hover:opacity-70 transition-opacity luxury-ease" aria-label="Profile">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </button>
              <button onClick={onSearchClick} className="hover:opacity-70 transition-opacity luxury-ease" aria-label="Search">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              <button onClick={onMenuClick} className="flex items-center gap-2 hover:opacity-70 transition-opacity luxury-ease" aria-label="Menu">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
                <span className="text-sm font-medium tracking-wider uppercase hidden sm:inline">MENU</span>
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 pt-20 pb-0">
        <div className="max-w-md mx-auto px-6 py-16">
          <h1 className="text-4xl md:text-5xl font-light tracking-widest uppercase text-center mb-16">
            MY GIVENCHY ACCOUNT
          </h1>

          {/* Google Login Button */}
          <button
            onClick={handleGoogleLogin}
            disabled={googleLoading}
            className="w-full bg-white border-2 border-black text-black hover:bg-black hover:text-white transition-colors luxury-ease mb-4 flex items-center justify-center gap-3 py-4 px-6 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ borderRadius: 0 }}
          >
            <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="none">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>
            <span className="text-sm font-bold uppercase tracking-wider">
              {googleLoading ? 'Redirecting...' : 'Continue with Google'}
            </span>
          </button>

          {/* Divider */}
          <div className="flex items-center gap-4 my-8">
            <div className="flex-1 h-px bg-gray-200"></div>
            <span className="text-xs font-medium tracking-wider uppercase text-gray-500">or</span>
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>

          {/* Toggle Login / Signup */}
          <div className="flex mb-8 border border-black">
            <button
              onClick={() => { setMode('login'); setError(''); setSuccess(''); }}
              className={`flex-1 py-3 text-sm font-medium tracking-wider uppercase transition-colors ${mode === 'login' ? 'bg-black text-white' : 'bg-white text-black hover:bg-gray-100'}`}
            >
              Sign In
            </button>
            <button
              onClick={() => { setMode('signup'); setError(''); setSuccess(''); }}
              className={`flex-1 py-3 text-sm font-medium tracking-wider uppercase transition-colors ${mode === 'signup' ? 'bg-black text-white' : 'bg-white text-black hover:bg-gray-100'}`}
            >
              Create Account
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 text-sm">
              {error}
            </div>
          )}

          {/* Success Message */}
          {success && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-700 text-sm">
              {success}
            </div>
          )}

          {/* Email/Password Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {mode === 'signup' && (
              <div>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Full Name"
                  required
                  className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition-colors luxury-ease text-sm"
                />
              </div>
            )}
            <div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                required
                className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition-colors luxury-ease text-sm"
              />
            </div>
            <div>
              <input
                type="password" autoComplete='new-password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                required
                minLength={6}
                className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition-colors luxury-ease text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-6 bg-black text-white hover:bg-gray-800 transition-colors luxury-ease text-sm font-medium tracking-wider uppercase disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default SignIn;