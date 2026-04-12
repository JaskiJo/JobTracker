# JobTracker

A full-stack job application tracker built with a **Spring Boot** backend (Java 21, H2 in-memory database) and a **React + Vite** frontend. It lets you add, view, update the status of, and delete job applications through a Kanban-style board.

---

## Project Structure

```
JobTracker/
├── backend/      # Spring Boot REST API (Maven)
└── frontend/     # React app (Vite)
```

---

## Prerequisites

| Tool | Version |
|------|---------|
| Java | 21+ |
| Maven | 3.6+ (or use the included `mvnw` wrapper) |
| Node.js | 18+ |
| npm | 9+ |

---

## Backend Setup

The backend is a Spring Boot application that uses an **H2 in-memory database**. The database is created fresh on every startup and destroyed on shutdown — data does not persist between restarts.

### Running with IntelliJ IDEA

1. Open the `backend/` folder as a Maven project in IntelliJ IDEA.
2. IntelliJ will auto-detect the Maven build file (`pom.xml`) and download dependencies.
3. Locate `JobtrackerApplication.java` and click the green **Run** button, or go to **Run → Run 'JobtrackerApplication'**.
4. The server starts on `http://localhost:8080`.

### Running without IntelliJ (via Maven)

From the `backend/` directory, run:

```bash
# Using the Maven wrapper (no Maven installation required)
./mvnw spring-boot:run

# On Windows
mvnw.cmd spring-boot:run

# If Maven is installed globally
mvn spring-boot:run
```

The server starts on `http://localhost:8080`.

### Building a JAR

```bash
./mvnw clean package
java -jar target/Jobtracker-0.0.1-SNAPSHOT.jar
```

---

## ⚠️ Important: Seeding the Database Before Using the Frontend

Because the H2 database starts empty on every run, you **must insert a user** before adding any job applications through the frontend. The frontend is hardcoded to use `userId = 1`.

### How to seed the user

1. Start the backend.
2. Open the H2 console in your browser: [http://localhost:8080/h2-console](http://localhost:8080/h2-console)
3. Use these connection settings:
    - **JDBC URL:** `jdbc:h2:mem:jobtracker`
    - **Username:** `sa`
    - **Password:** *(leave blank)*
4. Click **Connect**, then run the following SQL in the console:

```sql
INSERT INTO USERS (username, email, password_hash)
VALUES ('testuser', 'test@email.com', 'password123');
```

5. Click **Run**. You should see 1 row inserted.

You only need to do this once per backend session. If you restart the backend, you will need to repeat this step.

---

## Frontend Setup

The frontend is a React application built with Vite. It communicates with the backend at `http://localhost:8080`.

From the `frontend/` directory:

### 1. Install dependencies

```bash
npm install
```

This installs all packages listed in `package.json` into `node_modules/`. Only needs to be done once (or after adding new packages).

### 2. Start the development server

```bash
npm run dev
```

The app will be available at [http://localhost:5173](http://localhost:5173).

> **Note:** Make sure the backend is running on port 8080 before opening the frontend, otherwise API calls will fail.

---

## How to Use

1. Start the backend (`./mvnw spring-boot:run` or via IntelliJ).
2. Insert the test user via the H2 console (see above).
3. Start the frontend (`npm install` then `npm run dev`).
4. Open [http://localhost:5173](http://localhost:5173) in your browser.
5. Use the **Add Job** form to log a new application with a company name, role, and initial status.
6. Drag or update cards across the Kanban board columns (e.g. Applied → Interview → Offer).
7. Delete any application using the delete button on its card.

---

## API Overview

The backend exposes a REST API under `/api/applications`:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/applications?userId=1` | Get all applications for a user |
| POST | `/api/applications?userId=1` | Create a new application |
| PUT | `/api/applications/{id}/status?status=...` | Update application status |
| DELETE | `/api/applications/{id}` | Delete an application |

CORS is configured to allow requests from `http://localhost:5173`.

---

## Technology Stack

**Backend**
- Java 21
- Spring Boot 3.5
- Spring Data JPA
- H2 in-memory database
- Maven

**Frontend**
- React 19
- Vite 8
- Vanilla CSS (no UI framework)

---

## Common Issues

**H2 console shows empty tables after restart**
- This is expected. The database uses `create-drop` mode, which resets on every restart. Re-run the `INSERT` statement after each backend restart.

**Port 8080 already in use**
- Stop any other process using that port, or change `server.port` in `backend/src/main/resources/application.properties`.

**Port 5173 already in use**
- Vite will automatically try the next available port and print it in the terminal.

