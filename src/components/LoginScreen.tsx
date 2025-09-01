import React, { useState } from 'react';
import { User, MessageCircle } from 'lucide-react';

interface LoginScreenProps {
  onJoin: (username: string) => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onJoin }) => {
  const [username, setUsername] = useState('');
  const [isAnimating, setIsAnimating] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      setIsLoading(true);
      setIsAnimating(true);
      setTimeout(() => {
        onJoin(username.trim());
      }, 600);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-800 via-blue-900 to-indigo-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Animation Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse-custom"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse-custom" style={{ animationDelay: '1s' }}></div>
      </div>
      
      <div className={`w-full max-w-md transform transition-all duration-300 ${
        isAnimating ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
      } relative z-10`}>
        <div className="glass-strong rounded-3xl p-8 shadow-professional-lg">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full mb-6 shadow-professional">
              <MessageCircle size={36} className="text-white" />
            </div>
            <h1 className="text-4xl font-bold text-white mb-3 tracking-tight">Welcome</h1>
            <p className="text-slate-300 text-lg">Enter your username to join the conversation</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <User size={22} className="text-slate-400" />
              </div>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                className="w-full pl-12 pr-4 py-4 input-professional rounded-xl text-white placeholder-slate-400 focus:outline-none text-lg"
                maxLength={20}
                required
                disabled={isLoading}
              />
            </div>

            <button
              type="submit"
              disabled={!username.trim() || isLoading}
              className="w-full py-4 px-6 btn-primary text-white font-semibold rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-transparent disabled:opacity-50 disabled:cursor-not-allowed text-lg relative overflow-hidden"
            >
              {isLoading ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="typing-dot"></div>
                  <div className="typing-dot"></div>
                  <div className="typing-dot"></div>
                  <span className="ml-2">Joining...</span>
                </div>
              ) : (
                'Join Chat Room'
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-400">
              Connect with people from around the world in real-time
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;