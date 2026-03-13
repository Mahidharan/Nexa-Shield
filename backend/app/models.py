from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class Threat(BaseModel):
    id: str
    type: str
    time: str
    severity: str
    status: str

class NetworkLog(BaseModel):
    id: str
    ip: str
    activity: str
    riskScore: int
    status: str
    timestamp: str
    direction: str

class Prediction(BaseModel):
    id: str
    type: str
    confidence: int
    target: str
    timestamp: str
    status: str

class MLScore(BaseModel):
    time: str
    score: float
    isAnomaly: bool

class FileScanResult(BaseModel):
    filename: str
    size: int
    md5: str
    result: str # safe, suspicious, malicious
    description: str
