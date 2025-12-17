const Hapi = require("@hapi/hapi");
const connectDB = require("./config/db");
const taskRoutes = require("./routes/taskRoutes");

const init = async () => {
  try {
    await connectDB();

    const server = Hapi.server({
      port: process.env.PORT || 4000,
      host: process.env.HOST || "0.0.0.0",
      routes: { cors: { origin: ["*"] } }
    });

    server.route(taskRoutes);
    
    // Root route
    server.route({
      method: "GET",
      path: "/",
      handler: (request, h) => {
        return {
          message: "FocusBridge Task Management API",
          version: "1.0.0",
          endpoints: {
            "GET /api/tasks": "Get all tasks",
            "GET /api/tasks/{id}": "Get a specific task by ID",
            "POST /api/tasks": "Create a new task",
            "PUT /api/tasks/{id}": "Update a task",
            "DELETE /api/tasks/{id}": "Delete a task"
          }
        };
      }
    });

    await server.start();
    console.log("Server running:", server.info.uri);
  } catch (error) {
    console.error("Error starting server:", error.message);
    process.exit(1);
  }
};

init();
