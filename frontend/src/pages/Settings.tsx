import { useState, useEffect } from 'react';
import { User, Shield, Bell, Key, Database, Globe, Save } from 'lucide-react';
import clsx from 'clsx';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('profile');
  const [saved, setSaved] = useState(false);
  const [user, setUser] = useState({ name: 'Security Admin', email: 'admin@nexashield.com' });
  const [settings, setSettings] = useState({
    notifications: true,
    emailAlerts: true,
    twoFactor: false,
    autoScan: true,
    aiModel: 'isolation-forest',
    retention: '90'
  });

  useEffect(() => {
    const storedUser = localStorage.getItem('nexashield_user');
    if (storedUser) setUser(JSON.parse(storedUser));
    
    const storedSettings = localStorage.getItem('nexashield_settings');
    if (storedSettings) setSettings(JSON.parse(storedSettings));
  }, []);

  const handleSave = () => {
    localStorage.setItem('nexashield_settings', JSON.stringify(settings));
    localStorage.setItem('nexashield_user', JSON.stringify({ ...user, password: (user as any).password || 'admin' }));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const tabs = [
    { id: 'profile', label: 'Operator Profile', icon: User },
    { id: 'security', label: 'System Security', icon: Shield },
    { id: 'notifications', label: 'Alert Preferences', icon: Bell },
    { id: 'ai', label: 'ML Configuration', icon: Database },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-wide glow-text">System Settings</h1>
          <p className="text-text-muted mt-1">Configure workspace and global threat parameters</p>
        </div>
        <button 
          onClick={handleSave}
          className="flex items-center space-x-2 px-4 py-2 bg-neon-blue/80 rounded-lg text-white font-medium hover:bg-neon-blue hover:shadow-[0_0_15px_rgba(56,189,248,0.5)] transition-all"
        >
          <Save className="w-4 h-4" />
          <span>{saved ? 'Saved!' : 'Save Config'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* Sidebar Nav */}
        <div className="glass-panel p-4 flex flex-col space-y-2 h-fit">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={clsx(
                "flex items-center space-x-3 px-4 py-3 rounded-lg transition-all text-sm font-medium w-full text-left",
                activeTab === tab.id 
                  ? "bg-primary-darker/80 text-white border-l-2 border-neon-blue shadow-inner" 
                  : "text-text-muted hover:bg-primary-dark/30 hover:text-white"
              )}
            >
              <tab.icon className={clsx("w-5 h-5", activeTab === tab.id ? "text-neon-blue" : "")} />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
        
        {/* Content Area */}
        <div className="md:col-span-3 glass-panel p-6 min-h-[500px]">
          
          {activeTab === 'profile' && (
            <div className="space-y-6 animate-in fade-in">
              <h3 className="text-xl font-bold text-white mb-4 border-b border-panel-border pb-2">Profile Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-text-muted mb-1">Clearance Name</label>
                  <input
                    type="text"
                    value={user.name}
                    onChange={(e) => setUser({...user, name: e.target.value})}
                    className="block w-full px-4 py-2 border border-panel-border rounded-lg bg-primary-dark text-white focus:outline-none focus:ring-1 focus:ring-neon-blue"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-muted mb-1">Clearance Email</label>
                  <input
                    type="email"
                    value={user.email}
                    onChange={(e) => setUser({...user, email: e.target.value})}
                    className="block w-full px-4 py-2 border border-panel-border rounded-lg bg-primary-dark text-white focus:outline-none focus:ring-1 focus:ring-neon-blue"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-muted mb-1">Role</label>
                  <input
                    type="text"
                    value="SOC Administrator"
                    disabled
                    className="block w-full px-4 py-2 border border-panel-border rounded-lg bg-primary-dark/50 text-text-muted cursor-not-allowed"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-6 animate-in fade-in">
              <h3 className="text-xl font-bold text-white mb-4 border-b border-panel-border pb-2">Platform Security</h3>
              
              <div className="flex items-center justify-between p-4 bg-primary-dark border border-panel-border rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="p-2 glow-border rounded">
                    <Key className="w-5 h-5 text-purple-highlight" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium">Two-Factor Authentication</h4>
                    <p className="text-sm text-text-muted">Require MFA for administrative functions</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" checked={settings.twoFactor} onChange={(e) => setSettings({...settings, twoFactor: e.target.checked})} />
                  <div className="w-11 h-6 bg-panel-border rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-highlight"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 bg-primary-dark border border-panel-border rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="p-2 glow-border rounded">
                    <Globe className="w-5 h-5 text-neon-blue" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium">Auto IP Blocking</h4>
                    <p className="text-sm text-text-muted">Automatically drop traffic with risk &gt; 85</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" checked={settings.autoScan} onChange={(e) => setSettings({...settings, autoScan: e.target.checked})} />
                  <div className="w-11 h-6 bg-panel-border rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-neon-blue"></div>
                </label>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-6 animate-in fade-in">
              <h3 className="text-xl font-bold text-white mb-4 border-b border-panel-border pb-2">Alert Preferences</h3>
              
              <div className="space-y-4">
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input type="checkbox" checked={settings.notifications} onChange={(e) => setSettings({...settings, notifications: e.target.checked})} className="w-4 h-4 rounded border-panel-border text-neon-blue focus:ring-neon-blue bg-primary-dark" />
                  <span className="text-white">Enable dashboard push notifications</span>
                </label>
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input type="checkbox" checked={settings.emailAlerts} onChange={(e) => setSettings({...settings, emailAlerts: e.target.checked})} className="w-4 h-4 rounded border-panel-border text-neon-blue focus:ring-neon-blue bg-primary-dark" />
                  <span className="text-white">Send email digests for Critical threats</span>
                </label>
              </div>
            </div>
          )}

          {activeTab === 'ai' && (
            <div className="space-y-6 animate-in fade-in">
              <h3 className="text-xl font-bold text-white mb-4 border-b border-panel-border pb-2">ML Engine Engine</h3>
              
              <div className="grid grid-cols-1 gap-6">
                <div>
                  <label className="block text-sm font-medium text-white mb-2">Active Prediction Model</label>
                  <select 
                    value={settings.aiModel}
                    onChange={(e) => setSettings({...settings, aiModel: e.target.value})}
                    className="block w-full px-4 py-2 border border-panel-border rounded-lg bg-primary-dark text-white focus:outline-none focus:ring-1 focus:ring-purple-highlight outline-none"
                  >
                    <option value="isolation-forest">Isolation Forest (Recommended)</option>
                    <option value="autoencoder">Neural Autoencoder Network</option>
                    <option value="one-class-svm">One-Class SVM</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-white mb-2">Log Retention Policy</label>
                  <select 
                    value={settings.retention}
                    onChange={(e) => setSettings({...settings, retention: e.target.value})}
                    className="block w-full px-4 py-2 border border-panel-border rounded-lg bg-primary-dark text-white focus:outline-none focus:ring-1 focus:ring-purple-highlight outline-none"
                  >
                    <option value="30">30 Days</option>
                    <option value="90">90 Days</option>
                    <option value="180">180 Days</option>
                    <option value="365">1 Year</option>
                  </select>
                </div>
              </div>
            </div>
          )}
          
        </div>
      </div>
    </div>
  );
}
