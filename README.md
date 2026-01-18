# Trainer Management System

A full-stack web application designed to help gym trainers manage clients, workout sessions, and diet plans effectively.

## 🚀 Features
- **User Authentication**: Secure login for Trainers and Admin.
- **Dashboard**: Real-time overview of active clients and upcoming sessions.
- **Client Management**: Create, Read, Update, Delete (CRUD) client profiles.
- **Session Tracking**: Schedule and track workout sessions.
- **Diet Plans**: Assign custom diet plans to clients.

## 🛠️ Tech Stack
- **Backend**: Python, Django, Django REST Framework
- **Frontend**: React.js, Tailwind CSS
- **Database**: PostgreSQL
- **Tools**: Git, Docker

## 📂 Project Structure
```
TrainerManagement/
├── backend/            # Django API
│   ├── core/          # Main settings
│   ├── api/           # App logic
│   └── manage.py
├── frontend/           # React App
│   ├── src/
│   └── public/
└── README.md
```

## 🔧 Installation

### Backend
```bash
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### Frontend
```bash
cd frontend
npm install
npm start
```
