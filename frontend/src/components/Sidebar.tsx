import { 
  ShieldAlert, 
  LayoutDashboard, 
  FileSearch, 
  Activity, 
  BrainCircuit, 
  ScrollText, 
  Settings 
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import clsx from 'clsx';

const NAV_ITEMS = [
  { name: 'Security Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Threat Detection', path: '/threats', icon: ShieldAlert },
  { name: 'File Scanner', path: '/scanner', icon: FileSearch },
  { name: 'Network Monitoring', path: '/network', icon: Activity },
  { name: 'ML Predictions', path: '/predictions', icon: BrainCircuit },
  { name: 'Security Logs', path: '/logs', icon: ScrollText },
  { name: 'Settings', path: '/settings', icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="w-64 border-r border-panel-border bg-panel flex flex-col h-screen shrink-0 relative z-20">
      <div className="p-6 border-b border-panel-border flex items-center space-x-3">
        <div className="p-2 glow-border rounded-lg bg-primary-dark">
          <ShieldAlert className="w-6 h-6 text-neon-blue" />
        </div>
        <h1 className="text-xl font-bold tracking-wider text-white glow-text">
          NexaShield
        </h1>
      </div>
      
      <nav className="flex-1 py-6 px-4 space-y-2 overflow-y-auto">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) => clsx(
              "flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-300 relative overflow-hidden group border",
              isActive 
                ? "bg-primary-darker border-neon-blue/50 text-white shadow-[0_0_15px_rgba(56,189,248,0.2)]" 
                : "border-transparent text-text-muted hover:text-white hover:bg-primary-dark/50"
            )}
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-neon-blue shadow-[0_0_10px_#38bdf8]" />
                )}
                <item.icon className={clsx(
                  "w-5 h-5 transition-colors",
                  isActive ? "text-neon-blue" : "group-hover:text-neon-blue"
                )} />
                <span className="font-medium">{item.name}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
      
      <div className="p-4 border-t border-panel-border m-4 glass-panel flex flex-col items-center">
        <div className="w-full flex items-center justify-between">
          <span className="text-sm font-medium text-text-muted">System Status</span>
          <div className="flex items-center space-x-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber-green opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-cyber-green"></span>
            </span>
            <span className="text-xs text-cyber-green font-bold">SECURE</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
