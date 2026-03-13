from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import threats, network, scanner, predictions

app = FastAPI(title="NexaShield API", version="1.0.0")

# Configure CORS for React frontend connecting to the backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Allow all for demo purposes, restrict in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(threats.router, prefix="/api/threats", tags=["Threats"])
app.include_router(network.router, prefix="/api/network", tags=["Network"])
app.include_router(scanner.router, prefix="/api/scanner", tags=["Scanner"])
app.include_router(predictions.router, prefix="/api/predictions", tags=["Predictions"])

@app.get("/")
def root():
    return {"message": "Welcome to the NexaShield API"}
