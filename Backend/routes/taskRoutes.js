const Task = require("../models/Task");
const Joi = require("@hapi/joi");
const mongoose = require("mongoose");

// Joi validation schema
const taskSchema = Joi.object({
  title: Joi.string().min(1).max(200).required(),
  notes: Joi.string().max(1000).allow("").optional(),
  mode: Joi.string().valid("Support", "Manage").required(),
  completed: Joi.boolean().optional()
});

// Helper function to validate ObjectId
const isValidObjectId = (id) => {
  return mongoose.Types.ObjectId.isValid(id);
};

module.exports = [
  // GET all tasks
  {
    method: "GET",
    path: "/api/tasks",
    handler: async (request, h) => {
      try {
        const tasks = await Task.find().sort({ createdAt: -1 }); // Newest first
        // Transform tasks to include 'id' field
        const transformedTasks = tasks.map(task => {
          const taskObj = task.toObject();
          return {
            id: taskObj._id.toString(),
            ...taskObj
          };
        });
        return h.response(transformedTasks).code(200);
      } catch (error) {
        return h.response({ error: "Failed to fetch tasks", message: error.message }).code(500);
      }
    }
  },

  // GET one task by ID
  {
    method: "GET",
    path: "/api/tasks/{id}",
    handler: async (request, h) => {
      try {
        const { id } = request.params;
        
        // Validate ObjectId format
        if (!isValidObjectId(id)) {
          return h.response({ error: "Invalid task ID format" }).code(400);
        }

        const task = await Task.findById(id);
        
        if (!task) {
          return h.response({ error: "Task not found" }).code(404);
        }

        // Transform task to include 'id' field
        const taskObj = task.toObject();
        const transformedTask = {
          id: taskObj._id.toString(),
          ...taskObj
        };

        return h.response(transformedTask).code(200);
      } catch (error) {
        return h.response({ error: "Failed to fetch task", message: error.message }).code(500);
      }
    }
  },

  // POST create new task
  {
    method: "POST",
    path: "/api/tasks",
    handler: async (request, h) => {
      try {
        const { error, value } = taskSchema.validate(request.payload);
        if (error) {
          return h.response({ error: error.details[0].message }).code(400);
        }
        
        const newTask = new Task(value);
        const result = await newTask.save();
        const taskObj = result.toObject();
        
        return h.response({
          id: taskObj._id.toString(),
          ...taskObj
        }).code(201);
      } catch (error) {
        return h.response({ error: "Failed to create task", message: error.message }).code(500);
      }
    }
  },

  // PUT update task
  {
    method: "PUT",
    path: "/api/tasks/{id}",
    handler: async (request, h) => {
      try {
        const { id } = request.params;
        
        // Validate ObjectId format
        if (!isValidObjectId(id)) {
          return h.response({ error: "Invalid task ID format" }).code(400);
        }

        const { error, value } = taskSchema.validate(request.payload);
        if (error) {
          return h.response({ error: error.details[0].message }).code(400);
        }

        const updated = await Task.findByIdAndUpdate(
          id,
          value,
          { new: true, runValidators: true }
        );

        if (!updated) {
          return h.response({ error: "Task not found" }).code(404);
        }

        const taskObj = updated.toObject();
        return h.response({
          id: taskObj._id.toString(),
          ...taskObj
        }).code(200);
      } catch (error) {
        return h.response({ error: "Failed to update task", message: error.message }).code(500);
      }
    }
  },

  // DELETE task
  {
    method: "DELETE",
    path: "/api/tasks/{id}",
    handler: async (request, h) => {
      try {
        const { id } = request.params;
        
        // Validate ObjectId format
        if (!isValidObjectId(id)) {
          return h.response({ error: "Invalid task ID format" }).code(400);
        }

        const deleted = await Task.findByIdAndDelete(id);

        if (!deleted) {
          return h.response({ error: "Task not found" }).code(404);
        }

        return h.response({ message: "Task deleted successfully" }).code(200);
      } catch (error) {
        return h.response({ error: "Failed to delete task", message: error.message }).code(500);
      }
    }
  }
];

