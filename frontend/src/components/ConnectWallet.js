import React from 'react';
import { useWallet } from '../context/WalletContext';

const ConnectWallet = () => {
  const { connectWallet, isConnecting, error } = useWallet();

  return (
    <div className="connect-wallet-container">
      <div className="connect-wallet-card">
        <h1>Welcome to DocReviewChain</h1>
        <p>
          A decentralized document proof-of-existence and review system built on Ethereum.
          Connect your MetaMask wallet to get started.
        </p>
        
        {error && <div className="error">{error}</div>}
        
        <button 
          onClick={connectWallet} 
          className="btn btn-primary"
          disabled={isConnecting}
        >
          {isConnecting ? 'Connecting...' : 'Connect MetaMask Wallet'}
        </button>
        
        <div style={{ marginTop: '30px', fontSize: '14px', color: '#666' }}>
          <p>Don't have MetaMask?</p>
          <a 
            href="https://metamask.io/download/" 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ color: '#667eea', textDecoration: 'underline' }}
          >
            Download MetaMask
          </a>
        </div>
      </div>
    </div>
  );
};

export default ConnectWallet;
