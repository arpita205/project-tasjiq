export interface User {
  id: string;
  name: string;
  role: 'admin' | 'member';
  contact: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  members: User[];
}

export interface Task {
  id: string;
  title: string;
  description: string;
  projectId: string | null;
  assigneeId: string;
  dueAt: string;
  status: 'assigned' | 'in_progress' | 'completed' | 'cancelled';
  audit: AuditEntry[];
  reminders: {
    lastHourly: number | null;
    lastTwoHourly: number | null;
    adminWarned: boolean;
  };
}

export interface AuditEntry {
  timestamp: number;
  action: string;
  comment: string;
}

export interface Notification {
  id: string;
  forUserId: string;
  title: string;
  body: string;
  timestamp: number;
  read: boolean;
}