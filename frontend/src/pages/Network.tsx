import { Activity, ServerCrash, ArrowDownCircle, ArrowUpCircle } from 'lucide-react';
import clsx from 'clsx';
import { useState, useEffect } from 'react';

import { getNetworkLogs } from '../api';

type Log = {
  id: string;
  ip: string;
  activity: string;
  riskScore: number;
  status: 'Allowed' | 'Blocked' | 'Monitoring';
  timestamp: string;
  direction: 'in' | 'out';
};

export default function Network() {
  const [logs, setLogs] = useState<Log[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    
    const fetchLogs = async () => {
      try {
        const data = await getNetworkLogs();
        if (mounted) {
          setLogs(data);
          setLoading(false);
        }
      } catch (error) {
        console.error("Failed to fetch network logs", error);
        setLoading(false);
      }
    };
    
    // Initial fetch
    fetchLogs();
    
    // Poll every 3 seconds for new simulated data from the server
    const interval = setInterval(fetchLogs, 3000);
    
    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-wide glow-text">Network Monitoring</h1>
          <p className="text-text-muted mt-1 flex items-center gap-2">
            Live traffic analysis and intrusion detection
            {loading && <span className="text-neon-blue animate-pulse text-xs border border-panel-border/50 px-2 rounded-full py-0.5 ml-2">Fetching Streams...</span>}
          </p>
        </div>
        <div className="flex items-center space-x-3 bg-primary-dark border border-neon-blue/30 px-4 py-2 rounded-lg">
          <Activity className="w-5 h-5 text-neon-blue animate-pulse" />
          <span className="text-neon-blue font-medium text-sm">Traffic Analysis Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="glass-panel p-6 border-l-4 border-l-cyber-green">
          <h3 className="text-text-muted text-sm font-medium mb-2">Active Connections</h3>
          <p className="text-3xl font-bold text-white">1,402</p>
        </div>
        <div className="glass-panel p-6 border-l-4 border-l-neon-blue">
          <h3 className="text-text-muted text-sm font-medium mb-2">Total Bandwidth</h3>
          <p className="text-3xl font-bold text-white">45.2 GB/s</p>
        </div>
        <div className="glass-panel p-6 border-l-4 border-l-alert-red">
          <h3 className="text-text-muted text-sm font-medium mb-2">Blocked Packets</h3>
          <p className="text-3xl font-bold text-white">8,941</p>
        </div>
      </div>

      <div className="glass-panel overflow-hidden">
        <div className="p-6 border-b border-panel-border flex justify-between items-center">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <ServerCrash className="w-5 h-5 text-text-muted" /> Live Traffic Logs
          </h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-primary-darker/50 text-text-muted uppercase tracking-wider text-xs">
              <tr>
                <th className="px-6 py-4 font-semibold">Time</th>
                <th className="px-6 py-4 font-semibold">Direction</th>
                <th className="px-6 py-4 font-semibold">IP Address</th>
                <th className="px-6 py-4 font-semibold">Activity Type</th>
                <th className="px-6 py-4 font-semibold">Risk Score</th>
                <th className="px-6 py-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-panel-border/50 text-white font-mono text-sm transition-all">
              {logs.map((log) => (
                <tr 
                  key={log.id} 
                  className={clsx(
                    "transition-colors animate-in fade-in bg-primary-dark/10 group",
                    log.riskScore >= 80 ? 'bg-alert-red/10 hover:bg-alert-red/20' : 'hover:bg-primary-darker/50'
                  )}
                >
                  <td className="px-6 py-4 text-text-muted">{log.timestamp}</td>
                  <td className="px-6 py-4">
                    {log.direction === 'in' ? (
                      <ArrowDownCircle className="w-4 h-4 text-neon-blue" />
                    ) : (
                      <ArrowUpCircle className="w-4 h-4 text-purple-highlight" />
                    )}
                  </td>
                  <td className="px-6 py-4 font-medium">{log.ip}</td>
                  <td className="px-6 py-4">{log.activity}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <span className={clsx(
                        "font-bold",
                        log.riskScore >= 80 ? 'text-alert-red' : log.riskScore >= 50 ? 'text-alert-yellow' : 'text-cyber-green'
                      )}>
                        {log.riskScore}
                      </span>
                      <div className="w-24 h-1.5 bg-primary-dark rounded-full overflow-hidden">
                        <div 
                          className={clsx(
                            "h-full",
                            log.riskScore >= 80 ? 'bg-alert-red shadow-[0_0_8px_#ef4444]' : 
                            log.riskScore >= 50 ? 'bg-alert-yellow shadow-[0_0_8px_#eab308]' : 
                            'bg-cyber-green shadow-[0_0_8px_#22c55e]'
                          )} 
                          style={{ width: `${log.riskScore}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={clsx(
                      "px-2 py-1 rounded text-xs font-bold uppercase",
                      log.status === 'Blocked' ? 'bg-alert-red/20 text-alert-red border border-alert-red/30' :
                      log.status === 'Monitoring' ? 'bg-alert-yellow/20 text-alert-yellow border border-alert-yellow/30' :
                      'bg-cyber-green/20 text-cyber-green border border-cyber-green/30'
                    )}>
                      {log.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
