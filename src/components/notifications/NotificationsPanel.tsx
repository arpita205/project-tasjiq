import React from 'react';
import { Bell, BellOff, Check } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { useNotifications } from '../../contexts/NotificationContext';
import { useAuth } from '../../contexts/AuthContext';

export default function NotificationsPanel() {
  const { notifications, markAllRead, markRead } = useNotifications();
  const { auth } = useAuth();
  
  const myNotifications = notifications.filter(n => n.forUserId === auth.userId);
  const unreadCount = myNotifications.filter(n => !n.read).length;

  return (
    <Card className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-hidden flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Bell className="w-5 h-5 text-slate-600" />
          <h3 className="text-lg font-semibold text-slate-900">Notifications</h3>
          {unreadCount > 0 && (
            <span className="inline-flex items-center justify-center w-5 h-5 text-xs font-medium text-white bg-red-500 rounded-full">
              {unreadCount}
            </span>
          )}
        </div>
        {unreadCount > 0 && (
          <Button variant="secondary" size="sm" onClick={markAllRead}>
            <Check className="w-3 h-3 mr-1" />
            Mark all read
          </Button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 pr-2">
        {myNotifications.length === 0 ? (
          <div className="text-center py-8">
            <BellOff className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500 text-sm">No notifications yet</p>
          </div>
        ) : (
          myNotifications.map(notification => (
            <div
              key={notification.id}
              className={`p-3 rounded-xl border transition-colors cursor-pointer ${
                notification.read
                  ? 'bg-slate-50 border-slate-200 opacity-75'
                  : 'bg-blue-50 border-blue-200 hover:bg-blue-100'
              }`}
              onClick={() => !notification.read && markRead(notification.id)}
            >
              <div className="flex items-start justify-between gap-2 mb-1">
                <h4 className="text-sm font-medium text-slate-900 line-clamp-2">
                  {notification.title}
                </h4>
                {!notification.read && (
                  <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 mt-1" />
                )}
              </div>
              <p className="text-xs text-slate-600 mb-2 line-clamp-3">
                {notification.body}
              </p>
              <div className="text-xs text-slate-400">
                {new Date(notification.timestamp).toLocaleString()}
              </div>
            </div>
          ))
        )}
      </div>

      {myNotifications.length > 0 && (
        <div className="mt-4 pt-3 border-t border-slate-200 text-center">
          <p className="text-xs text-slate-500">
            {myNotifications.length} total notification{myNotifications.length !== 1 ? 's' : ''}
          </p>
        </div>
      )}
    </Card>
  );
}