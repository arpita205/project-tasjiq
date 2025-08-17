import React, { useState } from 'react';
import { Plus, CheckSquare, Clock, AlertCircle } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Textarea from '../ui/Textarea';
import Select from '../ui/Select';
import TaskCard from '../tasks/TaskCard';
import { useData } from '../../contexts/DataContext';

export default function TasksPanel() {
  const { projects, users, tasks, createTask } = useData();
  const [showCreateForm, setShowCreateForm] = useState(false);
  
  // Create task form
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [projectId, setProjectId] = useState('');
  const [assigneeId, setAssigneeId] = useState('');
  const [dueAt, setDueAt] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(17, 0, 0, 0);
    return tomorrow.toISOString().slice(0, 16);
  });

  const memberUsers = users.filter(u => u.role === 'member');

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !assigneeId || !dueAt) return;
    
    createTask({
      title,
      description,
      projectId: projectId || null,
      assigneeId,
      dueAt: new Date(dueAt).toISOString()
    });
    
    // Reset form
    setTitle('');
    setDescription('');
    setProjectId('');
    setShowCreateForm(false);
  };

  const tasksByStatus = {
    assigned: tasks.filter(t => t.status === 'assigned'),
    in_progress: tasks.filter(t => t.status === 'in_progress'),
    completed: tasks.filter(t => t.status === 'completed'),
    cancelled: tasks.filter(t => t.status === 'cancelled')
  };

  return (
    <div className="space-y-6">
      {/* Action Button */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Task Management</h2>
          <p className="text-slate-600">Create and monitor task progress</p>
        </div>
        <Button onClick={() => setShowCreateForm(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Create Task
        </Button>
      </div>

      {/* Create Task Form */}
      {showCreateForm && (
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-900">Create New Task</h3>
            <Button variant="secondary" size="sm" onClick={() => setShowCreateForm(false)}>
              Cancel
            </Button>
          </div>
          
          <form onSubmit={handleCreateTask} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Task Title"
                placeholder="Enter task title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
              <Select
                label="Project (Optional)"
                value={projectId}
                onChange={(e) => setProjectId(e.target.value)}
              >
                <option value="">No project</option>
                {projects.map(project => (
                  <option key={project.id} value={project.id}>
                    {project.name}
                  </option>
                ))}
              </Select>
            </div>
            
            <Textarea
              label="Description"
              placeholder="Describe the task requirements and expectations"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Assign To"
                value={assigneeId}
                onChange={(e) => setAssigneeId(e.target.value)}
                required
              >
                <option value="">Select team member</option>
                {memberUsers.map(user => (
                  <option key={user.id} value={user.id}>
                    {user.name}
                  </option>
                ))}
              </Select>
              <Input
                label="Due Date & Time"
                type="datetime-local"
                value={dueAt}
                onChange={(e) => setDueAt(e.target.value)}
                required
              />
            </div>
            
            <div className="flex gap-3">
              <Button type="submit">Create & Assign Task</Button>
              <Button type="button" variant="secondary" onClick={() => setShowCreateForm(false)}>
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Task Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="text-center">
          <div className="inline-flex items-center justify-center w-10 h-10 bg-amber-100 rounded-lg mb-2">
            <Clock className="w-5 h-5 text-amber-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900">{tasksByStatus.assigned.length}</div>
          <div className="text-sm text-slate-600">Pending Acceptance</div>
        </Card>
        
        <Card className="text-center">
          <div className="inline-flex items-center justify-center w-10 h-10 bg-blue-100 rounded-lg mb-2">
            <AlertCircle className="w-5 h-5 text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900">{tasksByStatus.in_progress.length}</div>
          <div className="text-sm text-slate-600">In Progress</div>
        </Card>
        
        <Card className="text-center">
          <div className="inline-flex items-center justify-center w-10 h-10 bg-green-100 rounded-lg mb-2">
            <CheckSquare className="w-5 h-5 text-green-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900">{tasksByStatus.completed.length}</div>
          <div className="text-sm text-slate-600">Completed</div>
        </Card>
        
        <Card className="text-center">
          <div className="inline-flex items-center justify-center w-10 h-10 bg-slate-100 rounded-lg mb-2">
            <CheckSquare className="w-5 h-5 text-slate-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900">{tasksByStatus.cancelled.length}</div>
          <div className="text-sm text-slate-600">Cancelled</div>
        </Card>
      </div>

      {/* Tasks List */}
      <Card>
        <h3 className="text-lg font-semibold text-slate-900 mb-4">All Tasks</h3>
        <div className="space-y-4">
          {tasks.length === 0 ? (
            <div className="text-center py-12">
              <CheckSquare className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <h4 className="text-lg font-medium text-slate-900 mb-2">No tasks yet</h4>
              <p className="text-slate-600 mb-4">Create your first task to get started</p>
              <Button onClick={() => setShowCreateForm(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Create Task
              </Button>
            </div>
          ) : (
            tasks.map(task => (
              <TaskCard key={task.id} task={task} isAdmin={true} />
            ))
          )}
        </div>
      </Card>
    </div>
  );
}