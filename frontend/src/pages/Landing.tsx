import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Dialog } from '@/components/shadcn.ui/dialog';
import { authAPI } from '@/services/api';
import { useAuth } from '@/contexts/AuthContext';
import { FeaturesSection } from '@/components/ui/common/FeaturesSection';
import { LoginForm } from '@/components/ui/forms/LoginForm';
import { RegisterForm } from '@/components/ui/forms/RegisterForm';
import { Header } from '@/components/ui/landing/Header';
import { HeroSection } from '@/components/ui/landing/HeroSection';
import { DemoSection } from '@/components/ui/landing/DemoSection';
import { Footer } from '@/components/ui/landing/Footer';
import type { ApiResponse, AuthResponse } from '@/services/api.types';

export const Landing: React.FC = () => {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleAuth = async (
    apiCall: () => Promise<ApiResponse<AuthResponse>>
  ) => {
    setIsLoading(true);
    setError('');

    try {
      const response = await apiCall();
      if (response.success && response.data) {
        login(response.data.user);
        navigate('/dashboard');
      } else {
        setError(response.error?.message || 'Authentication failed');
      }
    } catch {
      setError('An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = (data: { email: string; password: string }) =>
    handleAuth(() => authAPI.login(data));

  const handleRegister = (data: {
    name: string;
    email: string;
    password: string;
  }) => handleAuth(() => authAPI.register(data));

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Header
        onLoginOpen={() => setIsLoginOpen(true)}
        onRegisterOpen={() => setIsRegisterOpen(true)}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <HeroSection onGetStarted={() => setIsRegisterOpen(true)} />
        <FeaturesSection />
        <DemoSection onTryNow={() => setIsRegisterOpen(true)} />
      </main>

      <Footer />

      {/* Auth Dialogs */}
      <Dialog open={isLoginOpen} onOpenChange={setIsLoginOpen}>
        <LoginForm onSubmit={handleLogin} isLoading={isLoading} error={error} />
      </Dialog>

      <Dialog open={isRegisterOpen} onOpenChange={setIsRegisterOpen}>
        <RegisterForm
          onSubmit={handleRegister}
          isLoading={isLoading}
          error={error}
        />
      </Dialog>
    </div>
  );
};
