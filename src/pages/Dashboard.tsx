import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { LogOut } from 'lucide-react';

export function Dashboard() {
  const { user, userType, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <nav className="border-b border-white/10 p-6">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-white flex items-center justify-center">
              <span className="font-bold text-black text-xl">X</span>
            </div>
            <span className="text-2xl font-bold tracking-tight">Xcode Plus</span>
          </div>

          <button
            onClick={handleSignOut}
            className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/20 hover:bg-white/10 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </nav>

      <div className="max-w-[1400px] mx-auto p-6 lg:p-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-4">
            Welcome {userType === 'client' ? 'Client' : 'Developer'}!
          </h1>
          <p className="text-white/60">Email: {user?.email}</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-6 border border-white/10 bg-white/[0.02]">
            <h3 className="font-bold mb-2">Profile Status</h3>
            <p className="text-white/60 text-sm">Complete your profile to get started</p>
            <button className="mt-4 px-4 py-2 bg-white text-black text-sm hover:bg-white/90 transition-colors">
              Complete Profile
            </button>
          </div>

          {userType === 'client' && (
            <div className="p-6 border border-white/10 bg-white/[0.02]">
              <h3 className="font-bold mb-2">Post a Contract</h3>
              <p className="text-white/60 text-sm">Find the perfect developer for your project</p>
              <button className="mt-4 px-4 py-2 bg-white/5 border border-white/20 text-sm hover:bg-white/10 transition-colors">
                Create Contract
              </button>
            </div>
          )}

          {userType === 'developer' && (
            <div className="p-6 border border-white/10 bg-white/[0.02]">
              <h3 className="font-bold mb-2">Browse Contracts</h3>
              <p className="text-white/60 text-sm">Find exciting projects to work on</p>
              <button className="mt-4 px-4 py-2 bg-white/5 border border-white/20 text-sm hover:bg-white/10 transition-colors">
                View Contracts
              </button>
            </div>
          )}

          <div className="p-6 border border-white/10 bg-white/[0.02]">
            <h3 className="font-bold mb-2">Messages</h3>
            <p className="text-white/60 text-sm">0 unread messages</p>
            <button className="mt-4 px-4 py-2 bg-white/5 border border-white/20 text-sm hover:bg-white/10 transition-colors">
              View Messages
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
