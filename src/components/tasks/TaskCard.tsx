import React, { useState } from 'react';
import { Calendar, User, Clock, CheckCircle, XCircle, AlertCircle, RotateCcw } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Textarea from '../ui/Textarea';
import { useData } from '../../contexts/DataContext';
import { Task } from '../../types';

interface TaskCardProps {
  task: Task;
  isAdmin: boolean;
}

export default function TaskCard({ task, isAdmin }: TaskCardProps) {
  const { users, projects, updateTaskStatus, acceptTask, reassignTask } = useData();
  const [showStatusForm, setShowStatusForm] = useState(false);
  const [showReassignForm, setShowReassignForm] = useState(false);
  const [statusComment, setStatusComment] = useState('');
  const [newStatus, setNewStatus] = useState(task.status);
  const [newAssigneeId, setNewAssigneeId] = useState(task.assigneeId);

  const assignee = users.find(u => u.id === task.assigneeId);
  const project = task.projectId ? projects.find(p => p.id === task.projectId) : null;
  const memberUsers = users.filter(u => u.role === 'member');

  const getStatusIcon = (status: Task['status']) => {
    switch (status) {
      case 'assigned': return <Clock className="w-4 h-4" />;
      case 'in_progress': return <RotateCcw className="w-4 h-4" />;
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'cancelled': return <XCircle className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: Task['status']) => {
    switch (status) {
      case 'assigned': return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'in_progress': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'completed': return 'bg-green-100 text-green-800 border-green-200';
      case 'cancelled': return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  const isOverdue = new Date(task.dueAt) < new Date() && task.status !== 'completed' && task.status !== 'cancelled';
  const isDueSoon = new Date(task.dueAt).getTime() - Date.now() <= 24 * 60 * 60 * 1000 && task.status !== 'completed' && task.status !== 'cancelled';

  const handleStatusUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!statusComment.trim()) return;
    
    updateTaskStatus(task.id, newStatus, statusComment);
    setStatusComment('');
    setShowStatusForm(false);
  };

  const handleAcceptTask = () => {
    acceptTask(task.id);
  };

  const handleReassign = (e: React.FormEvent) => {
    e.preventDefault();
    if (newAssigneeId === task.assigneeId) return;
    
    reassignTask(task.id, newAssigneeId);
    setShowReassignForm(false);
  };

  return (
    <Card className={`${isOverdue ? 'border-l-4 border-red-500' : isDueSoon ? 'border-l-4 border-amber-500' : ''}`}>
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="text-lg font-semibold text-slate-900">{task.title}</h3>
              {isOverdue && <AlertCircle className="w-4 h-4 text-red-500" />}
            </div>
            <p className="text-slate-600 text-sm mb-3">{task.description}</p>
            
            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
              <div className="flex items-center gap-1">
                <User className="w-4 h-4" />
                {assignee?.name}
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {new Date(task.dueAt).toLocaleString()}
              </div>
              {project && (
                <div className="text-blue-600 bg-blue-50 px-2 py-1 rounded-full text-xs">
                  {project.name}
                </div>
              )}
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(task.status)}`}>
              {getStatusIcon(task.status)}
              {task.status.replace('_', ' ').toUpperCase()}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-2">
          {/* Member Actions */}
          {!isAdmin && task.status === 'assigned' && (
            <Button variant="success" size="sm" onClick={handleAcceptTask}>
              Accept Task
            </Button>
          )}
          
          {/* Status Update Form Toggle */}
          {(isAdmin || task.status !== 'assigned') && (
            <Button 
              variant="secondary" 
              size="sm" 
              onClick={() => setShowStatusForm(!showStatusForm)}
            >
              Update Status
            </Button>
          )}
          
          {/* Admin Reassign */}
          {isAdmin && (
            <Button 
              variant="secondary" 
              size="sm" 
              onClick={() => setShowReassignForm(!showReassignForm)}
            >
              Reassign
            </Button>
          )}
        </div>

        {/* Status Update Form */}
        {showStatusForm && (
          <div className="border-t pt-4 space-y-3">
            <form onSubmit={handleStatusUpdate} className="space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <Select
                  label="New Status"
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value as Task['status'])}
                >
                  <option value="assigned">Pending</option>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </Select>
              </div>
              <Textarea
                label="Comment (Required)"
                placeholder="Describe the status change or provide an update"
                value={statusComment}
                onChange={(e) => setStatusComment(e.target.value)}
                required
              />
              <div className="flex gap-2">
                <Button type="submit" size="sm">Update</Button>
                <Button type="button" variant="secondary" size="sm" onClick={() => setShowStatusForm(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        )}

        {/* Reassign Form */}
        {showReassignForm && (
          <div className="border-t pt-4">
            <form onSubmit={handleReassign} className="space-y-3">
              <Select
                label="Reassign To"
                value={newAssigneeId}
                onChange={(e) => setNewAssigneeId(e.target.value)}
              >
                {memberUsers.map(user => (
                  <option key={user.id} value={user.id}>
                    {user.name}
                  </option>
                ))}
              </Select>
              <div className="flex gap-2">
                <Button type="submit" size="sm">Reassign</Button>
                <Button type="button" variant="secondary" size="sm" onClick={() => setShowReassignForm(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        )}

        {/* Audit Trail */}
        {task.audit.length > 0 && (
          <div className="border-t pt-4">
            <h4 className="text-sm font-medium text-slate-900 mb-2">Activity</h4>
            <div className="space-y-1 max-h-32 overflow-y-auto">
              {task.audit.slice().reverse().map((entry, index) => (
                <div key={index} className="text-xs text-slate-600 flex items-start gap-2">
                  <span className="text-slate-400 min-w-0 flex-shrink-0">
                    {new Date(entry.timestamp).toLocaleString()}
                  </span>
                  <span className="font-medium capitalize">{entry.action}:</span>
                  <span className="flex-1">{entry.comment}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}