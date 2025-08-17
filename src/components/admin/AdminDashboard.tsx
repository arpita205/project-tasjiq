import React, { useState } from 'react';
import { BarChart3, FolderPlus, UserPlus, CheckSquare } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import ProjectsPanel from './ProjectsPanel';
import TasksPanel from './TasksPanel';
import TeamPanel from './TeamPanel';
import { useData } from '../../contexts/DataContext';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'projects' | 'tasks' | 'team'>('overview');
  const { projects, tasks, users } = useData();

  const stats = {
    totalProjects: projects.length,
    totalTasks: tasks.length,
    activeTasks: tasks.filter(t => t.status === 'in_progress').length,
    teamMembers: users.filter(u => u.role === 'member').length
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'projects', label: 'Projects', icon: FolderPlus },
    { id: 'tasks', label: 'Tasks', icon: CheckSquare },
    { id: 'team', label: 'Team', icon: UserPlus }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
            <p className="text-slate-600">Manage projects, tasks, and team members</p>
          </div>
          
          {/* Tab Navigation */}
          <div className="flex bg-slate-100 rounded-xl p-1">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </Card>

      {/* Overview Stats */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-xl mb-4">
              <FolderPlus className="w-6 h-6 text-blue-600" />
            </div>
            <div className="text-3xl font-bold text-slate-900 mb-1">{stats.totalProjects}</div>
            <div className="text-sm text-slate-600">Total Projects</div>
          </Card>
          
          <Card className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-xl mb-4">
              <CheckSquare className="w-6 h-6 text-green-600" />
            </div>
            <div className="text-3xl font-bold text-slate-900 mb-1">{stats.totalTasks}</div>
            <div className="text-sm text-slate-600">Total Tasks</div>
          </Card>
          
          <Card className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-amber-100 rounded-xl mb-4">
              <BarChart3 className="w-6 h-6 text-amber-600" />
            </div>
            <div className="text-3xl font-bold text-slate-900 mb-1">{stats.activeTasks}</div>
            <div className="text-sm text-slate-600">Active Tasks</div>
          </Card>
          
          <Card className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 rounded-xl mb-4">
              <UserPlus className="w-6 h-6 text-purple-600" />
            </div>
            <div className="text-3xl font-bold text-slate-900 mb-1">{stats.teamMembers}</div>
            <div className="text-sm text-slate-600">Team Members</div>
          </Card>
        </div>
      )}

      {/* Tab Content */}
      {activeTab === 'projects' && <ProjectsPanel />}
      {activeTab === 'tasks' && <TasksPanel />}
      {activeTab === 'team' && <TeamPanel />}
    </div>
  );
}