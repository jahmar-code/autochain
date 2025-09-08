"use client";
// src/utils/withAuth.tsx


import React, { useContext, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AuthContext } from '../components/AuthProvider';

const withAuth = (WrappedComponent: React.FC) => {
  const ProtectedComponent: React.FC = (props) => {
    const auth = useContext(AuthContext);
    const router = useRouter();

    useEffect(() => {
      if (!auth?.isAuthenticated) {
        router.replace('/login');
      }
    }, [auth, router]);

    return auth?.isAuthenticated ? <WrappedComponent {...props} /> : null;
  };

  return ProtectedComponent;
};

export default withAuth;
