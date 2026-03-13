import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldAlert, Lock, Mail, User, ShieldCheck } from 'lucide-react';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setError('Please complete all security clearance fields.');
      return;
    }
    
    // Save to local storage mock
    localStorage.setItem('nexashield_user', JSON.stringify({ name, email, password }));
    localStorage.setItem('nexashield_auth', 'true');
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-bg-main flex flex-col justify-center items-center p-6 relative overflow-hidden">
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-neon-blue/10 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center mb-8">
          <div className="p-3 glow-border rounded-xl bg-primary-dark mb-4">
            <ShieldAlert className="w-10 h-10 text-neon-blue" />
          </div>
          <h1 className="text-3xl font-bold tracking-wider text-white glow-text text-center">Operator Clearance</h1>
          <p className="text-text-muted mt-2 text-center">Provision new NexaShield analyst account</p>
        </div>

        <div className="glass-panel p-8 cursor-default border-t-4 border-t-neon-blue">
          
          {error && (
            <div className="mb-4 p-3 bg-alert-red/10 border border-alert-red border-l-4 rounded text-alert-red text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-muted mb-1">Analyst Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-text-muted" />
                </div>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border border-panel-border rounded-lg bg-primary-dark text-white placeholder-text-muted focus:outline-none focus:ring-1 focus:ring-neon-blue focus:border-neon-blue transition-all"
                  placeholder="John Doe"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-muted mb-1">Clearance Email</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-text-muted" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border border-panel-border rounded-lg bg-primary-dark text-white placeholder-text-muted focus:outline-none focus:ring-1 focus:ring-neon-blue focus:border-neon-blue transition-all"
                  placeholder="analyst@nexashield.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-muted mb-1">Secure Passcode</label>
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

            <div className="pt-2">
              <button 
                type="submit" 
                className="w-full flex items-center justify-center py-3 px-4 border border-neon-blue/50 rounded-lg shadow-sm text-sm font-bold text-neon-blue bg-primary-dark hover:bg-neon-blue/10 hover:border-neon-blue hover:shadow-[0_0_15px_rgba(56,189,248,0.3)] transition-all focus:outline-none"
              >
                Provision Account
                <ShieldCheck className="ml-2 w-4 h-4" />
              </button>
            </div>
          </form>
          
          <div className="mt-6 text-center text-sm text-text-muted">
            Already have an active clearance?{' '}
            <Link to="/login" className="text-neon-blue hover:text-white transition-colors">Authenticate</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
