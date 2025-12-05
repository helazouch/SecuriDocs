import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { WalletProvider, useWallet } from './context/WalletContext';
import Header from './components/Header';
import ConnectWallet from './components/ConnectWallet';
import Home from './pages/Home';
import UploadDocument from './pages/UploadDocument';
import DocumentsList from './pages/DocumentsList';
import DocumentDetails from './pages/DocumentDetails';

const ProtectedRoute = ({ children }) => {
  const { isConnected } = useWallet();
  return isConnected ? children : <ConnectWallet />;
};

const AppRoutes = () => {
  const { isConnected } = useWallet();

  return (
    <>
      {isConnected && <Header />}
      <Routes>
        <Route path="/" element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        } />
        <Route path="/upload" element={
          <ProtectedRoute>
            <UploadDocument />
          </ProtectedRoute>
        } />
        <Route path="/documents" element={
          <ProtectedRoute>
            <DocumentsList />
          </ProtectedRoute>
        } />
        <Route path="/document/:id" element={
          <ProtectedRoute>
            <DocumentDetails />
          </ProtectedRoute>
        } />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
};

function App() {
  return (
    <WalletProvider>
      <Router>
        <div className="App">
          <AppRoutes />
        </div>
      </Router>
    </WalletProvider>
  );
}

export default App;
