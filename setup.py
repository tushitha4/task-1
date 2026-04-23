#!/usr/bin/env python3
"""
Setup script for AI-First CRM HCP Module
This script helps set up the development environment
"""

import subprocess
import sys
import os
from pathlib import Path

def run_command(command, cwd=None):
    """Run a command and return success status"""
    try:
        result = subprocess.run(command, shell=True, cwd=cwd, capture_output=True, text=True)
        return result.returncode == 0, result.stdout, result.stderr
    except Exception as e:
        return False, "", str(e)

def setup_backend():
    """Setup backend environment"""
    print("🔧 Setting up Backend...")
    backend_dir = Path("backend")
    
    if not backend_dir.exists():
        print("❌ Backend directory not found")
        return False
    
    # Create virtual environment
    print("📦 Creating virtual environment...")
    success, _, error = run_command("python -m venv venv", cwd=backend_dir)
    if not success:
        print(f"⚠️  Virtual environment creation failed: {error}")
        print("   Continuing with system Python...")
    
    # Install dependencies
    print("📚 Installing Python dependencies...")
    if os.name == 'nt':  # Windows
        venv_python = backend_dir / "venv" / "Scripts" / "python"
    else:  # Unix/Linux/Mac
        venv_python = backend_dir / "venv" / "bin" / "python"
    
    pip_cmd = str(venv_python) if venv_python.exists() else "python"
    success, stdout, error = run_command(f"{pip_cmd} -m pip install --upgrade pip", cwd=backend_dir)
    
    success, stdout, error = run_command(f"{pip_cmd} -m pip install -r requirements.txt", cwd=backend_dir)
    if not success:
        print(f"❌ Failed to install dependencies: {error}")
        return False
    
    print("✅ Backend setup complete")
    return True

def setup_frontend():
    """Setup frontend environment"""
    print("🎨 Setting up Frontend...")
    frontend_dir = Path("frontend")
    
    if not frontend_dir.exists():
        print("❌ Frontend directory not found")
        return False
    
    # Check if Node.js is installed
    success, _, _ = run_command("node --version")
    if not success:
        print("❌ Node.js is not installed. Please install Node.js 16+ from https://nodejs.org/")
        return False
    
    # Check if npm is installed
    success, _, _ = run_command("npm --version")
    if not success:
        print("❌ npm is not installed. Please install npm.")
        return False
    
    # Install dependencies
    print("📚 Installing Node.js dependencies...")
    success, stdout, error = run_command("npm install", cwd=frontend_dir)
    if not success:
        print(f"❌ Failed to install frontend dependencies: {error}")
        return False
    
    print("✅ Frontend setup complete")
    return True

def create_env_files():
    """Create environment files from examples"""
    print("📝 Creating environment files...")
    
    # Backend .env
    backend_env = Path("backend/.env")
    backend_env_example = Path("backend/.env.example")
    
    if not backend_env.exists() and backend_env_example.exists():
        backend_env.write_text(backend_env_example.read_text())
        print("✅ Created backend/.env from .env.example")
        print("   Please update GROQ_API_KEY and DATABASE_URL")
    
    # Frontend .env
    frontend_env = Path("frontend/.env")
    frontend_env_example = Path("frontend/.env.example")
    
    if not frontend_env.exists() and frontend_env_example.exists():
        frontend_env.write_text(frontend_env_example.read_text())
        print("✅ Created frontend/.env from .env.example")

def main():
    """Main setup function"""
    print("🚀 AI-First CRM HCP Module - Setup")
    print("=" * 50)
    
    # Check if we're in the right directory
    if not Path("README.md").exists():
        print("❌ Please run this script from the project root directory")
        return False
    
    # Setup backend
    if not setup_backend():
        print("❌ Backend setup failed")
        return False
    
    # Setup frontend
    if not setup_frontend():
        print("❌ Frontend setup failed")
        return False
    
    # Create environment files
    create_env_files()
    
    print("\n🎉 Setup Complete!")
    print("\n📋 Next Steps:")
    print("1. Update backend/.env with your GROQ_API_KEY and DATABASE_URL")
    print("2. Set up your PostgreSQL/MySQL database")
    print("3. Run backend: cd backend && python main.py")
    print("4. Run frontend: cd frontend && npm start")
    print("5. Open http://localhost:3000 in your browser")
    
    print("\n🧪 To test the setup:")
    print("cd backend && python test_langgraph.py")
    
    return True

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)
