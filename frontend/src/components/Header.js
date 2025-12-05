import React from 'react';
import { Link } from 'react-router-dom';
import { useWallet } from '../context/WalletContext';
import { formatAddress } from '../utils/helpers';

const Header = () => {
  const { account, disconnect, chainId, isSepolia } = useWallet();

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <h1>🔗 DocReviewChain</h1>
        </div>
        
        <nav className="nav">
          <Link to="/">Home</Link>
          <Link to="/upload">Upload Document</Link>
          <Link to="/documents">Documents</Link>
          
          {account && (
            <div className="wallet-info">
              <div className="wallet-address">
                {formatAddress(account)}
              </div>
              {!isSepolia && (
                <span className="error" style={{ padding: '4px 8px', fontSize: '12px' }}>
                  Wrong Network
                </span>
              )}
              <button onClick={disconnect} className="btn btn-danger">
                Logout
              </button>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
