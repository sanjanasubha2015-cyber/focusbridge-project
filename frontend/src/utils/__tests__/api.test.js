// Frontend API Utility Tests
import { describe, it, expect, beforeEach, afterEach, jest } from '@jest/globals';
import { taskAPI } from '../api';

// Mock fetch globally
global.fetch = jest.fn();

describe('API Utility Functions', () => {
  beforeEach(() => {
    fetch.mockClear();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('getAll', () => {
    it('should fetch all tasks successfully', async () => {
      const mockTasks = [
        { id: '1', title: 'Task 1', mode: 'Support', completed: false },
        { id: '2', title: 'Task 2', mode: 'Manage', completed: true }
      ];

      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockTasks
      });

      const result = await taskAPI.getAll();

      expect(fetch).toHaveBeenCalledWith('/api/tasks');
      expect(result).toEqual(mockTasks);
    });

    it('should handle fetch errors', async () => {
      fetch.mockRejectedValueOnce(new Error('Network error'));

      await expect(taskAPI.getAll()).rejects.toThrow('Network error');
    });
  });

  describe('create', () => {
    it('should create a task successfully', async () => {
      const taskData = {
        title: 'New Task',
        notes: 'Task notes',
        mode: 'Support',
        completed: false
      };

      const mockResponse = {
        id: '1',
        ...taskData
      };

      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse
      });

      const result = await taskAPI.create(taskData);

      expect(fetch).toHaveBeenCalledWith('/api/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(taskData)
      });
      expect(result).toEqual(mockResponse);
    });

    it('should handle server errors', async () => {
      const taskData = { title: 'Task', mode: 'Support' };

      fetch.mockResolvedValueOnce({
        ok: false,
        status: 400,
        json: async () => ({ error: 'Validation error' })
      });

      await expect(taskAPI.create(taskData)).rejects.toThrow();
    });
  });

  describe('update', () => {
    it('should update a task successfully', async () => {
      const taskId = '1';
      const taskData = {
        title: 'Updated Task',
        mode: 'Manage',
        completed: true
      };

      const mockResponse = {
        id: taskId,
        ...taskData
      };

      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse
      });

      const result = await taskAPI.update(taskId, taskData);

      expect(fetch).toHaveBeenCalledWith(`/api/tasks/${taskId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(taskData)
      });
      expect(result).toEqual(mockResponse);
    });
  });

  describe('delete', () => {
    it('should delete a task successfully', async () => {
      const taskId = '1';

      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({ message: 'Task deleted successfully' })
      });

      const result = await taskAPI.delete(taskId);

      expect(fetch).toHaveBeenCalledWith(`/api/tasks/${taskId}`, {
        method: 'DELETE'
      });
      expect(result.message).toBe('Task deleted successfully');
    });
  });
});
