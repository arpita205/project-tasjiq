import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useData } from './DataContext';
import { useAuth } from './AuthContext';
import { Notification } from '../types';

interface NotificationContextType {
  notifications: Notification[];
  markAllRead: () => void;
  markRead: (id: string) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

// Accelerated timing for demo
const HOURS = 5 * 1000; // 1 hour = 5 seconds
const FIFTEEN_MINS = 1.25 * 1000; // 15 minutes = 1.25 seconds
const TWO_HOURS = 10 * 1000; // 2 hours = 10 seconds

let notificationId = 1;

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const { tasks, users } = useData();
  const { auth } = useAuth();

  const addNotification = (forUserId: string, title: string, body: string) => {
    const notification: Notification = {
      id: String(notificationId++),
      forUserId,
      title,
      body,
      timestamp: Date.now(),
      read: false
    };
    setNotifications(prev => [notification, ...prev]);
  };

  // Notification scheduler
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      
      tasks.forEach(task => {
        const dueTime = new Date(task.dueAt).getTime();
        const timeToDue = dueTime - now;
        
        // Skip if task is completed or cancelled
        if (task.status === 'completed' || task.status === 'cancelled') return;
        
        // Hourly reminders for assigned tasks (until 15 mins before due)
        if (task.status === 'assigned' && timeToDue > FIFTEEN_MINS) {
          if (!task.reminders.lastHourly || now - task.reminders.lastHourly >= HOURS) {
            addNotification(
              task.assigneeId,
              'Task Reminder',
              `Please accept task "${task.title}". Due ${new Date(task.dueAt).toLocaleString()}`
            );
            task.reminders.lastHourly = now;
          }
        }
        
        // Admin warning 1 hour before due if still not accepted
        if (task.status === 'assigned' && timeToDue <= HOURS && !task.reminders.adminWarned) {
          const admin = users.find(u => u.role === 'admin');
          if (admin) {
            addNotification(
              admin.id,
              'Unaccepted Task Alert',
              `Task "${task.title}" not accepted. Consider reassigning or following up.`
            );
            task.reminders.adminWarned = true;
          }
        }
        
        // 2-hourly update requests for in-progress tasks
        if (task.status === 'in_progress') {
          if (!task.reminders.lastTwoHourly || now - task.reminders.lastTwoHourly >= TWO_HOURS) {
            addNotification(
              task.assigneeId,
              'Update Request',
              `Please provide an update for task "${task.title}"`
            );
            task.reminders.lastTwoHourly = now;
          }
        }
      });
    }, 1000); // Check every second for demo responsiveness

    return () => clearInterval(interval);
  }, [tasks, users]);

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const markRead = (id: string) => {
    setNotifications(prev => prev.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  return (
    <NotificationContext.Provider value={{
      notifications,
      markAllRead,
      markRead
    }}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
}