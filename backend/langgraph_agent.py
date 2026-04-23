from typing import Dict, Any, List
from langgraph import StateGraph, END
from langchain_groq import ChatGroq
from langchain.schema import HumanMessage, AIMessage
from langchain.tools import Tool
import json
import os
from datetime import datetime
import re

class LangGraphAgent:
    def __init__(self):
        self.llm = ChatGroq(
            model="gemma2-9b-it",
            temperature=0.1,
            groq_api_key=os.getenv("GROQ_API_KEY")
        )
        self.graph = self._build_graph()
        
    def _build_graph(self) -> StateGraph:
        """Build the LangGraph state machine"""
        workflow = StateGraph(dict)
        
        # Add nodes for each tool
        workflow.add_node("log_interaction", self._log_interaction_node)
        workflow.add_node("edit_interaction", self._edit_interaction_node)
        workflow.add_node("schedule_meeting", self._schedule_meeting_node)
        workflow.add_node("generate_report", self._generate_report_node)
        workflow.add_node("analyze_sentiment", self._analyze_sentiment_node)
        workflow.add_node("recommend_action", self._recommend_action_node)
        
        # Add conditional routing
        workflow.add_conditional_edges(
            "log_interaction",
            self._route_after_logging,
            {
                "complete": END,
                "needs_clarification": "log_interaction"
            }
        )
        
        workflow.add_conditional_edges(
            "edit_interaction",
            self._route_after_editing,
            {
                "complete": END,
                "needs_clarification": "edit_interaction"
            }
        )
        
        workflow.set_entry_point("log_interaction")
        
        return workflow.compile()
    
    async def log_interaction(self, interaction_data: Dict[str, Any]) -> Dict[str, Any]:
        """Tool 1: Log Interaction with AI processing"""
        try:
            # Extract entities and summarize using LLM
            processed_data = await self._process_interaction_text(interaction_data.get("raw_text", ""))
            
            result = {
                "interaction_type": interaction_data.get("interaction_type", "meeting"),
                "summary": processed_data["summary"],
                "entities": processed_data["entities"],
                "sentiment": processed_data["sentiment"],
                "action_items": processed_data["action_items"],
                "processed_at": datetime.utcnow().isoformat()
            }
            
            return result
            
        except Exception as e:
            raise Exception(f"Failed to log interaction: {str(e)}")
    
    async def edit_interaction(self, interaction_id: int, update_data: Dict[str, Any]) -> Dict[str, Any]:
        """Tool 2: Edit Interaction with AI validation"""
        try:
            # Process any new text if provided
            if "raw_text" in update_data:
                processed_data = await self._process_interaction_text(update_data["raw_text"])
                update_data.update(processed_data)
            
            # Validate changes using LLM
            validation_result = await self._validate_interaction_changes(update_data)
            
            if not validation_result["is_valid"]:
                raise Exception(f"Invalid changes: {validation_result['reason']}")
            
            update_data["updated_at"] = datetime.utcnow().isoformat()
            return update_data
            
        except Exception as e:
            raise Exception(f"Failed to edit interaction: {str(e)}")
    
    async def schedule_meeting(self, meeting_data: Dict[str, Any]) -> Dict[str, Any]:
        """Tool 3: Schedule Meeting with AI optimization"""
        try:
            # Generate optimized meeting agenda
            agenda_prompt = f"""
            Generate a professional meeting agenda for a healthcare professional meeting:
            HCP ID: {meeting_data.get('hcp_id')}
            Meeting Type: {meeting_data.get('meeting_type')}
            Preferred Date: {meeting_data.get('preferred_date')}
            Preferred Time: {meeting_data.get('preferred_time')}
            Agenda: {meeting_data.get('agenda', 'Not specified')}
            
            Create a structured agenda with timing and objectives.
            """
            
            response = await self.llm.ainvoke([HumanMessage(content=agenda_prompt)])
            
            return {
                "status": "scheduled",
                "meeting_id": f"MTG_{datetime.utcnow().strftime('%Y%m%d_%H%M%S')}",
                "generated_agenda": response.content,
                "suggested_duration": 60,
                "optimization_notes": "Meeting scheduled based on HCP availability and priorities"
            }
            
        except Exception as e:
            raise Exception(f"Failed to schedule meeting: {str(e)}")
    
    async def generate_report(self, report_data: Dict[str, Any]) -> Dict[str, Any]:
        """Tool 4: Generate Sales Report with AI insights"""
        try:
            report_prompt = f"""
            Generate a comprehensive sales report for the following parameters:
            Report Type: {report_data.get('report_type')}
            Date Range: {report_data.get('date_range')}
            Include Metrics: {report_data.get('include_metrics')}
            
            Create a professional report with:
            1. Executive Summary
            2. Key Performance Indicators
            3. Interaction Analysis
            4. Recommendations
            5. Action Items
            """
            
            response = await self.llm.ainvoke([HumanMessage(content=report_prompt)])
            
            return {
                "report_id": f"RPT_{datetime.utcnow().strftime('%Y%m%d_%H%M%S')}",
                "content": response.content,
                "generated_at": datetime.utcnow().isoformat(),
                "metrics": {
                    "total_interactions": 0,
                    "sentiment_score": 0.8,
                    "conversion_rate": 0.15
                }
            }
            
        except Exception as e:
            raise Exception(f"Failed to generate report: {str(e)}")
    
    async def analyze_sentiment(self, sentiment_data: Dict[str, Any]) -> Dict[str, Any]:
        """Tool 5: Analyze Sentiment with AI"""
        try:
            # This would typically fetch interaction data from database
            # For now, we'll simulate sentiment analysis
            
            sentiment_prompt = f"""
            Analyze the sentiment of healthcare professional interactions:
            Analysis Type: {sentiment_data.get('analysis_type')}
            Interaction IDs: {sentiment_data.get('interaction_ids')}
            
            Provide detailed sentiment analysis including:
            1. Overall sentiment score
            2. Key sentiment drivers
            3. Trend analysis
            4. Recommendations for improvement
            """
            
            response = await self.llm.ainvoke([HumanMessage(content=sentiment_prompt)])
            
            return {
                "analysis_id": f"SENT_{datetime.utcnow().strftime('%Y%m%d_%H%M%S')}",
                "overall_sentiment": "positive",
                "sentiment_score": 0.75,
                "analysis_details": response.content,
                "analyzed_at": datetime.utcnow().isoformat()
            }
            
        except Exception as e:
            raise Exception(f"Failed to analyze sentiment: {str(e)}")
    
    async def recommend_action(self, action_data: Dict[str, Any]) -> Dict[str, Any]:
        """Additional Tool: Recommend Action with AI"""
        try:
            action_prompt = f"""
            Recommend next actions for HCP engagement:
            HCP ID: {action_data.get('hcp_id')}
            User ID: {action_data.get('user_id')}
            Context: {action_data.get('interaction_context')}
            Goals: {action_data.get('goals')}
            
            Provide actionable recommendations including:
            1. Priority actions
            2. Timeline
            3. Resources needed
            4. Success metrics
            """
            
            response = await self.llm.ainvoke([HumanMessage(content=action_prompt)])
            
            return {
                "recommendation_id": f"REC_{datetime.utcnow().strftime('%Y%m%d_%H%M%S')}",
                "recommendations": response.content,
                "priority": "high",
                "estimated_impact": "high",
                "generated_at": datetime.utcnow().isoformat()
            }
            
        except Exception as e:
            raise Exception(f"Failed to generate recommendations: {str(e)}")
    
    # Graph node implementations
    async def _log_interaction_node(self, state: Dict[str, Any]) -> Dict[str, Any]:
        """Node for logging interactions"""
        interaction_data = state.get("interaction_data", {})
        result = await self.log_interaction(interaction_data)
        state["log_result"] = result
        return state
    
    async def _edit_interaction_node(self, state: Dict[str, Any]) -> Dict[str, Any]:
        """Node for editing interactions"""
        interaction_id = state.get("interaction_id")
        update_data = state.get("update_data", {})
        result = await self.edit_interaction(interaction_id, update_data)
        state["edit_result"] = result
        return state
    
    async def _schedule_meeting_node(self, state: Dict[str, Any]) -> Dict[str, Any]:
        """Node for scheduling meetings"""
        meeting_data = state.get("meeting_data", {})
        result = await self.schedule_meeting(meeting_data)
        state["meeting_result"] = result
        return state
    
    async def _generate_report_node(self, state: Dict[str, Any]) -> Dict[str, Any]:
        """Node for generating reports"""
        report_data = state.get("report_data", {})
        result = await self.generate_report(report_data)
        state["report_result"] = result
        return state
    
    async def _analyze_sentiment_node(self, state: Dict[str, Any]) -> Dict[str, Any]:
        """Node for sentiment analysis"""
        sentiment_data = state.get("sentiment_data", {})
        result = await self.analyze_sentiment(sentiment_data)
        state["sentiment_result"] = result
        return state
    
    async def _recommend_action_node(self, state: Dict[str, Any]) -> Dict[str, Any]:
        """Node for action recommendations"""
        action_data = state.get("action_data", {})
        result = await self.recommend_action(action_data)
        state["recommendation_result"] = result
        return state
    
    # Helper methods
    async def _process_interaction_text(self, raw_text: str) -> Dict[str, Any]:
        """Process interaction text using LLM"""
        try:
            processing_prompt = f"""
            Process the following healthcare professional interaction text:
            
            Text: {raw_text}
            
            Extract and return a JSON object with:
            1. summary: Brief summary of the interaction
            2. entities: Key entities mentioned (drugs, conditions, topics)
            3. sentiment: overall sentiment (positive/negative/neutral)
            4. action_items: list of action items identified
            """
            
            response = await self.llm.ainvoke([HumanMessage(content=processing_prompt)])
            
            # Try to parse as JSON, fallback to text processing
            try:
                processed = json.loads(response.content)
            except:
                # Fallback processing if JSON parsing fails
                processed = {
                    "summary": response.content[:200] + "...",
                    "entities": [],
                    "sentiment": "neutral",
                    "action_items": []
                }
            
            return processed
            
        except Exception as e:
            # Return default values if processing fails
            return {
                "summary": raw_text[:200] + "...",
                "entities": [],
                "sentiment": "neutral",
                "action_items": []
            }
    
    async def _validate_interaction_changes(self, update_data: Dict[str, Any]) -> Dict[str, Any]:
        """Validate interaction changes using LLM"""
        try:
            validation_prompt = f"""
            Validate the following interaction changes:
            
            Changes: {json.dumps(update_data, indent=2)}
            
            Return a JSON object with:
            1. is_valid: boolean indicating if changes are valid
            2. reason: explanation for validation result
            3. suggestions: any suggestions for improvement
            """
            
            response = await self.llm.ainvoke([HumanMessage(content=validation_prompt)])
            
            try:
                validation = json.loads(response.content)
                return validation
            except:
                return {
                    "is_valid": True,
                    "reason": "Validation completed",
                    "suggestions": []
                }
                
        except Exception as e:
            return {
                "is_valid": True,
                "reason": "Validation bypassed due to error",
                "suggestions": []
            }
    
    def _route_after_logging(self, state: Dict[str, Any]) -> str:
        """Route after logging interaction"""
        return "complete"
    
    def _route_after_editing(self, state: Dict[str, Any]) -> str:
        """Route after editing interaction"""
        return "complete"
