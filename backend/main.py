from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List, Optional
import uvicorn
from database import get_db, engine
import models
import schemas
from langgraph_agent import LangGraphAgent
from dotenv import load_dotenv
import os

load_dotenv()

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="AI-First CRM HCP Module", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

langgraph_agent = LangGraphAgent()

@app.get("/")
async def root():
    return {"message": "AI-First CRM HCP Module API"}

@app.post("/api/interactions", response_model=schemas.Interaction)
async def log_interaction(interaction: schemas.InteractionCreate, db: Session = Depends(get_db)):
    """Log a new HCP interaction using LangGraph agent"""
    try:
        result = await langgraph_agent.log_interaction(interaction.dict())
        
        db_interaction = models.Interaction(
            hcp_id=interaction.hcp_id,
            user_id=interaction.user_id,
            interaction_type=result["interaction_type"],
            summary=result["summary"],
            entities=result["entities"],
            sentiment=result["sentiment"],
            action_items=result["action_items"],
            raw_text=interaction.raw_text,
            duration_minutes=interaction.duration_minutes
        )
        
        db.add(db_interaction)
        db.commit()
        db.refresh(db_interaction)
        
        return db_interaction
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.put("/api/interactions/{interaction_id}", response_model=schemas.Interaction)
async def edit_interaction(interaction_id: int, interaction: schemas.InteractionUpdate, db: Session = Depends(get_db)):
    """Edit an existing HCP interaction using LangGraph agent"""
    db_interaction = db.query(models.Interaction).filter(models.Interaction.id == interaction_id).first()
    if not db_interaction:
        raise HTTPException(status_code=404, detail="Interaction not found")
    
    try:
        result = await langgraph_agent.edit_interaction(interaction_id, interaction.dict())
        
        for field, value in result.items():
            setattr(db_interaction, field, value)
        
        db.commit()
        db.refresh(db_interaction)
        
        return db_interaction
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/interactions", response_model=List[schemas.Interaction])
async def get_interactions(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """Get all interactions with pagination"""
    interactions = db.query(models.Interaction).offset(skip).limit(limit).all()
    return interactions

@app.get("/api/interactions/{interaction_id}", response_model=schemas.Interaction)
async def get_interaction(interaction_id: int, db: Session = Depends(get_db)):
    """Get a specific interaction by ID"""
    interaction = db.query(models.Interaction).filter(models.Interaction.id == interaction_id).first()
    if not interaction:
        raise HTTPException(status_code=404, detail="Interaction not found")
    return interaction

@app.post("/api/agents/schedule-meeting")
async def schedule_meeting(request: schemas.ScheduleMeetingRequest):
    """Schedule a meeting with HCP using LangGraph agent"""
    try:
        result = await langgraph_agent.schedule_meeting(request.dict())
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/agents/generate-report")
async def generate_report(request: schemas.GenerateReportRequest):
    """Generate sales report using LangGraph agent"""
    try:
        result = await langgraph_agent.generate_report(request.dict())
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/agents/analyze-sentiment")
async def analyze_sentiment(request: schemas.AnalyzeSentimentRequest):
    """Analyze sentiment of interactions using LangGraph agent"""
    try:
        result = await langgraph_agent.analyze_sentiment(request.dict())
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/agents/recommend-action")
async def recommend_action(request: schemas.RecommendActionRequest):
    """Get AI-powered action recommendations using LangGraph agent"""
    try:
        result = await langgraph_agent.recommend_action(request.dict())
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
