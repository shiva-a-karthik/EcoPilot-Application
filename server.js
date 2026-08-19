require("dotenv").config();
const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
const connectDB = require("./server/config/db");
const authRoutes = require("./server/routes/authRoutes");
const vehicleRoutes = require("./server/routes/vehicleRoutes");
const maintenanceRoutes = require("./server/routes/maintenanceRoutes");
const documentRoutes = require("./server/routes/documentRoutes");
const adminRoutes = require("./server/routes/adminRoutes");

// Connect to MongoDB
connectDB();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cookieParser());

// ── Static: React build assets (js, css, images inside /app/)
// Must come BEFORE the landing page static so /app/ assets resolve first.
const reactBuildDir = path.join(__dirname, "public", "app");
app.use("/app", express.static(reactBuildDir));

// ── Static: React build /assets/ (Vite outputs assets with absolute /assets/ paths)
// Without this, the browser requests /assets/index-xxx.js which 404s.
app.use("/assets", express.static(path.join(reactBuildDir, "assets")));

// ── Static: Public landing page assets (images, videos, etc.)
app.use(express.static(path.join(__dirname, "public")));

// ── API routes (must come before React catch-all)
app.use("/api/auth", authRoutes);
app.use("/api/vehicles", vehicleRoutes);
app.use("/api/maintenance", maintenanceRoutes);
app.use("/api/documents", documentRoutes);
app.use("/api/admin", adminRoutes);

// ── Landing Page: serve the existing public index.html
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// ── React App Routes
// All of these routes serve the React build's index.html.
// React Router (BrowserRouter) handles the actual in-app routing on the client.
const reactAppRoutes = [
    "/login",
    "/register",
    "/dashboard",
    "/profile",
    "/vehicles",
    "/maintenance",
    "/trip-planner",
    "/knowledge",
    "/emergency",
    "/admin",
];

const serveReactApp = (req, res) => {
    const reactIndex = path.join(reactBuildDir, "index.html");
    res.sendFile(reactIndex, (err) => {
        if (err) {
            // React app not built yet — give a helpful error
            res.status(503).send(
                `<h2>React app not built yet.</h2>
                 <p>Run <code>cd client && npm run build</code> then restart the server.</p>
                 <p>Or run <code>npm run dev</code> in the client folder and visit 
                 <a href="http://localhost:5173/login">http://localhost:5173/login</a> during development.</p>`
            );
        }
    });
};

reactAppRoutes.forEach((route) => app.get(route, serveReactApp));

// ── Start server
app.listen(PORT, () => {
    console.log(`EcoPilot running at http://localhost:${PORT}`);
    console.log(`  Landing page : http://localhost:${PORT}/`);
    console.log(`  React app    : http://localhost:${PORT}/login`);
});