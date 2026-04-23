# Vercel Deployment Guide

## Quick Deployment

### Option 1: Frontend Only (Recommended for Demo)
1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

3. Deploy to Vercel:
   ```bash
   vercel --prod
   ```

4. Set environment variables in Vercel dashboard:
   - `REACT_APP_API_URL`: Your backend API URL
   - `REACT_APP_ENV`: `production`

### Option 2: Full Stack with Serverless Functions

1. Deploy from root directory:
   ```bash
   vercel --prod
   ```

2. Configure environment variables in Vercel:
   - `DATABASE_URL`: Your production database URL
   - `GROQ_API_KEY`: Your Groq API key
   - `SECRET_KEY`: Your secret key
   - `PYTHON_VERSION`: `3.9`

## Environment Setup

### Frontend Environment Variables (.env.production)
```
REACT_APP_API_URL=/api
REACT_APP_ENV=production
```

### Backend Environment Variables
Set these in Vercel dashboard:
- `DATABASE_URL=postgresql://user:password@host/dbname`
- `GROQ_API_KEY=your_groq_api_key`
- `DEBUG=False`
- `SECRET_KEY=your_production_secret_key`

## Deployment Notes

1. **Frontend-Only Deployment**: Easier, but requires separate backend hosting
2. **Full Stack Deployment**: More complex but self-contained
3. **Database**: Use PostgreSQL (recommended) or MySQL
4. **API Keys**: Keep Groq API key secure in Vercel environment variables

## Post-Deployment

1. Test all API endpoints
2. Verify AI functionality with Groq integration
3. Check database connectivity
4. Test LangGraph agent tools
5. Verify CORS configuration

## Troubleshooting

- If API calls fail, check environment variables
- For build errors, verify dependencies in requirements.txt
- Database connection issues? Check DATABASE_URL format
- CORS problems? Verify allowed origins in backend
