# EcoPilot

EcoPilot is a modern, full-stack Smart EV Ownership Assistant. It provides electric vehicle owners with a centralized dashboard to track maintenance, plan trips, and manage vehicle-related documents. 

Built as an MCA Full-Stack Development project, EcoPilot demonstrates an end-to-end web application with a responsive UI, real authentication, and persistent MongoDB data storage.

## Features

- **Real Authentication:** Secure user registration and login using JWT and HTTP-only cookies.
- **Admin Dashboard:** Special role-based access for administrators to view system-wide statistics.
- **Vehicle Management:** Track multiple EVs with details like model, registration number, and current mileage.
- **Maintenance Tracking:** Log service records, battery health checks, and predict estimated costs.
- **Knowledge Hub:** A central vault for EV manuals, registration documents, and charging receipts.
- **Trip Planner & Emergency Support:** Integrated tools for route planning and roadside assistance.
- **Modern UI:** Built with React, Tailwind CSS, and Vite for a fast, responsive, and beautiful user experience.

## Tech Stack

- **Frontend:** React, React Router, Vite, Tailwind CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Authentication:** JSON Web Tokens (JWT), bcryptjs

## Prerequisites

- Node.js (v16+)
- MongoDB running locally (default port 27017)

## Local Setup Instructions

1. **Clone the repository and install dependencies:**
   ```bash
   # Install backend dependencies
   npm install

   # Install frontend dependencies
   cd client
   npm install
   ```

2. **Configure environment variables:**
   Create a `.env` file in the root directory:
   ```env
   PORT=3000
   MONGODB_URI=mongodb://127.0.0.1:27017/EcoPilotAppDB
   JWT_SECRET=your_super_secret_jwt_key
   ```

3. **Build the React Application:**
   ```bash
   cd client
   npm run build
   ```
   *(This builds the React app into `public/app` so Express can serve it)*

4. **Seed the database (Optional but recommended for demo):**
   ```bash
   # From the root directory
   node server/seed.js
   ```
   *This creates demo users (including an Admin), vehicles, and maintenance records.*

5. **Start the server:**
   ```bash
   # From the root directory
   node server.js
   ```

## Demonstration

Once the server is running, open your browser to `http://localhost:3000`.

- **Landing Page:** You will see the public marketing page.
- **Login/Register:** Click to access the React application.

**Demo Credentials (if seeded):**
- **User:** `arjun.menon@demo.ecopilot.local` | Password: `DemoPass@123`
- **Admin:** `admin@ecopilot.local` | Password: `AdminPassword123!`

## Development Mode

If you wish to edit the React frontend, run the Vite development server for hot-reloading:

```bash
# Terminal 1: Start Express backend
node server.js

# Terminal 2: Start Vite frontend
cd client
npm run dev
```
The React app will be available at `http://localhost:5173`, proxying API requests to the backend automatically.
