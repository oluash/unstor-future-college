import { Navigate } from 'react-router-dom';
import { useCollegeStore } from '@/store/collegeStore';
import type { ReactNode } from 'react';

export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const isAuthenticated = useCollegeStore((s) => s.isAuthenticated);
  return isAuthenticated ? <>{children}</> : <Navigate to="/" replace />;
}
