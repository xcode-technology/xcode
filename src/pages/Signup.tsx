import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'motion/react';
import { ArrowRight, Mail, Lock, Users, Code } from 'lucide-react';
import { UserType } from '../lib/supabase';

export function Signup() {
  const [step, setStep] = useState<'type' | 'details'>('type');
  const [userType, setUserType] = useState<UserType | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const handleTypeSelect = (type: UserType) => {
    setUserType(type);
    setStep('details');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    if (!userType) {
      setError('Please select account type');
      return;
    }

    setLoading(true);

    const { error } = await signUp(email, password, userType);

    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      // Redirect to profile setup
      navigate(`/setup-profile?type=${userType}`);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-2xl"
      >
        <Link to="/" className="flex items-center gap-2 mb-8 justify-center">
          <div className="w-10 h-10 bg-white flex items-center justify-center">
            <span className="font-bold text-black text-xl">X</span>
          </div>
          <span className="text-2xl font-bold tracking-tight">Xcode Plus</span>
        </Link>

        <div className="border border-white/20 p-8 bg-white/[0.02]">
          {step === 'type' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <h1 className="text-3xl font-bold mb-2">Join Xcode Plus</h1>
              <p className="text-white/60 mb-8">Choose your account type</p>

              <div className="grid md:grid-cols-2 gap-6">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleTypeSelect('client')}
                  className="p-8 border-2 border-white/20 hover:border-white/40 hover:bg-white/5 transition-all text-left group"
                >
                  <div className="w-16 h-16 bg-white/10 flex items-center justify-center mb-4 group-hover:bg-white/20 transition-colors">
                    <Users className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">I'm a Client</h3>
                  <p className="text-white/60">
                    Looking to hire elite developers for my projects
                  </p>
                  <div className="mt-6 flex items-center gap-2 text-sm">
                    Get started
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleTypeSelect('developer')}
                  className="p-8 border-2 border-white/20 hover:border-white/40 hover:bg-white/5 transition-all text-left group"
                >
                  <div className="w-16 h-16 bg-white/10 flex items-center justify-center mb-4 group-hover:bg-white/20 transition-colors">
                    <Code className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">I'm a Developer</h3>
                  <p className="text-white/60">
                    Ready to work on exciting projects and grow my career
                  </p>
                  <div className="mt-6 flex items-center gap-2 text-sm">
                    Get started
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.button>
              </div>

              <div className="mt-8 text-center text-sm text-white/60">
                Already have an account?{' '}
                <Link to="/login" className="text-white hover:underline">
                  Sign in
                </Link>
              </div>
            </motion.div>
          )}

          {step === 'details' && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <button
                onClick={() => setStep('type')}
                className="text-white/60 hover:text-white mb-6 text-sm flex items-center gap-2"
              >
                ← Back
              </button>

              <h1 className="text-3xl font-bold mb-2">Create Account</h1>
              <p className="text-white/60 mb-8">
                {userType === 'client' ? 'Client' : 'Developer'} Account
              </p>

              {error && (
                <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block mb-2 text-sm">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/20 text-white placeholder:text-white/30 focus:outline-none focus:border-white/40 transition-colors"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block mb-2 text-sm">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/20 text-white placeholder:text-white/30 focus:outline-none focus:border-white/40 transition-colors"
                      placeholder="At least 6 characters"
                    />
                  </div>
                </div>

                <div>
                  <label className="block mb-2 text-sm">Confirm Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                    <input
                      type="password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/20 text-white placeholder:text-white/30 focus:outline-none focus:border-white/40 transition-colors"
                      placeholder="Re-enter password"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-white text-black font-medium hover:bg-white/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? 'Creating account...' : 'Create Account'}
                  {!loading && <ArrowRight className="w-5 h-5" />}
                </button>

                <p className="text-xs text-white/50 text-center">
                  By creating an account, you agree to our Terms of Service and Privacy Policy
                </p>
              </form>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
