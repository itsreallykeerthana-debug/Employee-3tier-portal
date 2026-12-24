# Dockerized 3-Tier Employee Management System

## Project Overview
A 3-tier Employee Management System built using HTML, CSS, JavaScript, Node.js, Express.js, MySQL, and Docker Compose.

The application allows users to add, view, and delete employee records. Docker Compose manages the frontend, backend, and database services.

## Technologies Used
- Frontend: HTML, CSS, JavaScript, Nginx
- Backend: Node.js, Express.js
- Database: MySQL 8.4
- Containerization: Docker
- Orchestration: Docker Compose

## Project Architecture
1. Frontend – Displays the employee management interface.
2. Backend – Handles API requests and business logic.
3. Database – Stores employee records in MySQL.

## Docker Concepts Implemented
- Dockerfile creation
- Containerization
- Multi-container orchestration
- Docker networking
- Environment variables
- Persistent storage using Docker volumes
- REST API integration

## Project Structure
```text
employee-3tier-portal/
├── backend/
│   ├── server.js
│   ├── package.json
│   └── Dockerfile
├── frontend/
│   └── index.html
├── database/
│   └── init.sql
├── docker-compose.yml
└── README.md
```

## How to Run
1. Install Docker Desktop.
2. Clone this repository.
3. Open the project directory.
4. Run:

```bash
docker compose up -d --build
```

5. Open the application at:
   http://localhost:8081

## Testing
- Add employee records.
- View saved employee records.
- Delete employee records.
- Verify database persistence after restarting containers.

## Learning Outcome
Gained hands-on experience with Docker containerization, Docker Compose, service communication, database integration, and persistent storage.
