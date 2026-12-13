# Gowtham Arepalli — Portfolio

A personal portfolio featuring my background, selected projects, technical
skills, and a contact form.

## Features

- Responsive, themed portfolio layout with custom pixel-art styling
- Interactive name treatment and theme switching
- Resume and project pages
- Visitor-local timezone cards
- Contact form powered by a FastAPI backend

## Tech stack

- **Frontend:** React, Vite, Tailwind CSS
- **Backend:** FastAPI, Pydantic, Uvicorn

## Run locally

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The development server runs at `http://localhost:5173`.

### Backend

In a separate terminal:

```bash
cd backend
python -m venv .venv
```

Activate the virtual environment:

```powershell
# Windows PowerShell
.\.venv\Scripts\Activate.ps1
```

```bash
# macOS / Linux
source .venv/bin/activate
```

Install dependencies and start the API:

```bash
python -m pip install -r requirements.txt
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

The health endpoint is available at `http://127.0.0.1:8000/health`.

### Contact form configuration

The contact endpoint uses SMTP credentials from `backend/.env`:

```env
EMAIL_USER=your-email@example.com
EMAIL_PASS=your-smtp-app-password
```

Keep credentials private. Environment files are excluded by `.gitignore`.

Before deploying, configure the frontend contact endpoint and backend CORS
origins for your production domains; local development currently uses
`http://localhost:8000`.
