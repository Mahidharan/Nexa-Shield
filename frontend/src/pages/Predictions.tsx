import { BrainCircuit, Cpu, TrendingUp, Activity } from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine 
} from 'recharts';
import { useState, useEffect } from 'react';
import { getPredictionMetrics, getPredictionInsights } from '../api';

export default function Predictions() {
  const [anomalyData, setAnomalyData] = useState<any[]>([]);
  const [predictionsList, setPredictionsList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [metrics, insights] = await Promise.all([
          getPredictionMetrics(),
          getPredictionInsights()
        ]);
        setAnomalyData(metrics);
        setPredictionsList(insights);
      } catch (error) {
        console.error("Failed to fetch ML predictions", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
    const interval = setInterval(fetchData, 4000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-wide glow-text">ML Predictions</h1>
          <p className="text-text-muted mt-1 flex items-center gap-2">
            AI-driven anomaly detection and predictive threat modeling
            {loading && <span className="text-neon-blue animate-pulse text-xs border border-panel-border/50 px-2 rounded-full py-0.5 ml-2">Syncing Models...</span>}
          </p>
        </div>
        <div className="flex items-center space-x-3 bg-primary-dark border border-purple-highlight/30 px-4 py-2 rounded-lg">
          <BrainCircuit className="w-5 h-5 text-purple-highlight animate-pulse" />
          <span className="text-purple-highlight font-medium text-sm">Models Active: 14</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="glass-panel p-6 border-l-4 border-l-purple-highlight group hover:bg-primary-darker/50 transition-colors cursor-pointer">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-text-muted text-sm font-medium">Global Anomaly Index</h3>
            <Activity className="w-4 h-4 text-purple-highlight group-hover:animate-spin" />
          </div>
          <p className="text-3xl font-bold text-white glow-text">24.5<span className="text-lg text-text-muted font-normal ml-1">/ 100</span></p>
        </div>
        <div className="glass-panel p-6 border-l-4 border-l-neon-blue">
          <h3 className="text-text-muted text-sm font-medium mb-2">Models Trained</h3>
          <p className="text-3xl font-bold text-white">1,482k</p>
        </div>
        <div className="glass-panel p-6 border-l-4 border-l-cyber-green">
          <h3 className="text-text-muted text-sm font-medium mb-2">False Positive Rate</h3>
          <p className="text-3xl font-bold text-white">0.03%</p>
        </div>
        <div className="glass-panel p-6 border-l-4 border-l-alert-yellow">
          <h3 className="text-text-muted text-sm font-medium mb-2">Predictions Today</h3>
          <p className="text-3xl font-bold text-white">845</p>
        </div>
      </div>

      <div className="glass-panel p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-text-muted" /> Real-time Anomaly Score
          </h3>
          <div className="flex items-center space-x-4 text-xs font-medium">
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-purple-highlight"></span>
              <span className="text-text-muted">Normal Traffic</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-alert-red animate-pulse"></span>
              <span className="text-text-muted">Anomaly Threshold</span>
            </div>
          </div>
        </div>

        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={anomalyData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2e303a" vertical={false} />
              <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} domain={[0, 100]} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#131520', borderColor: '#a855f740', borderRadius: '0.5rem' }}
                itemStyle={{ color: '#a855f7' }}
              />
              <ReferenceLine y={75} stroke="#ef4444" strokeDasharray="3 3" label={{ position: 'top', value: 'Critical Threshold', fill: '#ef4444', fontSize: 12 }} />
              <Line 
                type="monotone" 
                dataKey="score" 
                stroke="#a855f7" 
                strokeWidth={3} 
                dot={(props: any) => {
                  const { cx, cy, payload } = props;
                  if (payload.isAnomaly) {
                    return (
                      <circle cx={cx} cy={cy} r={6} fill="#ef4444" stroke="#131520" strokeWidth={2} className="animate-pulse" />
                    );
                  }
                  return <circle cx={cx} cy={cy} r={0} />;
                }}
                activeDot={{ r: 6, fill: '#38bdf8' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-highlight/10 rounded-full blur-[50px] pointer-events-none"></div>
          <h3 className="text-lg font-bold text-white mb-4">Latest Predictions</h3>
          
          <div className="space-y-4">
            {predictionsList.map((pred) => (
              <div key={pred.id} className="p-4 bg-primary-dark rounded-lg border border-panel-border/50 hover:border-purple-highlight/30 transition-colors flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="text-xs font-mono text-purple-highlight">{pred.id}</span>
                    <span className="text-xs text-text-muted">• {pred.timestamp}</span>
                  </div>
                  <h4 className="font-semibold text-white">{pred.type}</h4>
                  <p className="text-sm text-text-muted mt-1">Target: {pred.target}</p>
                </div>
                
                <div className="flex items-center space-x-6 sm:space-x-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white glow-text">{pred.confidence}%</div>
                    <div className="text-xs text-text-muted">Confidence</div>
                  </div>
                  <div className={`px-3 py-1 rounded text-xs font-bold whitespace-nowrap ${
                    pred.status === 'Elevated Risk' ? 'bg-alert-red/20 text-alert-red' :
                    pred.status === 'Monitoring' ? 'bg-alert-yellow/20 text-alert-yellow' :
                    pred.status === 'Mitigated' ? 'bg-cyber-green/20 text-cyber-green' :
                    'bg-neon-blue/20 text-neon-blue'
                  }`}>
                    {pred.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="glass-panel p-6 flex flex-col justify-center items-center text-center">
          <div className="w-32 h-32 relative mb-6">
            <div className="absolute inset-0 bg-purple-highlight/20 rounded-full animate-ping opacity-75"></div>
            <div className="absolute inset-2 bg-primary-dark rounded-full border border-purple-highlight/50 flex items-center justify-center relative z-10">
              <Cpu className="w-12 h-12 text-purple-highlight" />
            </div>
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Deep Learning Engine</h3>
          <p className="text-text-muted mb-6 max-w-sm">
            The nexus engine is currently analyzing patterns across 45 nodes. Neural networks are automatically adjusting weights based on recent threat signatures.
          </p>
          <button 
            onClick={() => {
              const btn = document.getElementById('retrain-btn');
              if (btn) {
                btn.innerText = 'Retraining...';
                btn.classList.add('animate-pulse');
                setTimeout(() => {
                  btn.innerText = 'Models Re-aligned';
                  btn.classList.remove('animate-pulse');
                  btn.classList.replace('text-purple-highlight', 'text-cyber-green');
                  btn.classList.replace('border-purple-highlight/30', 'border-cyber-green/30');
                  setTimeout(() => {
                    btn.innerText = 'Retrain Models';
                    btn.classList.replace('text-cyber-green', 'text-purple-highlight');
                    btn.classList.replace('border-cyber-green/30', 'border-purple-highlight/30');
                  }, 3000);
                }, 2000);
              }
            }}
            id="retrain-btn"
            className="px-6 py-2 bg-primary-dark text-purple-highlight border border-purple-highlight/30 rounded-lg font-medium hover:bg-purple-highlight hover:text-white transition-all"
          >
            Retrain Models
          </button>
        </div>
      </div>
    </div>
  );
}
