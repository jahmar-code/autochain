 "use client";
 // src/app/page.tsx
  // Add this if you're using any client-specific hooks like context here

import React from 'react';
import ProtectedPage from '../components/ProtectedPage';

const HomePage = () => {
  return <div>Welcome to the protected Home Page!</div>;
};

export default function Page() {
  return (
    <ProtectedPage>
      <HomePage />
    </ProtectedPage>
  );
}
