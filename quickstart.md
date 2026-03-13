# NexaShield Quickstart Guide

NexaShield is an AI-Powered Threat Detection Platform featuring a modern React frontend and a Python FastAPI backend.

Follow these instructions to get the application running on a completely new system.

---

## 1. Prerequisites

Ensure you have the following installed on your system:
- **Node.js** (v18 or higher) and **npm**
- **Python** (v3.9 or higher)
- **MongoDB** (Optional, but recommended for full backend features)

---

## 2. Running the Frontend (UI Dashboard)

The frontend is built with React, Vite, and Tailwind CSS v4. It is designed to work fully offline by falling back to `LocalStorage` and mock data if the backend is down.

1. Open your terminal and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install the necessary Node dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to the Local URL provided in the console (usually `http://localhost:5173`).
5. **Login Credentials**: You can use the default demo credentials:
   - Email: `admin@nexashield.com`
   - Password: `admin`

*(If you only want to view the UI and simulated dashboards, you can stop here!)*

---

## 3. Running the Backend (API & ML Engine)

The backend provides the live threat data streams, ML anomaly detection (via Scikit-Learn), and network logs. It runs on Python FastAPI.

1. Open a **new terminal window** and navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Create a Python virtual environment:
   - **Windows:**
     ```powershell
     python -m venv venv
     .\venv\Scripts\activate
     ```
   - **Mac/Linux:**
     ```bash
     python3 -m venv venv
     source venv/bin/activate
     ```
3. Install the required Python packages:
   ```bash
   pip install -r requirements.txt
   ```
4. Specify the Python path and start the FastAPI server:
   - **Windows:**
     ```powershell
     $env:PYTHONPATH="."
     uvicorn app.main:app --port 8000 --reload
     ```
   - **Mac/Linux:**
     ```bash
     PYTHONPATH=. uvicorn app.main:app --port 8000 --reload
     ```

The backend API will now be running at `http://localhost:8000`. The frontend will automatically detect it and switch from "Offline Mode" to streaming real data!

---

## Troubleshooting

- **"Failed to construct 'URL': Invalid URL" during npm run dev**: Ensure you are using the latest version of Node.js.
- **Backend fails to start**: Ensure you have installed all packages in `requirements.txt` within the activated virtual environment.
- **Frontend says "Offline Mode Fallback"**: This is normal if the backend is not running or if you haven't started MongoDB. Start the FastAPI server on port 8000 for full functionality.
