// Backend API Tests using Mocha and Chai
// Tests for FocusBridge Task Management API

const { expect } = require('chai');
const mongoose = require('mongoose');
const Task = require('../models/Task');
const Hapi = require('@hapi/hapi');
const Joi = require('@hapi/joi');
const taskRoutes = require('../routes/taskRoutes');

describe('FocusBridge Task API Tests', () => {
  let server;
  let testTaskId;

  before(async () => {
    // Connect to test database
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect('mongodb://localhost:27017/focusbridge_test');
    }
    
    // Clear test database
    await Task.deleteMany({});

    // Initialize server
    server = Hapi.server({
      port: 4001, // Use different port for testing
      host: 'localhost',
      routes: {
        cors: {
          origin: ['*'],
          headers: ['Accept', 'Content-Type'],
          additionalHeaders: ['X-Requested-With']
        }
      }
    });

    // Register routes
    server.route(taskRoutes);

    await server.start();
  });

  after(async () => {
    // Clean up
    await Task.deleteMany({});
    if (mongoose.connection.readyState !== 0) {
      await mongoose.connection.close();
    }
    await server.stop();
  });

  describe('GET /api/tasks', () => {
    it('should return an empty array when no tasks exist', async () => {
      const res = await server.inject({
        method: 'GET',
        url: '/api/tasks'
      });

      expect(res.statusCode).to.equal(200);
      const data = JSON.parse(res.payload);
      expect(data).to.be.an('array');
    });

    it('should return all tasks', async () => {
      // Create test task
      const task = new Task({
        title: 'Test Task',
        notes: 'Test notes',
        mode: 'Support',
        completed: false
      });
      await task.save();

      const res = await server.inject({
        method: 'GET',
        url: '/api/tasks'
      });

      expect(res.statusCode).to.equal(200);
      const data = JSON.parse(res.payload);
      expect(data).to.be.an('array');
      expect(data.length).to.be.greaterThan(0);
    });
  });

  describe('POST /api/tasks', () => {
    it('should create a new task', async () => {
      const taskData = {
        title: 'New Test Task',
        notes: 'Test notes for new task',
        mode: 'Manage',
        completed: false
      };

      const res = await server.inject({
        method: 'POST',
        url: '/api/tasks',
        payload: taskData
      });

      expect(res.statusCode).to.equal(201);
      const data = JSON.parse(res.payload);
      expect(data).to.have.property('title', taskData.title);
      expect(data).to.have.property('mode', taskData.mode);
      expect(data).to.have.property('id');
      testTaskId = data.id;
    });

    it('should reject task with invalid mode', async () => {
      const taskData = {
        title: 'Invalid Task',
        mode: 'InvalidMode',
        completed: false
      };

      const res = await server.inject({
        method: 'POST',
        url: '/api/tasks',
        payload: taskData
      });

      expect(res.statusCode).to.equal(400);
    });

    it('should reject task without title', async () => {
      const taskData = {
        notes: 'No title',
        mode: 'Support',
        completed: false
      };

      const res = await server.inject({
        method: 'POST',
        url: '/api/tasks',
        payload: taskData
      });

      expect(res.statusCode).to.equal(400);
    });
  });

  describe('GET /api/tasks/:id', () => {
    it('should return a specific task by ID', async () => {
      const res = await server.inject({
        method: 'GET',
        url: `/api/tasks/${testTaskId}`
      });

      expect(res.statusCode).to.equal(200);
      const data = JSON.parse(res.payload);
      expect(data).to.have.property('id', testTaskId);
      expect(data).to.have.property('title');
    });

    it('should return 404 for non-existent task', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const res = await server.inject({
        method: 'GET',
        url: `/api/tasks/${fakeId}`
      });

      expect(res.statusCode).to.equal(404);
    });

    it('should return 400 for invalid ID format', async () => {
      const res = await server.inject({
        method: 'GET',
        url: '/api/tasks/invalid-id'
      });

      expect(res.statusCode).to.equal(400);
    });
  });

  describe('PUT /api/tasks/:id', () => {
    it('should update an existing task', async () => {
      const updateData = {
        title: 'Updated Task Title',
        notes: 'Updated notes',
        mode: 'Support',
        completed: true
      };

      const res = await server.inject({
        method: 'PUT',
        url: `/api/tasks/${testTaskId}`,
        payload: updateData
      });

      expect(res.statusCode).to.equal(200);
      const data = JSON.parse(res.payload);
      expect(data).to.have.property('title', updateData.title);
      expect(data).to.have.property('completed', true);
    });

    it('should return 404 for non-existent task', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const res = await server.inject({
        method: 'PUT',
        url: `/api/tasks/${fakeId}`,
        payload: {
          title: 'Test',
          mode: 'Support'
        }
      });

      expect(res.statusCode).to.equal(404);
    });
  });

  describe('DELETE /api/tasks/:id', () => {
    it('should delete an existing task', async () => {
      // Create a task to delete
      const task = new Task({
        title: 'Task to Delete',
        mode: 'Support',
        completed: false
      });
      await task.save();
      const taskId = task._id.toString();

      const res = await server.inject({
        method: 'DELETE',
        url: `/api/tasks/${taskId}`
      });

      expect(res.statusCode).to.equal(200);
      const data = JSON.parse(res.payload);
      expect(data).to.have.property('message', 'Task deleted successfully');

      // Verify task is deleted
      const deletedTask = await Task.findById(taskId);
      expect(deletedTask).to.be.null;
    });

    it('should return 404 for non-existent task', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const res = await server.inject({
        method: 'DELETE',
        url: `/api/tasks/${fakeId}`
      });

      expect(res.statusCode).to.equal(404);
    });
  });
});
