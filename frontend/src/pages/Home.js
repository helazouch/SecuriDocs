import React from 'react';
import { Link } from 'react-router-dom';
import { useWallet } from '../context/WalletContext';

const Home = () => {
  const { account, isSepolia, switchToSepolia } = useWallet();

  return (
    <div className="container">
      <div className="card">
        <h2>Welcome to DocReviewChain</h2>
        <p style={{ marginBottom: '20px', lineHeight: '1.6', color: '#666' }}>
          DocReviewChain is a decentralized application that provides tamper-proof document 
          verification and transparent review tracking on the Ethereum blockchain.
        </p>
        
        {!isSepolia && account && (
          <div className="error">
            <strong>Wrong Network!</strong> Please switch to Sepolia testnet.
            <button 
              onClick={switchToSepolia} 
              className="btn btn-primary"
              style={{ marginLeft: '10px' }}
            >
              Switch to Sepolia
            </button>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginTop: '30px' }}>
          <div className="card" style={{ background: '#f9f9ff' }}>
            <h3>📤 Upload Documents</h3>
            <p style={{ color: '#666', marginBottom: '15px' }}>
              Upload your documents and create immutable proof-of-existence on the blockchain.
            </p>
            <Link to="/upload" className="btn btn-primary">
              Upload Now
            </Link>
          </div>

          <div className="card" style={{ background: '#f9fff9' }}>
            <h3>📋 Browse Documents</h3>
            <p style={{ color: '#666', marginBottom: '15px' }}>
              View all registered documents and their verification history.
            </p>
            <Link to="/documents" className="btn btn-primary">
              View Documents
            </Link>
          </div>

          <div className="card" style={{ background: '#fff9f9' }}>
            <h3>✅ Review Documents</h3>
            <p style={{ color: '#666', marginBottom: '15px' }}>
              Participate in document reviews and add your trusted feedback.
            </p>
            <Link to="/documents" className="btn btn-primary">
              Start Reviewing
            </Link>
          </div>
        </div>
      </div>

      <div className="card">
        <h2>How It Works</h2>
        <div style={{ display: 'grid', gap: '20px', marginTop: '20px' }}>
          <div style={{ display: 'flex', gap: '15px', alignItems: 'start' }}>
            <div style={{ background: '#667eea', color: 'white', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0 }}>
              1
            </div>
            <div>
              <h3>Upload Document</h3>
              <p style={{ color: '#666' }}>
                Select a file from your computer. The app computes a SHA-256 hash locally (your file never leaves your device).
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '15px', alignItems: 'start' }}>
            <div style={{ background: '#667eea', color: 'white', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0 }}>
              2
            </div>
            <div>
              <h3>Register on Blockchain</h3>
              <p style={{ color: '#666' }}>
                The document hash, title, and timestamp are stored immutably on the Ethereum blockchain, creating proof-of-existence.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '15px', alignItems: 'start' }}>
            <div style={{ background: '#667eea', color: 'white', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0 }}>
              3
            </div>
            <div>
              <h3>Public Review</h3>
              <p style={{ color: '#666' }}>
                Anyone can review documents by marking them as approved or rejected with comments. All reviews are transparent and permanent.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '15px', alignItems: 'start' }}>
            <div style={{ background: '#667eea', color: 'white', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0 }}>
              4
            </div>
            <div>
              <h3>Verify Anytime</h3>
              <p style={{ color: '#666' }}>
                Access your documents from any device. The blockchain ensures your proof-of-existence can never be altered or deleted.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <h2>Key Features</h2>
        <ul style={{ lineHeight: '2', color: '#666', paddingLeft: '20px' }}>
          <li>🔒 <strong>Tamper-proof verification</strong> - Immutable blockchain storage</li>
          <li>👁️ <strong>Transparent review history</strong> - All reviews are public and permanent</li>
          <li>📝 <strong>Proof of authorship</strong> - Timestamped ownership records</li>
          <li>🌐 <strong>Multi-device access</strong> - Access from anywhere with MetaMask</li>
          <li>🔐 <strong>Privacy-preserving</strong> - Only document hashes are stored, not the actual files</li>
        </ul>
      </div>
    </div>
  );
};

export default Home;
