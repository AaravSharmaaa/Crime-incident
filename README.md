# College Crime / Incident Reporting System

[![GitHub Release](https://img.shields.io/github/v/release/rajputranjan7/crimeincident)](https://github.com/rajputranjan7/crimeincident/releases)

A full-stack web application for secure, digital campus incident reporting with role-based dashboards.

## 🚀 Features

- **Secure Authentication** - JWT-based authentication with role-based access control
- **Incident Reporting** - Students can report incidents with evidence upload
- **Status Tracking** - Real-time status updates (Pending, In Review, Resolved)
- **Anonymous Reporting** - Option to submit reports anonymously
- **Admin Dashboard** - Analytics, user management, and incident assignment
- **Authority Dashboard** - Manage assigned cases and add investigation remarks
- **Notifications** - Real-time notifications for status updates

## 🛠️ Tech Stack

- **Frontend**: React.js + Tailwind CSS + Recharts
- **Backend**: Node.js + Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT + bcrypt

## 📋 Prerequisites

- Node.js (v18+)
- MongoDB (local or cloud)

## 🏃 Quick Start

### 1. Start MongoDB
Make sure MongoDB is running locally on `mongodb://localhost:27017`

### 2. Start Backend
```bash
cd backend
npm install
npm run dev
```
Backend runs on http://localhost:5000

### 3. Start Frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on http://localhost:5173

## 👥 User Roles

| Role | Capabilities |
|------|--------------|
| **Student** | Register, report incidents, track status, upload evidence |
| **Authority** | View assigned cases, update status, add remarks |
| **Admin** | View all incidents, assign to authorities, manage users, view analytics |

## 📁 Project Structure

```
crime-incident/
├── backend/
│   ├── config/          # Database configuration
│   ├── controllers/     # Route handlers
│   ├── middleware/      # Auth & upload middleware
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API routes
│   └── server.js        # Entry point
├── frontend/
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── context/     # Auth context
│   │   ├── pages/       # Page components
│   │   └── services/    # API services
│   └── index.html
└── README.md
```

## 🔑 API Endpoints

### Auth
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Incidents
- `GET /api/incidents` - Get all incidents (filtered by role)
- `POST /api/incidents` - Create incident (Student)
- `PUT /api/incidents/:id/status` - Update status (Authority/Admin)
- `PUT /api/incidents/:id/assign` - Assign to authority (Admin)

### Users (Admin only)
- `GET /api/users` - Get all users
- `PUT /api/users/:id/role` - Update user role

## 📄 License

MIT
