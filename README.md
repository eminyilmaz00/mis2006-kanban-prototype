# [cite_start]MIS2006 Web Programming - Task Management Kanban Board [cite: 1]

## [cite_start]Project Milestone: Monitoring & Initial Prototype [cite: 2, 27]
This repository contains the working prototype for our Kanban Board application, fulfilling the technical requirements for the first milestone.

### 👥 Team Members
* Mehmet Emin YILMAZ - 24351535005 - *Auth & Routing / Firebase Integration & Backend*
* Ayberk Hasan ŞİMŞEK - 23051200050 - *Frontend, Form Validation & Responsive Design*
* Alperen GÜNDOĞDU - 22051350182 - *Unit Testing & Technical Documentation*
* Cansu VINNAR  - 22051350150 - *State Management & API Integration*

### 🚀 Technical Stack
* [cite_start]**Frontend:** React + Vite [cite: 7, 31]
* [cite_start]**State Management:** Zustand [cite: 12, 35]
* [cite_start]**Database:** Firebase Realtime Database [cite: 10, 34]
* **Routing:** React Router DOM

### ⚙️ Implemented Features
1. [cite_start]**Role-Based Authentication:** A mock login system supporting 3 distinct roles (`Admin`, `Staff`, `User`)[cite: 8, 32]. [cite_start]Each role is programmatically redirected to a specific dashboard[cite: 9, 33].
2. [cite_start]**State Management Setup:** A global store managing task objects and columns (To Do, In Progress, Done)[cite: 12, 35].
3. [cite_start]**Live Database Integration:** The Admin dashboard features a testing module that successfully pushes JSON task data directly to our live Firebase Realtime Database[cite: 10, 11].

### 💻 How to Run Locally
1. Clone the repository.
2. Run `npm install` to install dependencies.
3. Run `npm run dev` to start the local development server.
4. Navigate to the local URL (usually `http://localhost:5173/`).
5. To test routing, use the usernames `admin` or `staff` on the login screen.