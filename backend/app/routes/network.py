from fastapi import APIRouter
from typing import List
from app.models import NetworkLog
from datetime import datetime

router = APIRouter()

MOCK_IPS = ['192.168.1.101', '10.0.4.55', '172.16.0.2', '8.8.8.8', '45.33.12.1', '192.168.1.200']
MOCK_ACTIVITIES = ['API Request', 'Database Query', 'SSH Connect', 'Port Scan Attempt', 'DDoS Pattern', 'HTTPS Handshake', 'Data Exfiltration']

@router.get("/", response_model=List[NetworkLog])
async def get_network_logs():
    # Generate mock data
    import random
    
    logs = []
    for _ in range(15):
        activity = random.choice(MOCK_ACTIVITIES)
        risk_score = random.randint(0, 100)
        status = 'Allowed'
        
        if activity in ['DDoS Pattern', 'Data Exfiltration']:
            risk_score = random.randint(90, 100)
            status = 'Blocked'
        elif risk_score >= 80:
            status = 'Blocked'
        elif risk_score >= 50:
            status = 'Monitoring'
            
        logs.append({
            "id": f"NW-{random.randint(1000, 9999)}",
            "ip": random.choice(MOCK_IPS),
            "activity": activity,
            "riskScore": risk_score,
            "status": status,
            "timestamp": datetime.now().strftime("%H:%M:%S"),
            "direction": random.choice(["in", "out"])
        })
        
    return logs
