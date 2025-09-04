import React from 'react';
import { AuthLayout } from '../components/auth/AuthLayout';
import { AuthForm } from '../components/auth/AuthForm';

export const AuthPage: React.FC = () => {
  return (
    <AuthLayout>
      <AuthForm />
    </AuthLayout>
  );
};
