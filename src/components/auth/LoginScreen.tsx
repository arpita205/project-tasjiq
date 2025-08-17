import React, { useState } from 'react';
import { Mail, Phone, Shield, Users } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Input from '../ui/Input';

export default function LoginScreen() {
  const [mode, setMode] = useState<'email' | 'mobile'>('email');
  const [value, setValue] = useState('');
  const [role, setRole] = useState<'admin' | 'member'>('admin');
  const { login } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const contact = value || (mode === 'email' ? 'admin@tasksiq.app' : '+1 555-0100');
    login(contact, role);
  };

  return (
    <div className="max-w-md mx-auto mt-12">
      <Card>
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Welcome Back</h2>
          <p className="text-slate-600">Sign in to manage your tasks and projects</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Contact Method Toggle */}
          <div className="flex rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setMode('email')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                mode === 'email' 
                  ? 'bg-white text-slate-900 shadow-sm' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Mail className="w-4 h-4" />
              Email
            </button>
            <button
              type="button"
              onClick={() => setMode('mobile')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                mode === 'mobile' 
                  ? 'bg-white text-slate-900 shadow-sm' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Phone className="w-4 h-4" />
              Mobile
            </button>
          </div>

          {/* Contact Input */}
          <Input
            label={mode === 'email' ? 'Email Address' : 'Mobile Number'}
            type={mode === 'email' ? 'email' : 'tel'}
            placeholder={mode === 'email' ? 'you@example.com' : '+1 555-0123'}
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />

          {/* Role Selection */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-slate-700">Sign in as</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRole('admin')}
                className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-colors ${
                  role === 'admin'
                    ? 'border-blue-500 bg-blue-50 text-blue-900'
                    : 'border-slate-200 hover:border-slate-300 text-slate-700'
                }`}
              >
                <Shield className="w-5 h-5" />
                <div className="text-left">
                  <div className="font-medium">Admin</div>
                  <div className="text-xs opacity-75">Manage projects</div>
                </div>
              </button>
              <button
                type="button"
                onClick={() => setRole('member')}
                className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-colors ${
                  role === 'member'
                    ? 'border-blue-500 bg-blue-50 text-blue-900'
                    : 'border-slate-200 hover:border-slate-300 text-slate-700'
                }`}
              >
                <Users className="w-5 h-5" />
                <div className="text-left">
                  <div className="font-medium">Member</div>
                  <div className="text-xs opacity-75">Work on tasks</div>
                </div>
              </button>
            </div>
          </div>

          <Button type="submit" className="w-full" size="lg">
            Continue → Send OTP
          </Button>
        </form>

        <div className="mt-6 text-center text-sm text-slate-500">
          Demo mode: Any OTP will work for verification
        </div>
      </Card>
    </div>
  );
}