import { useState } from 'react';
import { Search, Filter, Download, ShieldAlert, ShieldCheck, AlertTriangle } from 'lucide-react';
import clsx from 'clsx';

type LogEntry = {
  id: string;
  timestamp: string;
  source: string;
  event: string;
  type: 'Threat' | 'System' | 'Network' | 'Audit';
  severity: 'Critical' | 'Warning' | 'Info';
};

const MOCK_LOGS: LogEntry[] = [
  { id: 'LOG-9924', timestamp: '2026-03-13 14:22:05', source: 'Firewall', event: 'Blocked incoming malicious payload', type: 'Threat', severity: 'Critical' },
  { id: 'LOG-9923', timestamp: '2026-03-13 13:15:42', source: 'Auth Service', event: 'Multiple failed login attempts', type: 'System', severity: 'Warning' },
  { id: 'LOG-9922', timestamp: '2026-03-13 11:45:10', source: 'Network Monitor', event: 'Unusual outbound traffic spike', type: 'Network', severity: 'Warning' },
  { id: 'LOG-9921', timestamp: '2026-03-13 09:30:00', source: 'Admin Console', event: 'Security rule updated by Admin_JS', type: 'Audit', severity: 'Info' },
  { id: 'LOG-9920', timestamp: '2026-03-13 08:05:12', source: 'ML Engine', event: 'New predictive model deployed', type: 'System', severity: 'Info' },
  { id: 'LOG-9919', timestamp: '2026-03-12 23:14:45', source: 'Endpoint Agent', event: 'Malware signature detected (Quarantined)', type: 'Threat', severity: 'Critical' },
  { id: 'LOG-9918', timestamp: '2026-03-12 18:30:00', source: 'Database Backup', event: 'Automated snapshot created successfully', type: 'System', severity: 'Info' },
];

export default function Logs() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All');

  const filteredLogs = MOCK_LOGS.filter(log => {
    const matchesSearch = log.event.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          log.source.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          log.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'All' || log.type === filterType;
    return matchesSearch && matchesType;
  });

  const handleExport = () => {
    const headers = ['Timestamp', 'Event ID', 'Severity', 'Type', 'Source', 'Event Description'];
    const csvContent = [
      headers.join(','),
      ...filteredLogs.map(log => `"${log.timestamp}","${log.id}","${log.severity}","${log.type}","${log.source}","${log.event}"`)
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `nexashield_logs_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-wide glow-text">Security Logs</h1>
          <p className="text-text-muted mt-1">Audit trail of system events and detected threats</p>
        </div>
        <button 
          onClick={handleExport}
          className="flex items-center space-x-2 px-4 py-2 bg-primary-dark border border-panel-border rounded-lg text-white hover:border-neon-blue transition-colors group"
        >
          <Download className="w-4 h-4 group-hover:text-neon-blue" />
          <span>Export Logs</span>
        </button>
      </div>

      <div className="glass-panel overflow-hidden">
        <div className="p-4 border-b border-panel-border flex flex-col sm:flex-row gap-4 items-center justify-between bg-primary-darker/50">
          <div className="relative w-full sm:w-96">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-text-muted" />
            </div>
            <input
              type="text"
              placeholder="Search by ID, event, or source..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-panel-border rounded-lg bg-primary-dark text-text-main placeholder-text-muted focus:outline-none focus:ring-1 focus:ring-neon-blue focus:border-neon-blue sm:text-sm"
            />
          </div>
          
          <div className="flex items-center space-x-2 w-full sm:w-auto">
            <Filter className="w-4 h-4 text-text-muted" />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="bg-primary-dark border border-panel-border text-white text-sm rounded-lg focus:ring-neon-blue focus:border-neon-blue block w-full p-2 outline-none"
            >
              <option value="All">All Types</option>
              <option value="Threat">Threat</option>
              <option value="System">System</option>
              <option value="Network">Network</option>
              <option value="Audit">Audit</option>
            </select>
          </div>
        </div>
        
        <div className="overflow-x-auto min-h-[400px]">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="text-text-muted uppercase tracking-wider text-xs border-b border-panel-border/50">
              <tr>
                <th className="px-6 py-4 font-semibold">Timestamp</th>
                <th className="px-6 py-4 font-semibold">Event ID</th>
                <th className="px-6 py-4 font-semibold">Severity</th>
                <th className="px-6 py-4 font-semibold">Type</th>
                <th className="px-6 py-4 font-semibold">Source</th>
                <th className="px-6 py-4 font-semibold">Event Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-panel-border/30 text-white">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-primary-darker/50 transition-colors">
                  <td className="px-6 py-4 text-text-muted font-mono">{log.timestamp}</td>
                  <td className="px-6 py-4 font-mono text-neon-blue/80">{log.id}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      {log.severity === 'Critical' && <ShieldAlert className="w-4 h-4 text-alert-red" />}
                      {log.severity === 'Warning' && <AlertTriangle className="w-4 h-4 text-alert-yellow" />}
                      {log.severity === 'Info' && <ShieldCheck className="w-4 h-4 text-cyber-green" />}
                      <span className={clsx(
                        log.severity === 'Critical' ? 'text-alert-red' :
                        log.severity === 'Warning' ? 'text-alert-yellow' : 'text-cyber-green'
                      )}>{log.severity}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 rounded text-xs border border-panel-border bg-primary-dark text-text-muted">
                      {log.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-medium">{log.source}</td>
                  <td className="px-6 py-4 text-text-muted max-w-md truncate">{log.event}</td>
                </tr>
              ))}
              {filteredLogs.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-text-muted">
                    No logs found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        <div className="p-4 border-t border-panel-border flex items-center justify-between text-sm text-text-muted bg-primary-darker/30">
          <div>Showing {filteredLogs.length} results.</div>
        </div>
      </div>
    </div>
  );
}
