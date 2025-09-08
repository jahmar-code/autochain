// src/components/Navbar.tsx
"use client"; // Ensure this is at the top of the file

import React, { useContext } from 'react';
import { AuthContext } from './AuthProvider';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const Navbar: React.FC = () => {
  const auth = useContext(AuthContext);
  const router = useRouter();

  if (!auth) {
    return null; // If the auth context is not available, do not render the Navbar
  }

  const handleLogout = () => {
    localStorage.removeItem('token');
    auth.setAuthenticated(false);
    router.push('/login');
  };

  return (
    <nav className="flex justify-between items-center p-4 bg-gray-800 text-white">
      <div>
        <Link href="/">Home</Link>
      </div>
      <div className="flex items-center gap-4">
        {auth.isAuthenticated ? (
          <>
            <button onClick={handleLogout} className="bg-red-500 px-4 py-2 rounded">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link href="/login">Login</Link>
            <Link href="/signup">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
