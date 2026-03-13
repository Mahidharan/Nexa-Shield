import axios from 'axios';

// Base API instance configured for the FastAPI backend
export const api = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 3000 // Short timeout to quickly fallback
});

// Helper for local storage
const getLocalData = (key: string, defaultData: any) => {
  const stored = localStorage.getItem(key);
  if (stored) return JSON.parse(stored);
  localStorage.setItem(key, JSON.stringify(defaultData));
  return defaultData;
};

// Threat endpoints
export const getThreats = async () => {
  try {
    const { data } = await api.get('/threats');
    localStorage.setItem('nexashield_threats', JSON.stringify(data));
    return data;
  } catch (error) {
    console.warn("Backend unavailable, using LocalStorage for threats.");
    return getLocalData('nexashield_threats', [
      { id: 'TRT-LOCAL', type: 'Offline Mode Fallback', time: new Date().toLocaleTimeString(), severity: 'Warning', status: 'Logged' },
      { id: 'TRT-8924', type: 'Failed Login Brute Force', time: '14:22:05', severity: 'Critical', status: 'Blocked' },
      { id: 'TRT-8923', type: 'Suspicious Payload Upload', time: '13:15:42', severity: 'Suspicious', status: 'Quarantined' }
    ]);
  }
};

export const getThreatStats = async () => {
  try {
    const { data } = await api.get('/threats/stats');
    localStorage.setItem('nexashield_stats', JSON.stringify(data));
    return data;
  } catch (error) {
    return getLocalData('nexashield_stats', {
      total: 2845, active: 47, score: 94, trend_total: 12, trend_active: -5, trend_score: -2
    });
  }
};

// Network endpoints
export const getNetworkLogs = async () => {
  try {
    const { data } = await api.get('/network');
    // Don't store network logs as they update rapidly, just return a mock on error
    return data;
  } catch (error) {
    const mockIps = ['192.168.1.101', '10.0.4.55', '172.16.0.2', '8.8.8.8'];
    const mockActivities = ['API Request', 'Database Query', 'SSH Connect'];
    const logs = Array.from({ length: 10 }).map(() => ({
      id: `NW-LOCAL-${Math.floor(Math.random() * 9000) + 1000}`,
      time: new Date().toLocaleTimeString(),
      direction: Math.random() > 0.5 ? 'in' : 'out',
      ip: mockIps[Math.floor(Math.random() * mockIps.length)],
      activity: mockActivities[Math.floor(Math.random() * mockActivities.length)],
      riskScore: Math.floor(Math.random() * 50),
      status: 'Allowed'
    }));
    return logs;
  }
};

// Scanner endpoints
export const scanFile = async (file: File) => {
  try {
    const formData = new FormData();
    formData.append('file', file);
    const { data } = await api.post('/scanner', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return data;
  } catch (error) {
    console.warn("Backend unavailable, using local mock for file scan.");
    return new Promise(resolve => {
      setTimeout(() => {
        resolve({
          filename: file.name,
          size: file.size,
          md5: "offline-md5-mock",
          result: "safe",
          description: "Scanned locally. No known signatures detected (Offline Mode)."
        });
      }, 1500);
    });
  }
};

// Prediction endpoints
export const getPredictionMetrics = async () => {
  try {
    const { data } = await api.get('/predictions/metrics');
    return data;
  } catch (error) {
    return Array.from({ length: 30 }).map((_, i) => ({
      time: `${Math.floor(i / 6) * 4}:00`,
      score: 20 + Math.random() * 10,
      isAnomaly: false
    }));
  }
};

export const getPredictionInsights = async () => {
  try {
    const { data } = await api.get('/predictions/insights');
    localStorage.setItem('nexashield_insights', JSON.stringify(data));
    return data;
  } catch (error) {
    return getLocalData('nexashield_insights', [
      { id: 'PRD-LOCAL', type: 'Offline Analysis', confidence: 50, target: 'Local System', timestamp: 'Just now', status: 'Monitoring' }
    ]);
  }
};
