import { useState } from 'react';
import { useAdmin } from '../hooks/useAdmin';
import { Calculator, Lock, Eye, EyeOff } from 'lucide-react';
import Button from '../components/ui/Button';

export default function AdminLogin() {
  const { login } = useAdmin();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      const success = login(username, password);
      if (!success) {
        setError('Invalid credentials. Please try again.');
      }
      setLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 p-4 relative overflow-hidden">
      {/* Background orbs */}
      <div className="fixed top-[20%] right-[20%] w-72 h-72 rounded-full bg-primary-500/[0.06] blur-[60px]" />
      <div className="fixed bottom-[20%] left-[15%] w-60 h-60 rounded-full bg-purple-500/[0.06] blur-[50px]" />

      <div className="w-full max-w-md animate-fade-in-up">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-600 to-purple-600 inline-flex items-center justify-center mb-4 shadow-lg shadow-primary-500/25">
            <Calculator size={28} className="text-white" />
          </div>
          <h1 className="text-2xl font-extrabold text-white font-heading">
            calcuto<span className="text-primary-400">.pro</span>
          </h1>
          <p className="text-white/40 text-sm mt-1">Admin Panel</p>
        </div>

        {/* Login Card */}
        <div className="bg-white/[0.06] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-8">
          <div className="flex items-center gap-2 mb-6">
            <Lock size={18} className="text-primary-400" />
            <h2 className="text-lg font-bold text-white">Sign In</h2>
          </div>

          {error && (
            <div className="px-4 py-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-300 text-[13px] mb-5 animate-fade-in-up">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="flex flex-col gap-5">
              <div>
                <label className="block text-[13px] font-semibold text-white/50 mb-1.5">
                  Username
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  placeholder="Enter username"
                  required
                  className="w-full px-4 py-3 bg-white/[0.04] border-2 border-white/[0.08] rounded-lg text-white text-[15px] outline-none transition-colors duration-200 focus:border-primary-500 placeholder:text-white/25"
                />
              </div>

              <div>
                <label className="block text-[13px] font-semibold text-white/50 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Enter password"
                    required
                    className="w-full px-4 py-3 pr-12 bg-white/[0.04] border-2 border-white/[0.08] rounded-lg text-white text-[15px] outline-none transition-colors duration-200 focus:border-primary-500 placeholder:text-white/25"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors p-1"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <Button type="submit" size="lg" fullWidth loading={loading}>
                Sign In to Admin Panel
              </Button>
            </div>
          </form>
        </div>

        <p className="text-center text-white/25 text-xs mt-6">
          Default: admin / calcuto2024
        </p>
      </div>
    </div>
  );
}
