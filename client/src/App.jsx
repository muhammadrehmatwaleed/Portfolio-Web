import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Cursor3D from './components/3d/Cursor3D';

const AdminLogin = lazy(() => import('./admin/AdminLogin'));
const AdminLayout = lazy(() => import('./admin/AdminLayout'));

function RouteLoader() {
  return (
    <div className="min-h-screen bg-[#050706] flex items-center justify-center">
      <div className="w-8 h-8 rounded-full border-2 border-[#00FF70]/30 border-t-[#00FF70] animate-spin" />
    </div>
  );
}

export default function App() {
  return (
    <>
      <Cursor3D />
      <Suspense fallback={<RouteLoader />}>
        <Routes>
          {/* Public Single-Page Portfolio */}
          <Route path="/" element={<Home />} />

          {/* Admin Authentication */}
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Protected Admin Control Center */}
          <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="/admin/dashboard" element={<AdminLayout />} />

          {/* 404 Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </>
  );
}
