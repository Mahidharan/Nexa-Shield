import { Activity, ShieldAlert, ShieldCheck, Zap } from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: any;
  colorClass: string;
  trend: number;
}

const threatData = [
  { time: '00:00', threats: 12 },
  { time: '04:00', threats: 19 },
  { time: '08:00', threats: 45 },
  { time: '12:00', threats: 85 },
  { time: '16:00', threats: 32 },
  { time: '20:00', threats: 25 },
  { time: '24:00', threats: 18 },
];

const attackDistribution = [
  { name: 'Malware', value: 45, color: '#ef4444' },
  { name: 'Phishing', value: 25, color: '#f97316' },
  { name: 'DDoS', value: 20, color: '#eab308' },
  { name: 'SQLi', value: 10, color: '#a855f7' },
];



const StatCard = ({ title, value, icon: Icon, colorClass, trend }: StatCardProps) => (
  <div className="glass-panel p-6 relative overflow-hidden group">
    <div className={`absolute top-0 right-0 w-32 h-32 bg-${colorClass}/10 rounded-full blur-3xl -mr-16 -mt-16 transition-transform group-hover:scale-150`}></div>
    <div className="flex justify-between items-start mb-4">
      <div>
        <h3 className="text-text-muted text-sm font-medium mb-1">{title}</h3>
        <p className="text-3xl font-bold text-white glow-text">{value}</p>
      </div>
      <div className={`p-3 rounded-lg bg-primary-dark border border-${colorClass}/20`}>
        <Icon className={`w-6 h-6 text-${colorClass}`} />
      </div>
    </div>
    <div className="text-xs text-text-muted">
      <span className={trend > 0 ? 'text-alert-red' : 'text-cyber-green'}>
        {trend > 0 ? '+' : ''}{trend}%
      </span> from last week
    </div>
  </div>
);

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-wide glow-text">Security Overview</h1>
          <p className="text-text-muted mt-1">Real-time threat monitoring and system status</p>
        </div>
        <div className="flex items-center space-x-2 text-sm bg-primary-dark px-4 py-2 rounded-lg border border-panel-border">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber-green opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyber-green"></span>
          </span>
          <span className="text-cyber-green font-medium">System Online</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Threats Detected" value="2,845" icon={ShieldAlert} colorClass="alert-red" trend={12} />
        <StatCard title="Active Alerts" value="47" icon={Activity} colorClass="alert-yellow" trend={-5} />
        <StatCard title="System Security Score" value="94/100" icon={ShieldCheck} colorClass="cyber-green" trend={-2} />
        <StatCard title="ML Predictions" value="128" icon={Zap} colorClass="neon-blue" trend={24} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Threat Activity Over Time */}
        <div className="glass-panel p-6 lg:col-span-2">
          <h3 className="text-lg font-bold text-white mb-6">Threat Activity Over Time</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={threatData}>
                <defs>
                  <linearGradient id="colorThreats" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#2e303a" vertical={false} />
                <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#131520', borderColor: '#38bdf840', borderRadius: '0.5rem' }}
                  itemStyle={{ color: '#ef4444' }}
                />
                <Area type="monotone" dataKey="threats" stroke="#ef4444" strokeWidth={3} fillOpacity={1} fill="url(#colorThreats)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Attack Distribution */}
        <div className="glass-panel p-6">
          <h3 className="text-lg font-bold text-white mb-6">Attack Distribution</h3>
          <div className="h-72 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={attackDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {attackDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#131520', borderColor: '#38bdf840', borderRadius: '0.5rem' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
              <span className="text-3xl font-bold text-white">4</span>
              <span className="text-xs text-text-muted">Types</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Recent Security Events */}
      <div className="glass-panel p-6">
        <h3 className="text-lg font-bold text-white mb-6">Recent Security Events</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-panel-border text-text-muted">
                <th className="pb-3 font-medium">Time</th>
                <th className="pb-3 font-medium">Event Type</th>
                <th className="pb-3 font-medium">Source IP</th>
                <th className="pb-3 font-medium">Severity</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-panel-border/50 text-white">
              <tr className="hover:bg-primary-darker/50 transition-colors">
                <td className="py-4">10:45:22 AM</td>
                <td className="py-4 font-medium flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-alert-red" /> Repeated Login Failures
                </td>
                <td className="py-4 font-mono text-text-muted">192.168.1.104</td>
                <td className="py-4"><span className="px-2 py-1 rounded text-xs bg-alert-red/20 text-alert-red font-semibold">Critical</span></td>
                <td className="py-4 text-text-muted">Blocked</td>
              </tr>
              <tr className="hover:bg-primary-darker/50 transition-colors">
                <td className="py-4">10:42:15 AM</td>
                <td className="py-4 font-medium flex items-center gap-2">
                  <Activity className="w-4 h-4 text-alert-yellow" /> Suspicious Process Spawn
                </td>
                <td className="py-4 font-mono text-text-muted">10.0.4.52</td>
                <td className="py-4"><span className="px-2 py-1 rounded text-xs bg-alert-yellow/20 text-alert-yellow font-semibold">Medium</span></td>
                <td className="py-4 text-text-muted">Investigating</td>
              </tr>
              <tr className="hover:bg-primary-darker/50 transition-colors">
                <td className="py-4">10:30:00 AM</td>
                <td className="py-4 font-medium flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-cyber-green" /> Malware Scan Completed
                </td>
                <td className="py-4 font-mono text-text-muted">Local System</td>
                <td className="py-4"><span className="px-2 py-1 rounded text-xs bg-cyber-green/20 text-cyber-green font-semibold">Low</span></td>
                <td className="py-4 text-text-muted">Clean</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
