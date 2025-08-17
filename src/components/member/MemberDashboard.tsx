import React from 'react';
import { CheckSquare, Clock, AlertCircle, TrendingUp } from 'lucide-react';
import Card from '../ui/Card';
import TaskCard from '../tasks/TaskCard';
import { useData } from '../../contexts/DataContext';
import { useAuth } from '../../contexts/AuthContext';

export default function MemberDashboard() {
  const { tasks, users } = useData();
  const { auth } = useAuth();
  
  const currentUser = users.find(u => u.id === auth.userId);
  const myTasks = tasks.filter(t => t.assigneeId === auth.userId);
  
  const taskStats = {
    total: myTasks.length,
    pending: myTasks.filter(t => t.status === 'assigned').length,
    active: myTasks.filter(t => t.status === 'in_progress').length,
    completed: myTasks.filter(t => t.status === 'completed').length
  };

  const urgentTasks = myTasks.filter(task => {
    const dueTime = new Date(task.dueAt).getTime();
    const now = Date.now();
    const hoursUntilDue = (dueTime - now) / (1000 * 60 * 60);
    return hoursUntilDue <= 24 && task.status !== 'completed' && task.status !== 'cancelled';
  });

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <Card>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Welcome back, {currentUser?.name}!
            </h1>
            <p className="text-slate-600">Here's what's on your plate today</p>
          </div>
          <div className="text-right">
            <div className="text-sm text-slate-500">Today</div>
            <div className="text-lg font-semibold text-slate-900">
              {new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                month: 'short', 
                day: 'numeric' 
              })}
            </div>
          </div>
        </div>
      </Card>

      {/* Task Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-xl mb-4">
            <CheckSquare className="w-6 h-6 text-blue-600" />
          </div>
          <div className="text-3xl font-bold text-slate-900 mb-1">{taskStats.total}</div>
          <div className="text-sm text-slate-600">Total Tasks</div>
        </Card>
        
        <Card className="text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-amber-100 rounded-xl mb-4">
            <Clock className="w-6 h-6 text-amber-600" />
          </div>
          <div className="text-3xl font-bold text-slate-900 mb-1">{taskStats.pending}</div>
          <div className="text-sm text-slate-600">Pending Acceptance</div>
        </Card>
        
        <Card className="text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 rounded-xl mb-4">
            <TrendingUp className="w-6 h-6 text-purple-600" />
          </div>
          <div className="text-3xl font-bold text-slate-900 mb-1">{taskStats.active}</div>
          <div className="text-sm text-slate-600">In Progress</div>
        </Card>
        
        <Card className="text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-xl mb-4">
            <CheckSquare className="w-6 h-6 text-green-600" />
          </div>
          <div className="text-3xl font-bold text-slate-900 mb-1">{taskStats.completed}</div>
          <div className="text-sm text-slate-600">Completed</div>
        </Card>
      </div>

      {/* Urgent Tasks Alert */}
      {urgentTasks.length > 0 && (
        <Card className="border-l-4 border-red-500 bg-red-50/50">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
            <div>
              <h3 className="font-semibold text-red-900 mb-1">Urgent Tasks</h3>
              <p className="text-red-700 text-sm mb-3">
                You have {urgentTasks.length} task{urgentTasks.length > 1 ? 's' : ''} due within 24 hours
              </p>
              <div className="space-y-2">
                {urgentTasks.map(task => (
                  <div key={task.id} className="text-sm">
                    <span className="font-medium text-red-900">{task.title}</span>
                    <span className="text-red-600 ml-2">
                      Due: {new Date(task.dueAt).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* My Tasks */}
      <Card>
        <h2 className="text-xl font-semibold text-slate-900 mb-4">My Tasks</h2>
        <div className="space-y-4">
          {myTasks.length === 0 ? (
            <div className="text-center py-12">
              <CheckSquare className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-slate-900 mb-2">No tasks assigned</h3>
              <p className="text-slate-600">You're all caught up! New tasks will appear here when assigned.</p>
            </div>
          ) : (
            myTasks.map(task => (
              <TaskCard key={task.id} task={task} isAdmin={false} />
            ))
          )}
        </div>
      </Card>
    </div>
  );
}