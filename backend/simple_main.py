from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import uvicorn
from datetime import datetime

app = FastAPI(title="AI-First CRM HCP Module - Simple Version", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Sample data for demo
sample_hcps = [
    {"id": 1, "first_name": "Dr. John", "last_name": "Smith", "specialty": "Cardiology", "hospital": "City Hospital"},
    {"id": 2, "first_name": "Dr. Sarah", "last_name": "Johnson", "specialty": "Neurology", "hospital": "Medical Center"},
    {"id": 3, "first_name": "Dr. Michael", "last_name": "Brown", "specialty": "Pediatrics", "hospital": "Children's Hospital"},
]

sample_interactions = []

class HCP(BaseModel):
    id: int
    first_name: str
    last_name: str
    specialty: str
    hospital: str

class InteractionCreate(BaseModel):
    hcp_id: int
    user_id: int
    interaction_type: str
    raw_text: str
    duration_minutes: int

class Interaction(BaseModel):
    id: int
    hcp_id: int
    user_id: int
    interaction_type: str
    summary: str
    sentiment: str
    entities: dict
    action_items: List[str]
    raw_text: str
    duration_minutes: int
    created_at: datetime

@app.get("/")
async def root():
    return {"message": "AI-First CRM HCP Module API - Simple Version"}

@app.get("/api/hcps", response_model=List[HCP])
async def get_hcps():
    return sample_hcps

@app.get("/api/hcps/{hcp_id}", response_model=HCP)
async def get_hcp(hcp_id: int):
    hcp = next((hcp for hcp in sample_hcps if hcp["id"] == hcp_id), None)
    if not hcp:
        raise HTTPException(status_code=404, detail="HCP not found")
    return hcp

@app.post("/api/interactions", response_model=Interaction)
async def log_interaction(interaction: InteractionCreate):
    # Simulate AI processing
    interaction_id = len(sample_interactions) + 1
    new_interaction = Interaction(
        id=interaction_id,
        hcp_id=interaction.hcp_id,
        user_id=interaction.user_id,
        interaction_type=interaction.interaction_type,
        summary=f"Summary of {interaction.interaction_type} with HCP {interaction.hcp_id}",
        sentiment="positive",
        entities={"drugs": [], "conditions": [], "topics": []},
        action_items=["Follow up next week"],
        raw_text=interaction.raw_text,
        duration_minutes=interaction.duration_minutes,
        created_at=datetime.utcnow()
    )
    sample_interactions.append(new_interaction)
    return new_interaction

@app.get("/api/interactions", response_model=List[Interaction])
async def get_interactions(skip: int = 0, limit: int = 100):
    return sample_interactions[skip:skip+limit]

@app.get("/api/interactions/{interaction_id}", response_model=Interaction)
async def get_interaction(interaction_id: int):
    interaction = next((int for int in sample_interactions if int.id == interaction_id), None)
    if not interaction:
        raise HTTPException(status_code=404, detail="Interaction not found")
    return interaction

@app.put("/api/interactions/{interaction_id}", response_model=Interaction)
async def edit_interaction(interaction_id: int, interaction_update: dict):
    interaction = next((int for int in sample_interactions if int.id == interaction_id), None)
    if not interaction:
        raise HTTPException(status_code=404, detail="Interaction not found")
    
    # Update fields
    for field, value in interaction_update.items():
        if hasattr(interaction, field):
            setattr(interaction, field, value)
    
    return interaction

# Simple AI endpoints for demo
@app.post("/api/agents/schedule-meeting")
async def schedule_meeting(request: dict):
    return {
        "status": "scheduled",
        "meeting_id": f"MTG_{datetime.utcnow().strftime('%Y%m%d_%H%M%S')}",
        "generated_agenda": "AI-generated agenda for the meeting",
        "suggested_duration": 60,
        "optimization_notes": "Meeting scheduled based on HCP availability and priorities"
    }

@app.post("/api/agents/generate-report")
async def generate_report(request: dict):
    return {
        "report_id": f"RPT_{datetime.utcnow().strftime('%Y%m%d_%H%M%S')}",
        "content": "AI-generated comprehensive sales report with insights and recommendations",
        "generated_at": datetime.utcnow().isoformat(),
        "metrics": {
            "total_interactions": 10,
            "sentiment_score": 0.8,
            "conversion_rate": 0.15
        }
    }

@app.post("/api/agents/analyze-sentiment")
async def analyze_sentiment(request: dict):
    return {
        "analysis_id": f"SENT_{datetime.utcnow().strftime('%Y%m%d_%H%M%S')}",
        "overall_sentiment": "positive",
        "sentiment_score": 0.75,
        "analysis_details": "Sentiment analysis shows positive engagement patterns",
        "analyzed_at": datetime.utcnow().isoformat()
    }

@app.post("/api/agents/recommend-action")
async def recommend_action(request: dict):
    return {
        "recommendation_id": f"REC_{datetime.utcnow().strftime('%Y%m%d_%H%M%S')}",
        "recommendations": "AI-powered action recommendations based on interaction context and goals",
        "priority": "high",
        "estimated_impact": "high",
        "generated_at": datetime.utcnow().isoformat()
    }

if __name__ == "__main__":
    print("🚀 Starting Simple Backend Server")
    print("📍 Backend: http://localhost:8000")
    print("📚 API Docs: http://localhost:8000/docs")
    uvicorn.run(app, host="0.0.0.0", port=8000)
