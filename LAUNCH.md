# 🚀 Launch AI-First CRM HCP Module

## Single Link Access

### Option 1: Quick Start (Recommended)
```bash
python start.py
```
This will start both frontend and backend servers simultaneously:
- **Frontend**: http://localhost:3000 (Main Application)
- **Backend**: http://localhost:8000 (API Only)
- **API Docs**: http://localhost:8000/docs

### Option 2: Docker Deployment
```bash
docker-compose up
```
This will run everything in containers with automatic database setup.

### Option 3: Manual Start
```bash
# Terminal 1 - Backend
cd backend && python main.py

# Terminal 2 - Frontend  
cd frontend && npm start
```

## 📱 Main Application Access

**Primary URL**: http://localhost:3000

This single URL provides access to:
- 🏠 **Dashboard** - Overview and quick actions
- 📝 **Log Interaction** - Dual interface (Form + Chat)
- 📋 **Interactions List** - View and edit all interactions
- 🤖 **AI Tools** - All LangGraph agent tools

## 🔧 Setup Requirements

### Prerequisites
- Python 3.8+
- Node.js 16+
- PostgreSQL (or use Docker for automatic setup)
- Groq API Key

### Environment Setup
1. Copy environment files:
   ```bash
   cp backend/.env.example backend/.env
   cp frontend/.env.example frontend/.env
   ```

2. Update `backend/.env` with your Groq API key:
   ```
   GROQ_API_KEY=your_groq_api_key_here
   DATABASE_URL=postgresql://user:password@localhost/crm_hcp_db
   ```

3. Install dependencies:
   ```bash
   python setup.py
   ```

## 🎯 Application Features

### Main Navigation
- **Dashboard** - Statistics, quick actions, recent interactions
- **Log Interaction** - Form or chat interface for logging
- **Interactions** - Complete list with editing capabilities

### AI-Powered Features
- **Automatic Summarization** - AI generates interaction summaries
- **Entity Extraction** - Identifies drugs, conditions, topics
- **Sentiment Analysis** - Determines interaction sentiment
- **Action Recommendations** - AI-powered next steps
- **Report Generation** - Comprehensive AI insights

### LangGraph Tools
1. **Log Interaction** - AI-powered interaction logging
2. **Edit Interaction** - AI-validated modifications
3. **Schedule Meeting** - AI-optimized scheduling
4. **Generate Report** - AI-driven reports
5. **Analyze Sentiment** - AI sentiment analysis
6. **Recommend Action** - AI recommendations

## 📹 Video Recording

For your 10-15 minute video demonstration:

1. **Start Application**: `python start.py`
2. **Open Browser**: Go to http://localhost:3000
3. **Demonstrate Features**:
   - Dashboard overview
   - Log Interaction (both form and chat)
   - Interactions list
   - All AI tools working
4. **Explain Architecture**: Show code structure
5. **Personal Summary**: Your understanding and challenges

## 🆘 Troubleshooting

### Common Issues

**Port Already in Use**
```bash
# Check what's using ports 3000 and 8000
netstat -ano | findstr :3000
netstat -ano | findstr :8000

# Kill processes if needed
taskkill /PID <PID> /F
```

**Dependencies Missing**
```bash
# Reinstall everything
python setup.py
```

**Database Connection**
```bash
# Use Docker for automatic database
docker-compose up db
```

**API Key Issues**
- Ensure GROQ_API_KEY is set in backend/.env
- Get key from https://console.groq.com/

## 🎉 Success Indicators

When everything is working, you should see:
- ✅ Backend server running on port 8000
- ✅ Frontend server running on port 3000
- ✅ Database connected successfully
- ✅ API accessible at http://localhost:8000/docs
- ✅ Main application at http://localhost:3000

**Single Link for Everything**: http://localhost:3000 🚀
