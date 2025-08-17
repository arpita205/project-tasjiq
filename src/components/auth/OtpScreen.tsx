import React, { useState } from 'react';
import { ArrowLeft, Shield } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Input from '../ui/Input';

export default function OtpScreen() {
  const [otp, setOtp] = useState('');
  const { auth, verifyOtp, login } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    verifyOtp();
  };

  const handleBack = () => {
    login('', 'admin'); // Reset to login
  };

  return (
    <div className="max-w-md mx-auto mt-12">
      <Card>
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
            <Shield className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Verify OTP</h2>
          <p className="text-slate-600">
            We sent a 6-digit code to{' '}
            <span className="font-semibold">{auth.emailOrMobile}</span>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Enter OTP"
            type="text"
            placeholder="123456"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            maxLength={6}
            className="text-center text-lg tracking-widest"
          />

          <div className="flex items-center justify-center gap-4 text-sm">
            <span className="text-slate-500">Didn't receive code?</span>
            <button
              type="button"
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Resend OTP
            </button>
          </div>

          <div className="space-y-3">
            <Button type="submit" className="w-full" size="lg">
              Verify & Continue
            </Button>
            
            <Button
              type="button"
              variant="secondary"
              className="w-full"
              onClick={handleBack}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Login
            </Button>
          </div>
        </form>

        <div className="mt-6 text-center text-sm text-slate-500">
          Demo mode: Enter any 6-digit code to continue
        </div>
      </Card>
    </div>
  );
}