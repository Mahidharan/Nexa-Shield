import { ShieldAlert, AlertTriangle, ShieldCheck, Filter } from 'lucide-react';
import clsx from 'clsx';
import { useState, useEffect } from 'react';
import { getThreats } from '../api';

const severityConfig: Record<string, { color: string, icon: any, bg: string }> = {
  'Critical': { color: 'text-alert-red', icon: ShieldAlert, bg: 'bg-alert-red/20' },
  'Suspicious': { color: 'text-alert-yellow', icon: AlertTriangle, bg: 'bg-alert-yellow/20' },
  'Safe': { color: 'text-cyber-green', icon: ShieldCheck, bg: 'bg-cyber-green/20' },
};

export default function Threats() {
  const [threats, setThreats] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchThreats = async () => {
      try {
        const data = await getThreats();
        setThreats(data);
      } catch (error) {
        console.error("Failed to fetch threats", error);
      } finally {
        setLoading(false);
      }
    };
    fetchThreats();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-wide glow-text">Threat Detection</h1>
          <p className="text-text-muted mt-1">Live monitoring of system events and anomalies</p>
        </div>
        
        <button 
          onClick={() => alert("Advanced filtering is disabled in the current SOC demo mode.")}
          className="flex items-center space-x-2 px-4 py-2 bg-primary-dark border border-panel-border rounded-lg text-text-muted hover:text-white hover:border-neon-blue transition-colors"
        >
          <Filter className="w-4 h-4" />
          <span>Filter Threats</span>
        </button>
      </div>

      <div className="glass-panel overflow-hidden">
        <div className="p-6 border-b border-panel-border flex justify-between">
          <h3 className="text-lg font-bold text-white">Security Event Log</h3>
          {loading && <div className="text-neon-blue animate-pulse text-sm">Loading backend data...</div>}
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-primary-darker/50 text-text-muted uppercase tracking-wider text-xs">
              <tr>
                <th className="px-6 py-4 font-semibold">Threat ID</th>
                <th className="px-6 py-4 font-semibold">Threat Type</th>
                <th className="px-6 py-4 font-semibold">Detection Time</th>
                <th className="px-6 py-4 font-semibold">Severity Level</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-panel-border/50 text-white">
              {threats.map((threat) => {
                const config = severityConfig[threat.severity] || severityConfig['Suspicious'];
                const Icon = config.icon;
                
                return (
                  <tr key={threat.id} className="hover:bg-primary-darker/50 transition-colors group">
                    <td className="px-6 py-4 font-mono text-neon-blue">{threat.id}</td>
                    <td className="px-6 py-4 font-medium">{threat.type}</td>
                    <td className="px-6 py-4 text-text-muted font-mono">{threat.time}</td>
                    <td className="px-6 py-4">
                      <div className={clsx("inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-bold border", config.color, config.bg, `border-${config.color.split('-')[1]}/30`)}>
                        <Icon className="w-3 h-3" />
                        <span>{threat.severity}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={clsx(
                        "text-xs font-semibold px-2 py-1 border border-panel-border rounded",
                        threat.status === 'Blocked' ? 'text-white bg-alert-red/10' : 
                        threat.status === 'Quarantined' ? 'text-white bg-alert-yellow/10' :
                        'text-text-muted bg-primary-dark/30'
                      )}>
                        {threat.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => alert(`Detailed analysis for Threat ${threat.id} is available in the SOC console.`)}
                        className="text-neon-blue text-sm font-medium hover:text-white transition-colors opacity-0 group-hover:opacity-100"
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        
        <div className="p-4 border-t border-panel-border flex items-center justify-between text-sm text-text-muted bg-primary-darker/30">
          <div>Showing 1 to {threats.length} of {threats.length} total threats.</div>
          <div className="flex space-x-2">
            <button 
              onClick={() => alert("You are already on the first page.")}
              className="px-3 py-1 border border-panel-border rounded hover:bg-primary-dark transition-colors opacity-50 cursor-not-allowed"
            >
              Previous
            </button>
            <button 
              onClick={() => alert("No more threat logs matching current filter.")}
              className="px-3 py-1 border border-panel-border rounded hover:bg-primary-dark transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
