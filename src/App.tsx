import { Routes, Route, Navigate } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import Layout from '@/components/Layout';
import ProtectedRoute from '@/components/ProtectedRoute';
import { useAppEnvironment } from '@/hooks/useAppEnvironment';
import Login from '@/pages/Login';

const Dashboard = lazy(() => import('@/pages/Dashboard'));
const CampusHub = lazy(() => import('@/pages/CampusHub'));
const Schedule = lazy(() => import('@/pages/Schedule'));
const Exams = lazy(() => import('@/pages/Exams'));
const Messages = lazy(() => import('@/pages/Messages'));
const Settings = lazy(() => import('@/pages/Settings'));
const LessonLibrary = lazy(() => import('@/pages/LessonLibrary'));
const LessonSimulator = lazy(() => import('@/pages/LessonSimulator'));
const WorkshopDirectory = lazy(() => import('@/pages/WorkshopDirectory'));
const Workshop3D = lazy(() => import('@/pages/Workshop3D'));

function LoadingFallback() {
  return (
    <div className="min-h-[100dvh] premium-page flex items-center justify-center">
      <div className="premium-card-strong rounded-3xl px-8 py-7 flex flex-col items-center gap-4">
        <div className="relative w-14 h-14">
          <div className="absolute inset-0 rounded-full border border-[#D7A84E]/30" />
          <div className="absolute inset-1 rounded-full border-2 border-[#C75D26] border-t-transparent animate-spin" />
          <div className="absolute inset-5 rounded-full bg-[#FFCB66] shadow-[0_0_24px_rgba(255,203,102,0.65)]" />
        </div>
        <span className="font-body text-sm text-[#E8DDD6] tracking-wide">Preparing your immersive campus...</span>
      </div>
    </div>
  );
}

export default function App() {
  useAppEnvironment();

  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route element={<Layout />}>
        <Route path="/dashboard" element={<ProtectedRoute><Suspense fallback={<LoadingFallback />}><Dashboard /></Suspense></ProtectedRoute>} />
        <Route path="/campus" element={<ProtectedRoute><Suspense fallback={<LoadingFallback />}><CampusHub /></Suspense></ProtectedRoute>} />
        <Route path="/lessons" element={<ProtectedRoute><Suspense fallback={<LoadingFallback />}><LessonLibrary /></Suspense></ProtectedRoute>} />
        <Route path="/lessons/:lessonId" element={<ProtectedRoute><Suspense fallback={<LoadingFallback />}><LessonSimulator /></Suspense></ProtectedRoute>} />
        <Route path="/workshops" element={<ProtectedRoute><Suspense fallback={<LoadingFallback />}><WorkshopDirectory /></Suspense></ProtectedRoute>} />
        <Route path="/schedule" element={<ProtectedRoute><Suspense fallback={<LoadingFallback />}><Schedule /></Suspense></ProtectedRoute>} />
        <Route path="/exams" element={<ProtectedRoute><Suspense fallback={<LoadingFallback />}><Exams /></Suspense></ProtectedRoute>} />
        <Route path="/messages" element={<ProtectedRoute><Suspense fallback={<LoadingFallback />}><Messages /></Suspense></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute><Suspense fallback={<LoadingFallback />}><Settings /></Suspense></ProtectedRoute>} />
        <Route path="/workshop/:tradeId" element={<ProtectedRoute><Suspense fallback={<LoadingFallback />}><Workshop3D /></Suspense></ProtectedRoute>} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
