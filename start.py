#!/usr/bin/env python3
"""
Unified Server Starter for AI-First CRM HCP Module
Runs both frontend and backend from a single command
"""

import subprocess
import sys
import os
import time
import threading
from pathlib import Path

def run_command(command, cwd=None):
    """Run a command and return the process"""
    try:
        if os.name == 'nt':  # Windows
            process = subprocess.Popen(command, shell=True, cwd=cwd, 
                                creationflags=subprocess.CREATE_NEW_CONSOLE)
        else:  # Unix/Linux/Mac
            process = subprocess.Popen(command, shell=True, cwd=cwd, 
                                stdout=subprocess.PIPE, stderr=subprocess.PIPE)
        return process
    except Exception as e:
        print(f"Error starting {command}: {e}")
        return None

def check_port(port):
    """Check if a port is available"""
    import socket
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        try:
            s.bind(('localhost', port))
            return True
        except:
            return False

def main():
    """Main function to start both servers"""
    print("🚀 Starting AI-First CRM HCP Module")
    print("=" * 50)
    
    # Check if we're in the right directory
    if not Path("README.md").exists():
        print("❌ Please run this script from the project root directory")
        return False
    
    # Check ports
    if not check_port(8000):
        print("❌ Port 8000 is already in use")
        print("   Please stop the backend server or use a different port")
        return False
    
    if not check_port(3000):
        print("❌ Port 3000 is already in use")
        print("   Please stop the frontend server or use a different port")
        return False
    
    print("📍 Project Structure:")
    print("   Backend: http://localhost:8000")
    print("   Frontend: http://localhost:3000")
    print("   API Docs: http://localhost:8000/docs")
    print()
    
    # Check if dependencies are installed
    print("🔍 Checking dependencies...")
    
    # Check Python dependencies
    try:
        import fastapi
        print("✅ FastAPI found")
    except ImportError:
        print("❌ FastAPI not found. Run: pip install -r backend/requirements.txt")
        return False
    
    # Check Node.js dependencies
    frontend_dir = Path("frontend")
    node_modules = frontend_dir / "node_modules"
    if not node_modules.exists():
        print("❌ Node.js dependencies not found. Run: cd frontend && npm install")
        return False
    
    print("✅ Dependencies check passed")
    print()
    
    # Start backend server
    print("🔧 Starting Backend Server...")
    backend_process = run_command("python main.py", cwd="backend")
    
    if not backend_process:
        print("❌ Failed to start backend server")
        return False
    
    # Wait a moment for backend to start
    time.sleep(3)
    
    # Start frontend server
    print("🎨 Starting Frontend Server...")
    frontend_process = run_command("npm start", cwd="frontend")
    
    if not frontend_process:
        print("❌ Failed to start frontend server")
        if backend_process:
            backend_process.terminate()
        return False
    
    print()
    print("🎉 Both servers started successfully!")
    print()
    print("📱 Access the application:")
    print("   🌐 Frontend: http://localhost:3000")
    print("   🔧 Backend API: http://localhost:8000")
    print("   📚 API Documentation: http://localhost:8000/docs")
    print()
    print("💡 The frontend will automatically proxy API requests to the backend")
    print("   You only need to use http://localhost:3000 for the full application")
    print()
    print("⚠️  Press Ctrl+C to stop both servers")
    
    try:
        # Wait for both processes
        while True:
            time.sleep(1)
            # Check if processes are still running
            if backend_process.poll() is not None:
                print("❌ Backend server stopped")
                break
            
            if frontend_process.poll() is not None:
                print("❌ Frontend server stopped")
                break
                
    except KeyboardInterrupt:
        print("\n🛑 Stopping servers...")
        
    finally:
        # Clean up processes
        if backend_process:
            backend_process.terminate()
            print("✅ Backend server stopped")
        
        if frontend_process:
            frontend_process.terminate()
            print("✅ Frontend server stopped")
        
        print("👋 Goodbye!")
    
    return True

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)
