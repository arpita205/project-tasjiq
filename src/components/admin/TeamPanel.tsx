import React from 'react';
import { Users, Mail, Phone, Shield } from 'lucide-react';
import Card from '../ui/Card';
import { useData } from '../../contexts/DataContext';

export default function TeamPanel() {
  const { users, tasks } = useData();
  const teamMembers = users.filter(u => u.role === 'member');

  const getMemberStats = (memberId: string) => {
    const memberTasks = tasks.filter(t => t.assigneeId === memberId);
    return {
      total: memberTasks.length,
      active: memberTasks.filter(t => t.status === 'in_progress').length,
      completed: memberTasks.filter(t => t.status === 'completed').length,
      pending: memberTasks.filter(t => t.status === 'assigned').length
    };
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-slate-900">Team Management</h2>
        <p className="text-slate-600">Overview of team members and their task statistics</p>
      </div>

      {/* Team Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-xl mb-4">
            <Users className="w-6 h-6 text-blue-600" />
          </div>
          <div className="text-3xl font-bold text-slate-900 mb-1">{teamMembers.length}</div>
          <div className="text-sm text-slate-600">Team Members</div>
        </Card>
        
        <Card className="text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-xl mb-4">
            <Shield className="w-6 h-6 text-green-600" />
          </div>
          <div className="text-3xl font-bold text-slate-900 mb-1">1</div>
          <div className="text-sm text-slate-600">Administrators</div>
        </Card>
        
        <Card className="text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 rounded-xl mb-4">
            <Mail className="w-6 h-6 text-purple-600" />
          </div>
          <div className="text-3xl font-bold text-slate-900 mb-1">{tasks.length}</div>
          <div className="text-sm text-slate-600">Total Tasks Assigned</div>
        </Card>
      </div>

      {/* Team Members Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teamMembers.map(member => {
          const stats = getMemberStats(member.id);
          const isEmail = member.contact.includes('@');
          
          return (
            <Card key={member.id} className="hover:shadow-xl transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-semibold text-lg">
                    {member.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">{member.name}</h3>
                    <div className="flex items-center gap-1 text-sm text-slate-600">
                      {isEmail ? <Mail className="w-3 h-3" /> : <Phone className="w-3 h-3" />}
                      {member.contact}
                    </div>
                  </div>
                </div>
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-800 capitalize">
                  {member.role}
                </span>
              </div>

              {/* Task Statistics */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                <div className="text-center">
                  <div className="text-lg font-semibold text-slate-900">{stats.total}</div>
                  <div className="text-xs text-slate-600">Total Tasks</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-semibold text-blue-600">{stats.active}</div>
                  <div className="text-xs text-slate-600">Active</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-semibold text-green-600">{stats.completed}</div>
                  <div className="text-xs text-slate-600">Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-semibold text-amber-600">{stats.pending}</div>
                  <div className="text-xs text-slate-600">Pending</div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {teamMembers.length === 0 && (
        <Card className="text-center py-12">
          <Users className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-slate-900 mb-2">No team members yet</h3>
          <p className="text-slate-600">Invite team members to start collaborating on projects</p>
        </Card>
      )}
    </div>
  );
}