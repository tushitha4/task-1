# AI-First CRM HCP Module - Task 1

## Overview

This is an AI-first Customer Relationship Management (CRM) system specifically designed for Healthcare Professional (HCP) engagement. The system leverages LangGraph agents and Groq's LLM models to provide intelligent interaction logging, analysis, and recommendations for field representatives.

## 🚀 Features

### Core Functionality
- **Dual Interface Logging**: Choose between structured forms or conversational chat for logging HCP interactions
- **AI-Powered Processing**: Automatic summarization, entity extraction, and sentiment analysis
- **LangGraph Agent System**: 5 specialized AI tools for sales activities
- **Real-time Recommendations**: Get AI-powered action suggestions based on interaction context

### LangGraph Agent Tools
1. **Log Interaction**: Captures and processes interaction data with LLM summarization and entity extraction
2. **Edit Interaction**: Allows modification of logged data with AI validation
3. **Schedule Meeting**: Optimizes meeting scheduling with AI-generated agendas
4. **Generate Report**: Creates comprehensive sales reports with AI insights
5. **Analyze Sentiment**: Performs sentiment analysis on interactions
6. **Recommend Action**: Provides AI-powered action recommendations

## 🛠 Tech Stack

### Backend
- **Framework**: Python FastAPI
- **AI Framework**: LangGraph with Groq integration
- **LLM**: Groq gemma2-9b-it model (with llama-3.3-70b-versatile support)
- **Database**: PostgreSQL (configurable for MySQL)
- **ORM**: SQLAlchemy with Alembic migrations

### Frontend
- **Framework**: React 18
- **State Management**: Redux Toolkit
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Styling**: Custom CSS with Google Inter font
- **UI Components**: Custom component library

### Database Schema
- **HCP Table**: Healthcare professional information
- **Users Table**: Sales representative data
- **Interactions Table**: Logged interactions with AI-processed data
- **Meetings Table**: Scheduled meetings with AI optimization
- **Reports Table**: Generated AI reports

## 📋 Requirements

### Prerequisites
- Python 3.8+
- Node.js 16+
- PostgreSQL or MySQL database
- Groq API key

### Environment Variables
Create `.env` file in backend directory:
```env
DATABASE_URL=postgresql://user:password@localhost/crm_hcp_db
GROQ_API_KEY=your_groq_api_key_here
DEBUG=True
SECRET_KEY=your_secret_key_here
```

## 🚀 Installation & Setup

### 🎯 Quick Start - Single Link Access (Recommended)

**Option 1: Automated Launch**
```bash
python start.py
```
This starts both servers simultaneously:
- **Main Application**: http://localhost:3000 (Single link for everything)
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs

**Option 2: Docker Deployment**
```bash
docker-compose up
```
Complete setup with automatic database.

**Option 3: Manual Setup**
Follow the detailed instructions below.

### 🔧 Manual Setup

#### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Set up database:
```bash
# Create database
createdb crm_hcp_db

# Run migrations (if using Alembic)
# alembic upgrade head
```

5. Start the backend server:
```bash
python main.py
```

Backend will run on `http://localhost:8000`

#### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm start
```

Frontend will run on `http://localhost:3000`

### 📱 Single Link Access

**Primary URL**: http://localhost:3000

This single link provides access to:
- 🏠 **Dashboard** - Overview and quick actions
- 📝 **Log Interaction** - Form and chat interfaces
- 📋 **Interactions List** - View and edit all interactions
- 🤖 **All AI Tools** - LangGraph agent integration

The frontend automatically proxies API requests to the backend, so you only need to use http://localhost:3000 for the complete application experience.

## 📖 Usage

### Logging Interactions

#### Form Interface
1. Navigate to "Log Interaction" page
2. Select Healthcare Professional from dropdown
3. Choose interaction type (Meeting, Call, Email, etc.)
4. Enter detailed interaction description
5. Set duration in minutes
6. Click "Log Interaction" to save

#### Chat Interface
1. Switch to "Chat Interface" tab
2. Type your interaction details in natural language
3. AI will process and extract relevant information
4. Confirm the extracted details before logging

### AI-Powered Features

#### Getting Recommendations
1. Select an HCP in the form
2. Click "Get AI Recommendations"
3. Receive personalized action suggestions

#### Generating Reports
1. Go to Dashboard
2. Click "Generate AI Report"
3. Select report type and date range
4. AI generates comprehensive analysis

#### Sentiment Analysis
1. Go to Dashboard
2. Click "Analyze Sentiment"
3. AI analyzes recent interactions
4. View sentiment trends and insights

## 🔧 API Endpoints

### Interaction Management
- `POST /api/interactions` - Log new interaction
- `PUT /api/interactions/{id}` - Edit interaction
- `GET /api/interactions` - Get all interactions
- `GET /api/interactions/{id}` - Get specific interaction

### LangGraph Agent Tools
- `POST /api/agents/schedule-meeting` - Schedule meeting with AI
- `POST /api/agents/generate-report` - Generate AI report
- `POST /api/agents/analyze-sentiment` - Analyze sentiment
- `POST /api/agents/recommend-action` - Get AI recommendations

### HCP Management
- `GET /api/hcps` - Get all HCPs
- `GET /api/hcps/{id}` - Get specific HCP
- `POST /api/hcps` - Create new HCP
- `PUT /api/hcps/{id}` - Update HCP
- `DELETE /api/hcps/{id}` - Delete HCP

## 🧠 AI Architecture

### LangGraph Agent Flow
```
User Input → LangGraph State Machine → Tool Selection → LLM Processing → Response
```

### Tool Processing Pipeline
1. **Input Validation**: Verify request parameters
2. **LLM Processing**: Use Groq models for text analysis
3. **Entity Extraction**: Identify drugs, conditions, topics
4. **Sentiment Analysis**: Determine interaction sentiment
5. **Action Item Generation**: Extract actionable items
6. **Response Formatting**: Structure output for frontend

### LLM Integration
- **Primary Model**: Groq gemma2-9b-it for fast processing
- **Fallback Model**: llama-3.3-70b-versatile for complex tasks
- **Temperature**: 0.1 for consistent outputs
- **Token Management**: Automatic truncation for long inputs

## 🎯 Key Features Demonstrated

### Task Requirements Met ✅

1. **LangGraph Integration**: Full agent system with 5+ tools
2. **Groq LLM Integration**: gemma2-9b-it model implementation
3. **Dual Interface**: Both form and chat interaction logging
4. **AI Processing**: Summarization, entity extraction, sentiment analysis
5. **React/Redux Frontend**: Modern UI with state management
6. **FastAPI Backend**: RESTful API with async support
7. **Database Integration**: PostgreSQL with SQLAlchemy ORM

### LangGraph Tools Demonstrated
1. ✅ **Log Interaction**: AI-powered interaction logging
2. ✅ **Edit Interaction**: AI-validated interaction editing
3. ✅ **Schedule Meeting**: AI-optimized meeting scheduling
4. ✅ **Generate Report**: AI-driven report generation
5. ✅ **Analyze Sentiment**: AI sentiment analysis
6. ✅ **Recommend Action**: AI action recommendations

## 🧪 Testing

### Running Tests

#### Backend Tests
```bash
cd backend
pytest
```

#### Frontend Tests
```bash
cd frontend
npm test
```

### Manual Testing Checklist

#### Log Interaction Screen
- [ ] Form interface loads correctly
- [ ] Chat interface functions properly
- [ ] HCP selection works
- [ ] Interaction logging saves data
- [ ] AI processing completes successfully

#### LangGraph Tools
- [ ] Log Interaction tool processes data
- [ ] Edit Interaction tool validates changes
- [ ] Schedule Meeting tool generates agendas
- [ ] Generate Report tool creates reports
- [ ] Analyze Sentiment tool provides insights
- [ ] Recommend Action tool gives suggestions

#### Dashboard
- [ ] Statistics display correctly
- [ ] Quick actions work
- [ ] AI results appear properly
- [ ] Recent interactions load

## 📱 Screenshots & Demo

### Main Features
1. **Dashboard**: Overview with statistics and quick actions
2. **Log Interaction Screen**: Dual interface with form and chat
3. **Interactions List**: View and edit all interactions
4. **AI Integration**: Real-time AI processing and recommendations

### Video Recording Guidelines
For the 10-15 minute video demonstration:

1. **Frontend Walkthrough** (2-3 minutes)
   - Show dashboard and navigation
   - Demonstrate the log interaction screen
   - Switch between form and chat interfaces

2. **LangGraph Tools Demonstration** (5-7 minutes)
   - Log Interaction: Show AI processing
   - Edit Interaction: Demonstrate validation
   - Schedule Meeting: Show AI agenda generation
   - Generate Report: Display AI insights
   - Analyze Sentiment: Show sentiment analysis
   - Recommend Action: Display AI recommendations

3. **Architecture Explanation** (2-3 minutes)
   - Explain LangGraph agent flow
   - Show database schema
   - Demonstrate API integration
   - Explain AI processing pipeline

4. **Personal Understanding** (1-2 minutes)
   - Summarize key learnings
   - Explain challenges faced
   - Discuss technical decisions

## 🚀 Deployment

### Production Deployment

#### Backend
```bash
# Using Docker
docker build -t crm-hcp-backend .
docker run -p 8000:8000 crm-hcp-backend
```

#### Frontend
```bash
# Build for production
npm run build

# Serve with nginx or similar
```

### Environment Configuration
- Set production database URL
- Configure Groq API key
- Set up proper CORS origins
- Configure SSL certificates

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Make changes
4. Add tests
5. Submit pull request

## 📄 License

This project is part of the Career Launch Program Assignment.

## 📞 Support

For questions or issues:
- Check the troubleshooting section
- Review API documentation
- Examine error logs

---

## 🎉 Summary

This AI-First CRM HCP Module successfully demonstrates:

- **Advanced AI Integration**: LangGraph agents with Groq LLM models
- **Modern Web Development**: React/Redux frontend with FastAPI backend
- **Intelligent Processing**: Automatic entity extraction and sentiment analysis
- **User-Centric Design**: Dual interface for flexible interaction logging
- **Enterprise Architecture**: Scalable database design and API structure

The system provides field representatives with powerful AI tools to enhance their HCP engagement through intelligent interaction logging, analysis, and recommendations.
