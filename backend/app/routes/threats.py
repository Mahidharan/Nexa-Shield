from fastapi import APIRouter
from typing import List
from app.models import Threat
import random

router = APIRouter()

MOCK_THREATS = [
    { "id": "TRT-8924", "type": "Failed Login Brute Force", "time": "2026-03-13 14:22:05", "severity": "Critical", "status": "Blocked" },
    { "id": "TRT-8923", "type": "Suspicious Payload Upload", "time": "2026-03-13 13:15:42", "severity": "Suspicious", "status": "Quarantined" },
    { "id": "TRT-8922", "type": "Unrecognized IP Access", "time": "2026-03-13 11:45:10", "severity": "Suspicious", "status": "Investigating" },
    { "id": "TRT-8921", "type": "System Scan Detected", "time": "2026-03-13 09:30:00", "severity": "Safe", "status": "Logged" },
    { "id": "TRT-8920", "type": "SQL Injection Attempt", "time": "2026-03-13 08:12:33", "severity": "Critical", "status": "Blocked" },
]

@router.get("/", response_model=List[Threat])
async def get_threats():
    # In a real app we'd query MongoDB here via app.database
    return MOCK_THREATS

@router.get("/stats")
async def get_threat_stats():
    return {
        "total": 2845,
        "active": 47,
        "score": 94,
        "trend_total": 12,
        "trend_active": -5,
        "trend_score": -2
    }
