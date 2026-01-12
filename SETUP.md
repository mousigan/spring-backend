# Todo App - Backend Setup Guide

## Backend Configuration (Java Spring Boot)

### Prerequisites
- Java 21 or higher
- Maven 3.6+

### Running the Backend

1. **Navigate to the project root:**
```bash
cd TodoApp
```

2. **Build the project:**
```bash
mvn clean install
```

3. **Run the application:**
```bash
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

### Key Configuration
- **Database:** H2 in-memory database (automatic creation)
- **API Base URL:** `http://localhost:8080/api/todos`
- **CORS:** Configured for `http://localhost:5173` (Vite frontend)
- **H2 Console:** Available at `http://localhost:8080/h2-console`

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/todos` | Get all todos |
| GET | `/api/todos/active` | Get active (incomplete) todos |
| GET | `/api/todos/completed` | Get completed todos |
| GET | `/api/todos/{id}` | Get todo by ID |
| POST | `/api/todos` | Create new todo |
| PUT | `/api/todos/{id}` | Update todo |
| PUT | `/api/todos/{id}/toggle` | Toggle completion status |
| DELETE | `/api/todos/{id}` | Delete todo |

### Request/Response Format

**Create Todo (POST):**
```json
{
  "title": "Buy groceries",
  "description": "Milk, eggs, bread"
}
```

**Update Todo (PUT):**
```json
{
  "title": "Updated title",
  "description": "Updated description",
  "completed": false
}
```

**Response:**
```json
{
  "id": 1,
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "completed": false,
  "createdAt": "2024-01-12T10:30:00",
  "updatedAt": "2024-01-12T10:30:00"
}
```

## Frontend Setup (React + Vite)

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Running the Frontend

1. **Navigate to frontend directory:**
```bash
cd frontend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Run development server:**
```bash
npm run dev
```

The frontend will start on `http://localhost:5173`

### Build for Production
```bash
npm run build
```

## Troubleshooting

### Backend won't start
- Check if port 8080 is already in use
- Ensure Java 21 is installed: `java -version`
- Clear Maven cache: `mvn clean`

### Frontend can't connect to backend
- Ensure backend is running on `http://localhost:8080`
- Check browser console for CORS errors
- Verify `API_BASE_URL` in `frontend/src/services/todoAPI.js`

### Database issues
- Access H2 Console: `http://localhost:8080/h2-console`
- Default credentials: username `sa`, no password
- JDBC URL: `jdbc:h2:mem:testdb`

---

**Ready to go!** Start the backend first, then the frontend.
