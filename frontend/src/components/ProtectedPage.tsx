"use client";
// src/components/ProtectedPage.tsx


import React, { ReactNode, useContext, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AuthContext } from './AuthProvider';

interface ProtectedPageProps {
  children: ReactNode;
}

const ProtectedPage: React.FC<ProtectedPageProps> = ({ children }) => {
  const auth = useContext(AuthContext);
  const router = useRouter();

  useEffect(() => {
    if (!auth?.isAuthenticated) {
      router.replace('/login');
    }
  }, [auth, router]);

  return auth?.isAuthenticated ? <>{children}</> : null;
};

export default ProtectedPage;
