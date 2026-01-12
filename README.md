# TodoApp - Full Stack Application

Complete full-stack Todo application with Spring Boot backend and React frontend.

## Project Structure

```
TodoApp/
├── src/
│   ├── main/
│   │   ├── java/com/mousigan/todoapp/
│   │   │   ├── TodoAppApplication.java
│   │   │   ├── controller/
│   │   │   │   └── TodoController.java
│   │   │   ├── model/
│   │   │   │   └── Todo.java
│   │   │   ├── repository/
│   │   │   │   └── TodoRepository.java
│   │   │   └── service/
│   │   │       └── TodoService.java
│   │   └── resources/
│   │       ├── application.properties
│   │       ├── static/
│   │       └── templates/
│   └── test/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── TodoForm.jsx
│   │   │   ├── TodoItem.jsx
│   │   │   └── TodoList.jsx
│   │   ├── services/
│   │   │   └── todoAPI.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── index.css
│   │   └── App.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── pom.xml
└── README.md
```

## Backend Setup (Spring Boot)

### Technologies
- Spring Boot 4.0.1
- Spring Data JPA
- H2 Database
- Spring Web MVC

### API Endpoints

All endpoints are prefixed with `/api/todos`

- `GET /` - Get all todos
- `GET /active` - Get active (incomplete) todos
- `GET /completed` - Get completed todos
- `GET /{id}` - Get specific todo by ID
- `POST /` - Create new todo
- `PUT /{id}` - Update todo
- `PUT /{id}/toggle` - Toggle todo completion status
- `DELETE /{id}` - Delete todo

### Running Backend

1. Navigate to project root
2. Build with Maven:
   ```bash
   mvn clean install
   ```
3. Run the application:
   ```bash
   mvn spring-boot:run
   ```
4. Backend will start on `http://localhost:8080`
5. H2 Console available at `http://localhost:8080/h2-console`

## Frontend Setup (Vite + React)

### Technologies
- React 18.2.0
- Vite 5.0.0
- Axios for API calls

### Running Frontend

1. Navigate to `frontend/` directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start development server:
   ```bash
   npm run dev
   ```

4. Frontend will start on `http://localhost:5173`

### Available NPM Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Features

- ✅ Create, Read, Update, Delete (CRUD) todos
- ✅ Mark todos as complete/incomplete
- ✅ Filter todos (All, Active, Completed)
- ✅ Real-time stats (Total, Active, Completed count)
- ✅ Edit existing todos
- ✅ Responsive design (mobile-friendly)
- ✅ Error handling with user feedback
- ✅ Loading states

## How to Use

1. Start the backend (Spring Boot):
   ```bash
   mvn spring-boot:run
   ```

2. In a new terminal, start the frontend:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

3. Open `http://localhost:5173` in your browser

4. Create, edit, and manage your todos!

## Todo Model

```json
{
  "id": 1,
  "title": "Example Todo",
  "description": "This is an example todo item",
  "completed": false,
  "createdAt": "2024-01-11T10:30:00",
  "updatedAt": "2024-01-11T10:30:00"
}
```

## Database

The application uses H2 in-memory database. Data persists during the session but will be reset when the application restarts.

To use a persistent database, update `application.properties`:
```properties
spring.datasource.url=jdbc:h2:file:./todoappdb
```

## CORS Configuration

CORS is configured to allow requests from `http://localhost:5173` (Vite dev server).

## Development Notes

- Backend runs on port 8080
- Frontend dev server runs on port 5173
- Both must be running to use the application
- Browser DevTools can be used to debug API calls

## Build & Deployment

### Backend (Production)
```bash
mvn clean package
java -jar target/TodoApp-0.0.1-SNAPSHOT.jar
```

### Frontend (Production)
```bash
cd frontend
npm run build
```

The built files will be in `frontend/dist/` directory.

## Troubleshooting

### Port Already in Use
- Backend: Change port in `application.properties` (server.port=8080)
- Frontend: Change port in `vite.config.js`

### CORS Errors
Ensure both services are running and the CORS configuration in `TodoController.java` matches your frontend URL.

### Database Issues
- H2 Console: `http://localhost:8080/h2-console`
- Default credentials in `application.properties`

## License

MIT
