from fastapi import APIRouter
from typing import List
from app.models import Prediction, MLScore
import numpy as np
from sklearn.ensemble import IsolationForest

router = APIRouter()

# Global model state (Mock)
clf = IsolationForest(n_estimators=100, max_samples='auto', contamination=0.1, random_state=42)
# Train with dummy data
X_train = np.random.normal(loc=20, scale=5, size=(100, 1))
clf.fit(X_train)

@router.get("/metrics")
async def get_prediction_metrics():
    # Use scikit-learn mock to generate anomaly scores
    data = []
    
    for i in range(30):
        # Generate some synthetic data points
        base_val = 20 + (10 * np.random.rand())
        is_anomaly = i == 12 or i == 25
        
        if is_anomaly:
            # Inject an anomaly in the synthetic data
            val = 85 + (10 * np.random.rand())
        else:
            val = base_val
            
        # Score it using Isolation Forest (predict: 1 for inlier, -1 for outlier, score samples returns negative anomaly score)
        pred = clf.predict([[val]])
        raw_score = clf.score_samples([[val]])[0]
        
        # Normalize score bounds for UI presentation
        ui_score = float((abs(raw_score) * 40) + (val if is_anomaly else 0))
        ui_score = min(max(ui_score, 0), 100)

        data.append({
            "time": f"{(i // 6) * 4}:00",
            "score": float(f"{ui_score:.2f}"),
            "isAnomaly": bool(pred[0] == -1)
        })
        
    return data

@router.get("/insights", response_model=List[Prediction])
async def get_prediction_insights():
    return [
        { "id": "PRD-992", "type": "Unusual Login Pattern", "confidence": 94, "target": "User Authentication", "timestamp": "2 mins ago", "status": "Elevated Risk" },
        { "id": "PRD-991", "type": "Data Exfiltration Profile", "confidence": 82, "target": "Database Subnet", "timestamp": "15 mins ago", "status": "Monitoring" },
        { "id": "PRD-990", "type": "Zero-day Malware Signature", "confidence": 67, "target": "Endpoint A4", "timestamp": "1 hour ago", "status": "Analyzing" },
        { "id": "PRD-989", "type": "DDoS Pre-attack Probe", "confidence": 98, "target": "Load Balancer", "timestamp": "3 hours ago", "status": "Mitigated" },
    ]
