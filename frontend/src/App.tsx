import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { SocialProvider } from './context/SocialContext';
import { ThemeProvider } from './context/ThemeContext';
import { SEOProvider } from './context/SEOContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { PrivateRoute } from './components/PrivateRoute';
import { SocialFloatingWidget } from './components/SocialFloatingWidget';

import { GoogleAdScriptLoader } from './components/GoogleAdScriptLoader';

import { Home } from './pages/Home';
import { Scholarships, Internships, Fellowships, Seminars } from './pages/Scholarships';
import { ScholarshipDetail } from './pages/ScholarshipDetail';
import { BlogPage } from './pages/Blog';
import { BlogDetail } from './pages/BlogDetail';import { GuidesPage, GuidePage } from './pages/Guides';
import { About } from './pages/About';
import { Contact } from './pages/Contact';import { PrivacyPage, TermsPage, DisclaimerPage, EditorialPolicyPage } from './pages/Legal';
import { Login } from './pages/Login';
import { Register } from './pages/Register';

import { AdminDashboard } from './pages/admin/AdminDashboard';
import { ManageScholarships } from './pages/admin/ManageScholarships';
import { ManageInternships } from './pages/admin/ManageInternships';
import { ManageFellowships } from './pages/admin/ManageFellowships';
import { ManageBlogs } from './pages/admin/ManageBlogs';
import { ManageAds } from './pages/admin/ManageAds';
import { ManageUsers } from './pages/admin/ManageUsers';
import { ManageSettings } from './pages/admin/ManageSettings';
import { ManageSubscribers } from './pages/admin/ManageSubscribers';
import { ManageSEO } from './pages/admin/ManageSEO';

function AppContent() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="flex flex-col min-h-screen bg-slate-950 font-sans text-slate-100 antialiased selection:bg-amber-500 selection:text-slate-950 transition-colors duration-300">
      {!isAdminRoute && <Navbar />}
      <main className="flex-grow">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/scholarships" element={<Scholarships />} />
          <Route path="/scholarships/:id" element={<ScholarshipDetail />} />
          <Route path="/internships" element={<Internships />} />
          <Route path="/fellowships" element={<Fellowships />} />
          <Route path="/seminars" element={<Seminars />} />
          <Route path="/opportunity/:id" element={<ScholarshipDetail />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:id" element={<BlogDetail />} />          <Route path="/guides" element={<GuidesPage />} />          <Route path="/guides/:slug" element={<GuidePage />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />           <Route path="/privacy" element={<PrivacyPage />} />           <Route path="/terms" element={<TermsPage />} />           <Route path="/disclaimer" element={<DisclaimerPage />} />           <Route path="/editorial-policy" element={<EditorialPolicyPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Login />} />

          {/* Protected Admin Routes */}
          <Route element={<PrivateRoute adminOnly={true} />}>
            <Route path="/admin" element={<AdminDashboard />}>
              <Route path="scholarships" element={<ManageScholarships />} />
              <Route path="internships" element={<ManageInternships />} />
              <Route path="fellowships" element={<ManageFellowships />} />
              <Route path="blogs" element={<ManageBlogs />} />
              <Route path="ads" element={<ManageAds />} />
              <Route path="subscribers" element={<ManageSubscribers />} />
              <Route path="seo" element={<ManageSEO />} />
              <Route path="users" element={<ManageUsers />} />
              <Route path="settings" element={<ManageSettings />} />
            </Route>
          </Route>

          {/* Fallback Catch-all Route */}
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      {!isAdminRoute && <Footer />}
      {!isAdminRoute && <SocialFloatingWidget />}
      {/* Subscriber popup removed: intrusive interstitials harm UX and AdSense review */}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <SocialProvider>
          <SEOProvider>
            <GoogleAdScriptLoader />
            <BrowserRouter>
              <AppContent />
            </BrowserRouter>
          </SEOProvider>
        </SocialProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
