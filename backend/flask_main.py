from flask import Flask, jsonify, request
from flask_cors import CORS
from datetime import datetime
import json

app = Flask(__name__)
CORS(app, origins=["http://localhost:3000"])

# Sample data for demo
sample_hcps = [
    {"id": 1, "first_name": "Dr. John", "last_name": "Smith", "specialty": "Cardiology", "hospital": "City Hospital"},
    {"id": 2, "first_name": "Dr. Sarah", "last_name": "Johnson", "specialty": "Neurology", "hospital": "Medical Center"},
    {"id": 3, "first_name": "Dr. Michael", "last_name": "Brown", "specialty": "Pediatrics", "hospital": "Children's Hospital"},
]

sample_interactions = []

@app.route("/")
def root():
    return jsonify({"message": "AI-First CRM HCP Module API - Flask Version"})

@app.route("/api/hcps", methods=["GET"])
def get_hcps():
    return jsonify(sample_hcps)

@app.route("/api/hcps/<int:hcp_id>", methods=["GET"])
def get_hcp(hcp_id):
    hcp = next((hcp for hcp in sample_hcps if hcp["id"] == hcp_id), None)
    if not hcp:
        return jsonify({"error": "HCP not found"}), 404
    return jsonify(hcp)

@app.route("/api/interactions", methods=["POST"])
def log_interaction():
    data = request.get_json()
    
    # Simulate AI processing
    interaction_id = len(sample_interactions) + 1
    raw_text = data.get("raw_text", "").lower()
    
    # Simple AI processing simulation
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
    
    new_interaction = {
        "id": interaction_id,
        "hcp_id": data.get("hcp_id"),
        "user_id": data.get("user_id"),
        "interaction_type": data.get("interaction_type"),
        "summary": f"Summary of {data.get('interaction_type')} with HCP {data.get('hcp_id')}: {data.get('raw_text', '')[:100]}...",
        "sentiment": sentiment,
        "entities": entities,
        "action_items": action_items,
        "raw_text": data.get("raw_text"),
        "duration_minutes": data.get("duration_minutes"),
        "created_at": datetime.utcnow().isoformat()
    }
    
    sample_interactions.append(new_interaction)
    return jsonify(new_interaction)

@app.route("/api/interactions", methods=["GET"])
def get_interactions():
    skip = int(request.args.get("skip", 0))
    limit = int(request.args.get("limit", 100))
    return jsonify(sample_interactions[skip:skip+limit])

@app.route("/api/interactions/<int:interaction_id>", methods=["GET"])
def get_interaction(interaction_id):
    interaction = next((int for int in sample_interactions if int["id"] == interaction_id), None)
    if not interaction:
        return jsonify({"error": "Interaction not found"}), 404
    return jsonify(interaction)

@app.route("/api/interactions/<int:interaction_id>", methods=["PUT"])
def edit_interaction(interaction_id):
    data = request.get_json()
    interaction = next((int for int in sample_interactions if int["id"] == interaction_id), None)
    if not interaction:
        return jsonify({"error": "Interaction not found"}), 404
    
    # Update fields
    for field, value in data.items():
        if field in interaction:
            interaction[field] = value
    
    return jsonify(interaction)

# Simple AI endpoints for demo
@app.route("/api/agents/schedule-meeting", methods=["POST"])
def schedule_meeting():
    data = request.get_json()
    return jsonify({
        "status": "scheduled",
        "meeting_id": f"MTG_{datetime.utcnow().strftime('%Y%m%d_%H%M%S')}",
        "generated_agenda": f"AI-generated agenda for {data.get('meeting_type', 'follow-up')} meeting with HCP {data.get('hcp_id')}",
        "suggested_duration": 60,
        "optimization_notes": "Meeting scheduled based on HCP availability and priorities"
    })

@app.route("/api/agents/generate-report", methods=["POST"])
def generate_report():
    data = request.get_json()
    return jsonify({
        "report_id": f"RPT_{datetime.utcnow().strftime('%Y%m%d_%H%M%S')}",
        "content": f"AI-generated comprehensive sales report for {data.get('report_type', 'weekly')} period with insights and recommendations",
        "generated_at": datetime.utcnow().isoformat(),
        "metrics": {
            "total_interactions": len(sample_interactions),
            "sentiment_score": 0.8,
            "conversion_rate": 0.15
        }
    })

@app.route("/api/agents/analyze-sentiment", methods=["POST"])
def analyze_sentiment():
    data = request.get_json()
    interaction_ids = data.get("interaction_ids", [])
    analyzed_interactions = [int for int in sample_interactions if int["id"] in interaction_ids]
    positive_count = sum(1 for int in analyzed_interactions if int.get("sentiment") == "positive")
    total_count = len(analyzed_interactions)
    overall_sentiment = "positive" if positive_count > total_count/2 else "neutral"
    
    return jsonify({
        "analysis_id": f"SENT_{datetime.utcnow().strftime('%Y%m%d_%H%M%S')}",
        "overall_sentiment": overall_sentiment,
        "sentiment_score": positive_count / total_count if total_count > 0 else 0.5,
        "analysis_details": f"Analyzed {total_count} interactions with {positive_count} positive sentiments",
        "analyzed_at": datetime.utcnow().isoformat()
    })

@app.route("/api/agents/recommend-action", methods=["POST"])
def recommend_action():
    data = request.get_json()
    return jsonify({
        "recommendation_id": f"REC_{datetime.utcnow().strftime('%Y%m%d_%H%M%S')}",
        "recommendations": f"AI-powered action recommendations for HCP {data.get('hcp_id')} based on context: {data.get('interaction_context', 'No specific context')}",
        "priority": "high",
        "estimated_impact": "high",
        "generated_at": datetime.utcnow().isoformat()
    })

if __name__ == "__main__":
    print("🚀 Starting Flask Backend Server")
    print("📍 Backend: http://localhost:8000")
    print("✅ Using Flask for maximum compatibility")
    app.run(host="0.0.0.0", port=8000, debug=True)
