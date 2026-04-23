import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import uvicorn

app = FastAPI()

# Configure CORS for Vercel
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Health check endpoint
@app.get("/api/health")
async def health_check():
    return {"status": "healthy", "message": "CRM HCP Backend is running"}

# Placeholder endpoints - these would need to be implemented with actual logic
@app.get("/api/hcps")
async def get_hcps():
    return {"hcps": []}

@app.get("/api/interactions")
async def get_interactions():
    return {"interactions": []}

@app.post("/api/interactions")
async def create_interaction():
    return {"message": "Interaction created"}

# Vercel serverless function handler
from mangum import Mangum
handler = Mangum(app)

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
