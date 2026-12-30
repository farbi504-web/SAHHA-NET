import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { LanguageProvider } from './lib/i18n';
import { AuthProvider } from './contexts/AuthContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/Home';
import Doctors from './pages/Doctors';
import Patients from './pages/Patients';
import HowItWorks from './pages/HowItWorks';
import FeedbackHub from './pages/FeedbackHub';
import DoctorSurvey from './pages/DoctorSurvey';
import PatientSurvey from './pages/PatientSurvey';
import PilotRegistration from './pages/PilotRegistration';
import Contact from './pages/Contact';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/doctors" element={<Doctors />} />
              <Route path="/patients" element={<Patients />} />
              <Route path="/how-it-works" element={<HowItWorks />} />
              <Route path="/feedback" element={<FeedbackHub />} />
              <Route path="/research/doctor" element={<DoctorSurvey />} />
              <Route path="/research/patient" element={<PatientSurvey />} />
              <Route path="/pilot" element={<PilotRegistration />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route
                path="/admin"
                element={
                  <ProtectedRoute>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<Home />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </AuthProvider>
    </LanguageProvider>
  );
}
