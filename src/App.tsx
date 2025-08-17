import React, { useState, useEffect, useMemo } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { DataProvider } from './contexts/DataContext';
import { NotificationProvider } from './contexts/NotificationContext';
import LoginScreen from './components/auth/LoginScreen';
import OtpScreen from './components/auth/OtpScreen';
import AdminDashboard from './components/admin/AdminDashboard';
import MemberDashboard from './components/member/MemberDashboard';
import Header from './components/layout/Header';
import NotificationsPanel from './components/notifications/NotificationsPanel';

function AppContent() {
  const { auth, route } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Main content area */}
          <div className="lg:col-span-3">
            {route === 'login' && <LoginScreen />}
            {route === 'otp' && <OtpScreen />}
            {route === 'dashboard' && auth.role === 'admin' && <AdminDashboard />}
            {route === 'dashboard' && auth.role === 'member' && <MemberDashboard />}
          </div>
          
          {/* Notifications sidebar */}
          {route === 'dashboard' && (
            <div className="lg:col-span-1">
              <NotificationsPanel />
            </div>
          )}
        </div>
      </main>
      
      {route === 'dashboard' && (
        <footer className="max-w-7xl mx-auto px-4 pb-6 text-xs text-slate-500 text-center">
          TasksIQ Demo • Accelerated notifications: 1 hour = 5 seconds for preview
        </footer>
      )}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <NotificationProvider>
          <AppContent />
        </NotificationProvider>
      </DataProvider>
    </AuthProvider>
  );
}

export default App;