# Technical Documentation

## 1. Component Architecture
The application follows a modular React functional component architecture:
* **`KanbanBoard.jsx`**: The core component responsible for rendering the drag-and-drop or button-based task columns. It integrates `react-hook-form` for validated data entry.
* **`DashboardLayout.jsx`**: A Higher-Order Component (HOC) pattern used to wrap role-specific views (Admin, Staff, User) and manage the overarching UI layout and logout actions.
* **`MotivationWidget.jsx`**: A stateless component that fetches and displays third-party API data.

## 2. Data Models
The primary data entity is the **Task Object**. It is structured to ensure fast querying and easy state updates.
\`\`\`json
{
  "id": "String (Unique Timestamp or UUID)",
  "title": "String (Min 3 characters, Required)",
  "description": "String (Required)",
  "status": "String (Enum: 'To Do' | 'In Progress' | 'Done')",
  "completedBy": "String (Username - Optional)"
}
\`\`\`

## 3. API Endpoints
The project uses Firebase Realtime Database as a backend-as-a-service (BaaS) and external APIs for enhanced UX.
* **POST `/tasks.json`** (Firebase): Used in the Admin dashboard to push test data to the cloud.
* **GET `https://dummyjson.com/quotes/random`**: A third-party external API integration used to fetch daily team motivation quotes.