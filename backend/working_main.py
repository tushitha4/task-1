from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
import uvicorn
from datetime import datetime
import json

app = FastAPI(title="AI-First CRM HCP Module - Working Version", version="1.0.0")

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
    entities: Dict[str, Any]
    action_items: List[str]
    raw_text: str
    duration_minutes: int
    created_at: datetime

class ScheduleMeetingRequest(BaseModel):
    hcp_id: int
    user_id: int
    preferred_date: str
    preferred_time: str
    meeting_type: str
    agenda: Optional[str] = None

class GenerateReportRequest(BaseModel):
    user_id: int
    report_type: str
    date_range: Optional[Dict[str, str]] = None
    include_metrics: List[str] = []

class AnalyzeSentimentRequest(BaseModel):
    interaction_ids: List[int]
    analysis_type: str = "individual"

class RecommendActionRequest(BaseModel):
    hcp_id: int
    user_id: int
    interaction_context: Optional[str] = None
    goals: Optional[List[str]] = None

@app.get("/")
async def root():
    return {"message": "AI-First CRM HCP Module API - Working Version"}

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
    
    # Simple AI processing simulation
    raw_text = interaction.raw_text.lower()
    sentiment = "positive" if any(word in raw_text for word in ["interested", "good", "excellent", "happy"]) else "neutral"
    
    # Extract entities (simple simulation)
    entities = {
        "drugs": [],
        "conditions": [],
        "topics": []
    }
    
    # Generate action items
    action_items = ["Follow up next week"]
    if "clinical" in raw_text:
        action_items.append("Send clinical trial data")
    if "meeting" in raw_text:
        action_items.append("Schedule follow-up meeting")
    
    new_interaction = Interaction(
        id=interaction_id,
        hcp_id=interaction.hcp_id,
        user_id=interaction.user_id,
        interaction_type=interaction.interaction_type,
        summary=f"Summary of {interaction.interaction_type} with HCP {interaction.hcp_id}: {interaction.raw_text[:100]}...",
        sentiment=sentiment,
        entities=entities,
        action_items=action_items,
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

# AI endpoints for demo
@app.post("/api/agents/schedule-meeting")
async def schedule_meeting(request: ScheduleMeetingRequest):
    return {
        "status": "scheduled",
        "meeting_id": f"MTG_{datetime.utcnow().strftime('%Y%m%d_%H%M%S')}",
        "generated_agenda": f"AI-generated agenda for {request.meeting_type} meeting with HCP {request.hcp_id}",
        "suggested_duration": 60,
        "optimization_notes": "Meeting scheduled based on HCP availability and priorities"
    }

@app.post("/api/agents/generate-report")
async def generate_report(request: GenerateReportRequest):
    return {
        "report_id": f"RPT_{datetime.utcnow().strftime('%Y%m%d_%H%M%S')}",
        "content": "AI-generated comprehensive sales report with insights and recommendations for " + request.report_type + " period",
        "generated_at": datetime.utcnow().isoformat(),
        "metrics": {
            "total_interactions": len(sample_interactions),
            "sentiment_score": 0.8,
            "conversion_rate": 0.15
        }
    }

@app.post("/api/agents/analyze-sentiment")
async def analyze_sentiment(request: AnalyzeSentimentRequest):
    analyzed_interactions = [int for int in sample_interactions if int.id in request.interaction_ids]
    positive_count = sum(1 for int in analyzed_interactions if int.sentiment == "positive")
    total_count = len(analyzed_interactions)
    overall_sentiment = "positive" if positive_count > total_count/2 else "neutral"
    
    return {
        "analysis_id": f"SENT_{datetime.utcnow().strftime('%Y%m%d_%H%M%S')}",
        "overall_sentiment": overall_sentiment,
        "sentiment_score": positive_count / total_count if total_count > 0 else 0.5,
        "analysis_details": f"Analyzed {total_count} interactions with {positive_count} positive sentiments",
        "analyzed_at": datetime.utcnow().isoformat()
    }

@app.post("/api/agents/recommend-action")
async def recommend_action(request: RecommendActionRequest):
    return {
        "recommendation_id": f"REC_{datetime.utcnow().strftime('%Y%m%d_%H%M%S')}",
        "recommendations": f"AI-powered action recommendations for HCP {request.hcp_id} based on context: {request.interaction_context or 'No specific context'}",
        "priority": "high",
        "estimated_impact": "high",
        "generated_at": datetime.utcnow().isoformat()
    }

if __name__ == "__main__":
    print("🚀 Starting Working Backend Server")
    print("📍 Backend: http://localhost:8000")
    print("📚 API Docs: http://localhost:8000/docs")
    print("✅ Using compatible versions for Python 3.13")
    uvicorn.run(app, host="0.0.0.0", port=8000)
