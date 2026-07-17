# SkillForge (EntreSkill-Hub)

SkillForge is a full-stack web application designed to help non-technical users identify their skills, receive personalized business ideas, track their progress on validated business roadmaps, and connect with mentors.

## Architecture

The application is built using a modern JavaScript stack tailored for a fast, modular prototype phase.

### Frontend (`/frontend`)
- **Framework**: React (bootstrapped with Vite)
- **Routing**: React Router DOM (Single Page Application)
- **Styling**: TailwindCSS via inline classes and a custom design token system (`theme.js`)
- **Icons**: Lucide React
- **Integration**: A custom lightweight API client (`api.js`) handles all `fetch` requests to the backend.

### Backend (`/backend`)
- **Framework**: Node.js + Express
- **Database**:
  - **Phase 1 (Prototype)**: A file-based mock database (`db.json` handled via `db.js`) is used for instant iteration. It serializes writes to prevent file corruption.
  - **Phase 2 (Production)**: The server includes a connected Mongoose/MongoDB adapter (`server.js` and `models/User.js`) ready to swap out the mock database when scaling.
- **Authentication**: Role-based access control with Express middleware (`auth.js`), using simplified prototype tokens (e.g., `username:role`) for ease of testing.

## Core Features
1. **User Flows**: Skill selection -> Idea recommendation -> Interactive Roadmaps (Validation, Tools, Legal, Costs).
2. **Mentorship**: Direct messaging system between learners and mentors.
3. **Training Content**: Dynamically served training resources, uploaded by mentors and approved by admins.
4. **Admin Dashboard**: Real-time KPI tracking (Users, Steps completed, Messages, Idea engagement), Mentor verification, Content approval queue, and a global Feedback Inbox.

## Deployment Instructions

This application is configured for a unified deployment (the Node server serves both the API and the React frontend).

### 1. Build the Frontend
Navigate to the frontend directory and build the static assets:
```bash
cd frontend
npm install
npm run build
```
*This will create a `dist` folder inside the `frontend` directory containing the optimized production build.*

### 2. Start the Production Server
Navigate to the backend directory and start the server:
```bash
cd backend
npm install
npm start
```
*The Express server will automatically detect the `../frontend/dist` folder and serve the React application on `http://localhost:4000`, falling back to `index.html` for client-side routing.*

## Development Instructions
To run the application in development mode with Hot Module Replacement (HMR):

1. **Start Backend**: `cd backend && npm start` (Runs on port 4000)
2. **Start Frontend**: `cd frontend && npm run dev` (Runs on port 5173, proxying API requests to 4000)

## Sample Data (Seeding)
To quickly populate the application with dummy data for a demo:
```bash
cd backend
node seed.js
```
This will inject sample users, mentors, admin accounts, messages, and progress data into the database.
