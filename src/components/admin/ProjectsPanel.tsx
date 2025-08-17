import React, { useState } from 'react';
import { Plus, Users, FolderOpen } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Textarea from '../ui/Textarea';
import Select from '../ui/Select';
import { useData } from '../../contexts/DataContext';

export default function ProjectsPanel() {
  const { projects, addProject, inviteMember } = useData();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showInviteForm, setShowInviteForm] = useState(false);
  
  // Create project form
  const [projectName, setProjectName] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  
  // Invite member form
  const [selectedProjectId, setSelectedProjectId] = useState('');
  const [memberContact, setMemberContact] = useState('');

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectName.trim()) return;
    
    addProject(projectName, projectDescription);
    setProjectName('');
    setProjectDescription('');
    setShowCreateForm(false);
  };

  const handleInviteMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProjectId || !memberContact.trim()) return;
    
    inviteMember(selectedProjectId, memberContact);
    setMemberContact('');
    setShowInviteForm(false);
  };

  return (
    <div className="space-y-6">
      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3">
        <Button onClick={() => setShowCreateForm(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Create Project
        </Button>
        <Button variant="secondary" onClick={() => setShowInviteForm(true)}>
          <Users className="w-4 h-4 mr-2" />
          Invite Member
        </Button>
      </div>

      {/* Create Project Form */}
      {showCreateForm && (
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-900">Create New Project</h3>
            <Button variant="secondary" size="sm" onClick={() => setShowCreateForm(false)}>
              Cancel
            </Button>
          </div>
          
          <form onSubmit={handleCreateProject} className="space-y-4">
            <Input
              label="Project Name"
              placeholder="Enter project name"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              required
            />
            <Textarea
              label="Description"
              placeholder="Describe the project goals and scope"
              value={projectDescription}
              onChange={(e) => setProjectDescription(e.target.value)}
            />
            <div className="flex gap-3">
              <Button type="submit">Create Project</Button>
              <Button type="button" variant="secondary" onClick={() => setShowCreateForm(false)}>
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Invite Member Form */}
      {showInviteForm && (
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-900">Invite Team Member</h3>
            <Button variant="secondary" size="sm" onClick={() => setShowInviteForm(false)}>
              Cancel
            </Button>
          </div>
          
          <form onSubmit={handleInviteMember} className="space-y-4">
            <Select
              label="Select Project"
              value={selectedProjectId}
              onChange={(e) => setSelectedProjectId(e.target.value)}
              required
            >
              <option value="">Choose a project</option>
              {projects.map(project => (
                <option key={project.id} value={project.id}>
                  {project.name}
                </option>
              ))}
            </Select>
            <Input
              label="Email or Mobile"
              placeholder="member@example.com or +1 555-0123"
              value={memberContact}
              onChange={(e) => setMemberContact(e.target.value)}
              required
            />
            <div className="flex gap-3">
              <Button type="submit">Send Invitation</Button>
              <Button type="button" variant="secondary" onClick={() => setShowInviteForm(false)}>
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.length === 0 ? (
          <Card className="md:col-span-2 lg:col-span-3 text-center py-12">
            <FolderOpen className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-900 mb-2">No projects yet</h3>
            <p className="text-slate-600 mb-4">Create your first project to get started</p>
            <Button onClick={() => setShowCreateForm(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Create Project
            </Button>
          </Card>
        ) : (
          projects.map(project => (
            <Card key={project.id} className="hover:shadow-xl transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-semibold text-slate-900 line-clamp-2">
                  {project.name}
                </h3>
                <div className="flex items-center gap-1 text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded-full">
                  <Users className="w-3 h-3" />
                  {project.members.length}
                </div>
              </div>
              
              <p className="text-slate-600 text-sm mb-4 line-clamp-3">
                {project.description || 'No description provided'}
              </p>
              
              <div className="space-y-2">
                <div className="text-xs font-medium text-slate-700">Team Members:</div>
                <div className="flex flex-wrap gap-1">
                  {project.members.length === 0 ? (
                    <span className="text-xs text-slate-400 italic">No members yet</span>
                  ) : (
                    project.members.map(member => (
                      <span
                        key={member.id}
                        className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-800"
                      >
                        {member.name}
                      </span>
                    ))
                  )}
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}