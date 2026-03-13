import { Bell, Search, User } from 'lucide-react';

export default function Topbar() {
  return (
    <header className="h-20 border-b border-panel-border bg-panel/80 backdrop-blur-md flex items-center justify-between px-6 shrink-0 relative z-20">
      
      <div className="flex-1 flex items-center">
        <div className="relative w-96">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-text-muted" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-panel-border rounded-lg bg-primary-darker/50 text-text-main placeholder-text-muted focus:outline-none focus:ring-1 focus:ring-neon-blue focus:border-neon-blue transition-all sm:text-sm"
            placeholder="Search threats, IPs, or logs..."
          />
        </div>
      </div>

      <div className="flex items-center space-x-6">
        <button 
          onClick={() => alert("No critical zero-day alerts pending.")}
          className="relative p-2 rounded-full hover:bg-primary-dark transition-colors group"
        >
          <span className="absolute top-1 right-1 block h-2.5 w-2.5 rounded-full ring-2 ring-panel bg-alert-red animate-pulse"></span>
          <Bell className="h-6 w-6 text-text-muted group-hover:text-white transition-colors" />
        </button>
        
        <div className="flex items-center space-x-3 border-l border-panel-border pl-6">
          <div className="flex flex-col text-right">
            <span className="text-sm font-semibold text-white">
              {localStorage.getItem('nexashield_user') ? JSON.parse(localStorage.getItem('nexashield_user') as string).name : 'Security Admin'}
            </span>
            <span className="text-xs text-text-muted">SOC Analyst Mode</span>
          </div>
          <button 
            onClick={() => {
              localStorage.removeItem('nexashield_auth');
              window.location.href = '/';
            }}
            title="Sign Out"
            className="h-10 w-10 rounded-full flex items-center justify-center bg-primary-dark border border-neon-blue/30 hover:bg-alert-red/10 hover:border-alert-red transition-colors overflow-hidden group"
          >
            <User className="h-6 w-6 text-neon-blue group-hover:text-alert-red transition-colors" />
          </button>
        </div>
      </div>
      
    </header>
  );
}
