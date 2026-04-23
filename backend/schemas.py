from pydantic import BaseModel, EmailStr
from typing import Optional, List, Dict, Any
from datetime import datetime

class HCPBase(BaseModel):
    first_name: str
    last_name: str
    email: EmailStr
    phone: Optional[str] = None
    specialty: Optional[str] = None
    hospital: Optional[str] = None
    address: Optional[str] = None

class HCPCreate(HCPBase):
    pass

class HCPUpdate(BaseModel):
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    email: Optional[EmailStr] = None
    phone: Optional[str] = None
    specialty: Optional[str] = None
    hospital: Optional[str] = None
    address: Optional[str] = None

class HCP(HCPBase):
    id: int
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True

class UserBase(BaseModel):
    username: str
    email: EmailStr
    full_name: Optional[str] = None
    role: str = "sales_rep"

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: int
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True

class InteractionBase(BaseModel):
    interaction_type: str
    summary: Optional[str] = None
    entities: Optional[Dict[str, Any]] = None
    sentiment: Optional[str] = None
    action_items: Optional[List[str]] = None
    duration_minutes: Optional[int] = None

class InteractionCreate(InteractionBase):
    hcp_id: int
    user_id: int
    raw_text: str

class InteractionUpdate(BaseModel):
    interaction_type: Optional[str] = None
    summary: Optional[str] = None
    entities: Optional[Dict[str, Any]] = None
    sentiment: Optional[str] = None
    action_items: Optional[List[str]] = None
    duration_minutes: Optional[int] = None

class Interaction(InteractionBase):
    id: int
    hcp_id: int
    user_id: int
    raw_text: str
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True

class MeetingBase(BaseModel):
    title: str
    description: Optional[str] = None
    scheduled_datetime: datetime
    duration_minutes: int = 60
    status: str = "scheduled"
    meeting_link: Optional[str] = None

class MeetingCreate(MeetingBase):
    hcp_id: int
    user_id: int

class Meeting(MeetingBase):
    id: int
    hcp_id: int
    user_id: int
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True

class ReportBase(BaseModel):
    title: str
    report_type: str
    content: Optional[str] = None
    metrics: Optional[Dict[str, Any]] = None

class ReportCreate(ReportBase):
    user_id: int

class Report(ReportBase):
    id: int
    user_id: int
    generated_at: datetime
    
    class Config:
        from_attributes = True

# LangGraph Tool Request/Response Schemas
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
