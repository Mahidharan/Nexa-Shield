import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldAlert, Lock, Mail, ArrowRight } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please provide email and password.');
      return;
    }

    // Verify localStorage fallback
    const storedUser = localStorage.getItem('nexashield_user');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      if (user.email === email && user.password === password) {
        localStorage.setItem('nexashield_auth', 'true');
        navigate('/dashboard');
        return;
      }
    }
    
    // Default demo login
    if (email === 'admin@nexashield.com' && password === 'admin') {
      localStorage.setItem('nexashield_auth', 'true');
      localStorage.setItem('nexashield_user', JSON.stringify({ name: 'Security Admin', email }));
      navigate('/dashboard');
    } else {
      setError('Invalid credentials. (Hint: Try admin@nexashield.com / admin)');
    }
  };

  return (
    <div className="min-h-screen bg-bg-main flex flex-col justify-center items-center p-6 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-blue/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-highlight/10 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center mb-8">
          <div className="p-3 glow-border rounded-xl bg-primary-dark mb-4">
            <ShieldAlert className="w-10 h-10 text-neon-blue" />
          </div>
          <h1 className="text-3xl font-bold tracking-wider text-white glow-text text-center">NexaShield</h1>
          <p className="text-text-muted mt-2 text-center">AI Powered Threat Detection Platform</p>
        </div>

        <div className="glass-panel p-8">
          <h2 className="text-xl font-bold text-white mb-6">Security Authorization</h2>
          
          {error && (
            <div className="mb-4 p-3 bg-alert-red/10 border border-alert-red border-l-4 rounded text-alert-red text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-text-muted mb-1">Analyst Email</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-text-muted" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border border-panel-border rounded-lg bg-primary-dark text-white placeholder-text-muted focus:outline-none focus:ring-1 focus:ring-neon-blue focus:border-neon-blue transition-all"
                  placeholder="admin@nexashield.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-muted mb-1">Passcode</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-text-muted" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border border-panel-border rounded-lg bg-primary-dark text-white placeholder-text-muted focus:outline-none focus:ring-1 focus:ring-neon-blue focus:border-neon-blue transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="w-full flex items-center justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-neon-blue/80 hover:bg-neon-blue hover:shadow-[0_0_15px_#38bdf8] transition-all focus:outline-none"
            >
              Initialize Session
              <ArrowRight className="ml-2 w-4 h-4" />
            </button>
          </form>
          
          <div className="mt-6 text-center text-sm text-text-muted">
            Don't have an operator clearance?{' '}
            <Link to="/register" className="text-neon-blue hover:text-white transition-colors">Request Access</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
