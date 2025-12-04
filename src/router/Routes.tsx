// src/router/Routes.tsx

import { useNavigate } from 'react-router-dom';
import { LandingPage } from '../components/LandingPage';
import { RoleSelection } from '../components/RoleSelection';
import { SMEOnboarding } from '../components/SMEOnboarding';
import { AuthForm } from '../components/AuthForm';
import { SMEDashboard } from '../components/sme/SMEDashboard';
import { BankDashboard } from '../components/bank/BankDashboard';

// Wrapper components that use navigation
function LandingPageWrapper() {
  const navigate = useNavigate();
  return <LandingPage onGetStarted={() => navigate('/role-selection')} />;
}

function RoleSelectionWrapper() {
  const navigate = useNavigate();
  return <RoleSelection onSelectRole={(role) => {
    if (role === 'sme') {
      navigate('/sme-onboarding');
    } else {
      navigate('/bank-auth');
    }
  }} />;
}

function SMEOnboardingWrapper() {
  const navigate = useNavigate();
  return <SMEOnboarding onComplete={(token, name) => {
    // Store token and name in localStorage or context
    localStorage.setItem('accessToken', token);
    localStorage.setItem('userName', name);
    localStorage.setItem('userRole', 'sme');
    navigate('/sme-dashboard');
  }} />;
}

function BankAuthWrapper() {
  const navigate = useNavigate();
  return <AuthForm 
    role="bank" 
    onSuccess={(token, name, role) => {
      localStorage.setItem('accessToken', token);
      localStorage.setItem('userName', name);
      localStorage.setItem('userRole', role);
      navigate(role === 'bank' ? '/bank-dashboard' : '/sme-dashboard');
    }} 
    onBack={() => navigate('/role-selection')} 
  />;
}

function SMEDashboardWrapper() {
  const navigate = useNavigate();
  const accessToken = localStorage.getItem('accessToken') || '';
  
  if (!accessToken) {
    navigate('/');
    return null;
  }
  
  return <SMEDashboard onNavigate={(view) => {}} accessToken={accessToken} />;
}

function BankDashboardWrapper() {
  const navigate = useNavigate();
  const accessToken = localStorage.getItem('accessToken') || '';
  
  if (!accessToken) {
    navigate('/');
    return null;
  }
  
  return <BankDashboard onNavigate={(view) => {}} accessToken={accessToken} />;
}

export const WEMANAGE_ROUTES = [
  {
    path: '/',
    element: <LandingPageWrapper />
  },
  {
    path: '/role-selection',
    element: <RoleSelectionWrapper />
  },
  {
    path: '/sme-onboarding',
    element: <SMEOnboardingWrapper />
  },
  {
    path: '/bank-auth',
    element: <BankAuthWrapper />
  },
  {
    path: '/sme-dashboard',
    element: <SMEDashboardWrapper />
  },
  {
    path: '/bank-dashboard',
    element: <BankDashboardWrapper />
  }
];
