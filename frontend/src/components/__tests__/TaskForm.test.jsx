// Frontend Tests for TaskForm Component
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, jest, beforeEach } from '@jest/globals';
import TaskForm from '../TaskForm';

describe('TaskForm Component', () => {
  const mockOnSubmit = jest.fn();
  const mockOnCancel = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders form for creating new task', () => {
    render(
      <TaskForm
        onSubmit={mockOnSubmit}
        onCancel={mockOnCancel}
        isEditing={false}
      />
    );

    expect(screen.getByText(/create task/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/title/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/notes/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/mode/i)).toBeInTheDocument();
  });

  it('renders form for editing existing task', () => {
    const task = {
      id: '1',
      title: 'Test Task',
      notes: 'Test notes',
      mode: 'Support',
      completed: false
    };

    render(
      <TaskForm
        task={task}
        onSubmit={mockOnSubmit}
        onCancel={mockOnCancel}
        isEditing={true}
      />
    );

    expect(screen.getByText(/update task/i)).toBeInTheDocument();
    expect(screen.getByDisplayValue('Test Task')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Test notes')).toBeInTheDocument();
  });

  it('validates required fields', async () => {
    render(
      <TaskForm
        onSubmit={mockOnSubmit}
        onCancel={mockOnCancel}
        isEditing={false}
      />
    );

    const submitButton = screen.getByText(/create task/i);
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/title is required/i)).toBeInTheDocument();
    });

    expect(mockOnSubmit).not.toHaveBeenCalled();
  });

  it('calls onSubmit with correct data when form is valid', async () => {
    render(
      <TaskForm
        onSubmit={mockOnSubmit}
        onCancel={mockOnCancel}
        isEditing={false}
      />
    );

    fireEvent.change(screen.getByLabelText(/title/i), {
      target: { value: 'New Task' }
    });
    fireEvent.change(screen.getByLabelText(/notes/i), {
      target: { value: 'Task notes' }
    });
    fireEvent.change(screen.getByLabelText(/mode/i), {
      target: { value: 'Manage' }
    });

    const submitButton = screen.getByText(/create task/i);
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalledWith({
        title: 'New Task',
        notes: 'Task notes',
        mode: 'Manage',
        completed: false
      });
    });
  });

  it('calls onCancel when cancel button is clicked', () => {
    render(
      <TaskForm
        onSubmit={mockOnSubmit}
        onCancel={mockOnCancel}
        isEditing={false}
      />
    );

    const cancelButton = screen.getByText('Cancel');
    fireEvent.click(cancelButton);

    expect(mockOnCancel).toHaveBeenCalled();
  });
});
