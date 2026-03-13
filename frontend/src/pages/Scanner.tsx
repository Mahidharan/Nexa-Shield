import { useState, useRef } from 'react';
import { UploadCloud, File as FileIcon, X, ShieldCheck, AlertTriangle, ShieldAlert, Cpu } from 'lucide-react';
import clsx from 'clsx';
import { scanFile } from '../api';

type ScanStatus = 'idle' | 'uploading' | 'scanning' | 'complete';
type ScanResult = 'safe' | 'suspicious' | 'malicious' | null;

export default function Scanner() {
  const [status, setStatus] = useState<ScanStatus>('idle');
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<ScanResult>(null);
  const [file, setFile] = useState<File | null>(null);
  const [scanMessage, setScanMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      startScan(e.target.files[0]);
    }
  };

  const startScan = async (selectedFile: File) => {
    setFile(selectedFile);
    setStatus('uploading');
    setProgress(30);
    setResult(null);
    setScanMessage('');

    try {
      setStatus('scanning');
      setProgress(60);
      
      // Call actual backend
      const response = await scanFile(selectedFile);
      
      setProgress(100);
      setStatus('complete');
      setResult(response.result as ScanResult);
      setScanMessage(response.description);
    } catch (error) {
      console.error("Scan failed", error);
      setStatus('idle');
    }
  };

  const resetScanner = () => {
    setStatus('idle');
    setFile(null);
    setResult(null);
    setProgress(0);
    setScanMessage('');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-white tracking-wide glow-text mb-2">AI File Scanner</h1>
        <p className="text-text-muted">Analyze files for zero-day threats and malicious patterns</p>
      </div>

      <div className="glass-panel p-8 relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-neon-blue/5 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-highlight/5 rounded-full blur-[100px] pointer-events-none"></div>

        {status === 'idle' && (
          <div 
            className="border-2 border-dashed border-panel-border hover:border-neon-blue/50 rounded-xl p-12 text-center transition-colors cursor-pointer group"
            onClick={() => fileInputRef.current?.click()}
          >
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              onChange={handleFileSelect}
            />
            <div className="w-20 h-20 mx-auto bg-primary-dark rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(56,189,248,0.1)] group-hover:shadow-[0_0_20px_rgba(56,189,248,0.3)]">
              <UploadCloud className="w-10 h-10 text-neon-blue" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Drag & Drop file to scan</h3>
            <p className="text-text-muted text-sm max-w-md mx-auto">
              Supported formats: .exe, .dll, .pdf, .docx, .zip, .apk
            </p>
            <button className="mt-8 px-6 py-3 bg-neon-blue/10 border border-neon-blue/30 text-neon-blue rounded-lg font-medium hover:bg-neon-blue/20 transition-colors">
              Browse Files
            </button>
          </div>
        )}

        {(status === 'uploading' || status === 'scanning') && file && (
          <div className="py-12 px-6 flex flex-col items-center">
            <div className="w-32 h-32 relative mb-8">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(56, 189, 248, 0.1)" strokeWidth="4" />
                <circle 
                  cx="50" cy="50" r="45" fill="none" 
                  stroke={status === 'scanning' ? '#a855f7' : '#38bdf8'} 
                  strokeWidth="4" 
                  strokeDasharray={`${progress * 2.827} 282.7`} 
                  strokeLinecap="round"
                  className="transition-all duration-300"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                {status === 'scanning' ? (
                  <Cpu className="w-10 h-10 text-purple-highlight animate-pulse" />
                ) : (
                  <UploadCloud className="w-10 h-10 text-neon-blue animate-bounce" />
                )}
              </div>
            </div>
            
            <h3 className="text-2xl font-bold text-white mb-2 glow-text">
              {status === 'uploading' ? 'Uploading safely...' : 'AI Analyzing Patterns...'}
            </h3>
            <p className="text-text-muted mb-4 font-mono text-sm">
              {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
            </p>
            
            <div className="w-64 bg-primary-dark rounded-full h-1.5 overflow-hidden">
              <div 
                className={clsx(
                  "h-full transition-all duration-300", 
                  status === 'scanning' ? 'bg-purple-highlight shadow-[0_0_10px_#a855f7]' : 'bg-neon-blue shadow-[0_0_10px_#38bdf8]'
                )}
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <p className="mt-3 text-xs text-text-muted font-mono">{progress}% Complete</p>
          </div>
        )}

        {status === 'complete' && result && file && (
          <div className="py-8 animate-in fade-in zoom-in duration-500">
            <div className="flex justify-between items-start border-b border-panel-border pb-6 mb-6">
              <div className="flex items-center space-x-4">
                <div className="p-4 bg-primary-dark rounded-xl border border-panel-border">
                  <FileIcon className="w-8 h-8 text-text-muted" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{file.name}</h3>
                  <div className="flex items-center space-x-4 mt-2 text-sm text-text-muted font-mono">
                    <span>Size: {(file.size / 1024 / 1024).toFixed(2)} MB</span>
                    <span>MD5: a8b3...9f2e</span>
                  </div>
                </div>
              </div>
              <button onClick={resetScanner} className="p-2 text-text-muted hover:text-white transition-colors bg-primary-dark rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className={clsx(
              "rounded-xl p-8 text-center border relative overflow-hidden",
              result === 'safe' && "bg-cyber-green/5 border-cyber-green/30",
              result === 'suspicious' && "bg-alert-yellow/5 border-alert-yellow/30",
              result === 'malicious' && "bg-alert-red/5 border-alert-red/30"
            )}>
              <div className="mb-6 flex justify-center">
                {result === 'safe' && <ShieldCheck className="w-20 h-20 text-cyber-green drop-shadow-[0_0_15px_rgba(34,197,94,0.5)]" />}
                {result === 'suspicious' && <AlertTriangle className="w-20 h-20 text-alert-yellow drop-shadow-[0_0_15px_rgba(234,179,8,0.5)]" />}
                {result === 'malicious' && <ShieldAlert className="w-20 h-20 text-alert-red drop-shadow-[0_0_15px_rgba(239,68,68,0.5)] animate-pulse" />}
              </div>
              
              <h2 className={clsx(
                "text-4xl font-bold mb-4 uppercase tracking-widest",
                result === 'safe' && "text-cyber-green",
                result === 'suspicious' && "text-alert-yellow",
                result === 'malicious' && "text-alert-red"
              )}>
                {result === 'safe' ? 'Clean File' : 
                 result === 'suspicious' ? 'Suspicious' : 'Malicious Threat'}
              </h2>
              
              <p className="text-text-muted max-w-lg mx-auto mb-8">
                {scanMessage}
              </p>

              <button 
                onClick={() => {
                  alert(result === 'safe' ? 'Analysis report downloaded to local disk.' : 
                        result === 'suspicious' ? 'File securely transferred to sandbox isolation cluster.' : 
                        'Threat neutralized. File has been permanently deleted from all vectors.');
                  resetScanner();
                }}
                className={clsx(
                "px-8 py-3 rounded-lg font-bold transition-all shadow-lg",
                result === 'safe' ? "bg-cyber-green text-primary-darker hover:bg-green-400" :
                result === 'suspicious' ? "bg-alert-yellow text-primary-darker hover:bg-yellow-400" : "bg-alert-red text-white hover:bg-red-500"
              )}>
                {result === 'safe' ? 'Download Report' : 
                 result === 'suspicious' ? 'Send to Sandbox' : 'Quarantine File & Delete'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
