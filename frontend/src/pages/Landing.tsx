import { Shield, ChevronRight, Activity } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-primary-darker text-text-main flex flex-col items-center justify-center relative overflow-hidden">
      
      {/* Background Animated Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-blue/10 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-highlight/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.05)_0,transparent_50%)]"></div>
        
        {/* Grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(56,189,248,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(56,189,248,0.05)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_10%,transparent_100%)]"></div>
      </div>

      <div className="z-10 flex flex-col items-center text-center px-4 max-w-4xl">
        <div className="mb-6 relative">
          <div className="absolute inset-0 bg-neon-blue blur-xl opacity-30 animate-pulse rounded-full"></div>
          <Shield className="w-24 h-24 text-neon-blue drop-shadow-[0_0_15px_rgba(56,189,248,0.5)] relative z-10" />
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white tracking-tight glow-text leading-tight">
          AI-Powered <br className="hidden md:block"/> Cybersecurity Defense
        </h1>
        
        <p className="text-lg md:text-xl text-text-muted mb-12 max-w-2xl leading-relaxed">
          Detect threats, analyze suspicious activity, and protect systems using advanced machine learning models in a unified command center.
        </p>
        
        <button 
          onClick={() => navigate('/dashboard')}
          className="group relative px-8 py-4 bg-primary-dark border border-neon-blue rounded-xl font-bold text-white tracking-wide overflow-hidden flex items-center gap-3 transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(56,189,248,0.4)]"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/20 to-purple-highlight/20 transform translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500"></div>
          <Activity className="w-5 h-5 text-neon-blue group-hover:animate-pulse" />
          <span className="relative z-10 group-hover:glow-text">Start Threat Analysis</span>
          <ChevronRight className="w-5 h-5 text-neon-blue group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
}
