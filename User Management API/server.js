const express = require("express");
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
const logger = require("./middleware/logger");
app.use(express.json());
app.use(logger);

// Routes
const userRoutes = require("./routes/userRoutes");
app.use("/api/users", userRoutes);

// Handle unknown routes
app.use((req, res, next) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

// Global Error Handler (must be last — requires 4 params)
const errorHandler = require("./middleware/errorHandler");
app.use(errorHandler);

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
