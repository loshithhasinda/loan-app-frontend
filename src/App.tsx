import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import theme from './theme';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import AppLayout from './components/Layout/AppLayout';

// Pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import AreaList from './pages/areas/AreaList';
import RoadList from './pages/roads/RoadList';
import ShopList from './pages/shops/ShopList';
import ShopDetail from './pages/shops/ShopDetail';
import LoanList from './pages/loans/LoanList';
import CreateLoan from './pages/loans/CreateLoan';
import LoanDetail from './pages/loans/LoanDetail';
import RecordPayment from './pages/payments/RecordPayment';
import ReceiptView from './pages/receipts/ReceiptView';
import Reports from './pages/reports/Reports';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
}

function AppRoutes() {
  const { isAuthenticated } = useAuth();
  return (
    <Routes>
      <Route path="/login" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />} />
      <Route
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/areas" element={<AreaList />} />
        <Route path="/roads" element={<RoadList />} />
        <Route path="/shops" element={<ShopList />} />
        <Route path="/shops/:id" element={<ShopDetail />} />
        <Route path="/loans" element={<LoanList />} />
        <Route path="/loans/create" element={<CreateLoan />} />
        <Route path="/loans/:id" element={<LoanDetail />} />
        <Route path="/loans/:id/payment" element={<RecordPayment />} />
        <Route path="/receipts/:paymentId" element={<ReceiptView />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <AuthProvider>
          <AppProvider>
            <AppRoutes />
          </AppProvider>
        </AuthProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
