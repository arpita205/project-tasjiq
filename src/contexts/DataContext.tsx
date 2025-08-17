import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, Project, Task } from '../types';

interface DataContextType {
  users: User[];
  projects: Project[];
  tasks: Task[];
  addProject: (name: string, description: string) => string;
  inviteMember: (projectId: string, contact: string) => void;
  createTask: (taskData: Omit<Task, 'id' | 'status' | 'audit' | 'reminders'>) => void;
  updateTaskStatus: (taskId: string, status: Task['status'], comment: string) => void;
  acceptTask: (taskId: string) => void;
  reassignTask: (taskId: string, newAssigneeId: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

let uid = 1;
const makeId = () => String(uid++);

const initialUsers: User[] = [
  { id: 'u1', name: 'Alex Admin', role: 'admin', contact: 'admin@tasksiq.app' },
  { id: 'u2', name: 'Sarah Smith', role: 'member', contact: 'sarah@tasksiq.app' },
  { id: 'u3', name: 'Mike Johnson', role: 'member', contact: '+1 555-0123' },
  { id: 'u4', name: 'Emma Wilson', role: 'member', contact: 'emma@tasksiq.app' },
];

export function DataProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [projects, setProjects] = useState<Project[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);

  const addProject = (name: string, description: string): string => {
    const id = makeId();
    const newProject: Project = {
      id,
      name,
      description,
      members: []
    };
    setProjects(prev => [...prev, newProject]);
    return id;
  };

  const inviteMember = (projectId: string, contact: string) => {
    let user = users.find(u => u.contact === contact);
    if (!user) {
      user = {
        id: makeId(),
        name: contact.includes('@') ? contact.split('@')[0] : 'New Member',
        role: 'member',
        contact
      };
      setUsers(prev => [...prev, user!]);
    }

    setProjects(prev => prev.map(p => 
      p.id === projectId 
        ? { ...p, members: [...p.members, user!] }
        : p
    ));
  };

  const createTask = (taskData: Omit<Task, 'id' | 'status' | 'audit' | 'reminders'>) => {
    const newTask: Task = {
      ...taskData,
      id: makeId(),
      status: 'assigned',
      audit: [{
        timestamp: Date.now(),
        action: 'created',
        comment: 'Task created and assigned'
      }],
      reminders: {
        lastHourly: null,
        lastTwoHourly: null,
        adminWarned: false
      }
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const updateTaskStatus = (taskId: string, status: Task['status'], comment: string) => {
    if (!comment.trim()) return;
    
    setTasks(prev => prev.map(task => 
      task.id === taskId
        ? {
            ...task,
            status,
            audit: [...task.audit, {
              timestamp: Date.now(),
              action: status,
              comment
            }]
          }
        : task
    ));
  };

  const acceptTask = (taskId: string) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId
        ? {
            ...task,
            status: 'in_progress' as const,
            audit: [...task.audit, {
              timestamp: Date.now(),
              action: 'accepted',
              comment: 'Task accepted by assignee'
            }]
          }
        : task
    ));
  };

  const reassignTask = (taskId: string, newAssigneeId: string) => {
    const newAssignee = users.find(u => u.id === newAssigneeId);
    setTasks(prev => prev.map(task => 
      task.id === taskId
        ? {
            ...task,
            assigneeId: newAssigneeId,
            audit: [...task.audit, {
              timestamp: Date.now(),
              action: 'reassigned',
              comment: `Reassigned to ${newAssignee?.name || newAssigneeId}`
            }]
          }
        : task
    ));
  };

  return (
    <DataContext.Provider value={{
      users,
      projects,
      tasks,
      addProject,
      inviteMember,
      createTask,
      updateTaskStatus,
      acceptTask,
      reassignTask
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}