import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useWallet } from '../context/WalletContext';
import { getContract } from '../utils/contract';
import { formatAddress, formatDate } from '../utils/helpers';

const DocumentsList = () => {
  const { signer, provider, isSepolia } = useWallet();
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all'); // 'all', 'my-docs'

  useEffect(() => {
    if (signer || provider) {
      loadDocuments();
    }
  }, [signer, provider, filter]);

  const loadDocuments = async () => {
    setLoading(true);
    setError(null);

    try {
      const contract = signer ? getContract(signer) : getContract(provider);
      const totalDocs = await contract.getTotalDocuments();
      
      if (totalDocs === 0n) {
        setDocuments([]);
        setLoading(false);
        return;
      }

      // Load all documents (with pagination support for large datasets)
      const docsArray = [];
      const batchSize = 50;
      let offset = 0;
      
      while (offset < Number(totalDocs)) {
        const batch = await contract.getAllDocuments(offset, batchSize);
        docsArray.push(...batch);
        offset += batchSize;
      }

      // Filter documents if needed
      let filteredDocs = docsArray;
      if (filter === 'my-docs' && signer) {
        const address = await signer.getAddress();
        filteredDocs = docsArray.filter(doc => 
          doc.owner.toLowerCase() === address.toLowerCase()
        );
      }

      // Sort by timestamp (newest first)
      filteredDocs.sort((a, b) => Number(b.timestamp) - Number(a.timestamp));
      
      setDocuments(filteredDocs);
    } catch (err) {
      console.error('Error loading documents:', err);
      setError('Failed to load documents: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading documents...</div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2>📋 Documents</h2>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              className={`btn ${filter === 'all' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setFilter('all')}
            >
              All Documents
            </button>
            <button
              className={`btn ${filter === 'my-docs' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setFilter('my-docs')}
            >
              My Documents
            </button>
          </div>
        </div>

        {error && <div className="error">{error}</div>}

        {!isSepolia && (
          <div className="error">
            Please switch to Sepolia testnet to view documents
          </div>
        )}

        {documents.length === 0 ? (
          <div className="empty-state">
            <h3>No documents found</h3>
            <p>
              {filter === 'my-docs' 
                ? 'You haven\'t uploaded any documents yet.' 
                : 'No documents have been uploaded yet.'}
            </p>
            <Link to="/upload" className="btn btn-primary" style={{ marginTop: '20px' }}>
              Upload Your First Document
            </Link>
          </div>
        ) : (
          <>
            <div className="info" style={{ marginBottom: '20px' }}>
              Found {documents.length} document{documents.length !== 1 ? 's' : ''}
            </div>

            <div className="documents-grid">
              {documents.map((doc) => (
                <Link 
                  to={`/document/${doc.id.toString()}`} 
                  key={doc.id.toString()}
                  style={{ textDecoration: 'none' }}
                >
                  <div className="document-card">
                    <h3>{doc.title}</h3>
                    
                    <div className="document-info">
                      <strong>ID:</strong> #{doc.id.toString()}
                    </div>
                    
                    <div className="document-info">
                      <strong>Owner:</strong> {formatAddress(doc.owner)}
                    </div>
                    
                    <div className="document-hash">
                      {doc.docHash}
                    </div>
                    
                    <div className="document-info">
                      <strong>Uploaded:</strong> {formatDate(doc.timestamp)}
                    </div>
                    
                    <div className="document-info">
                      <strong>Reviews:</strong> {doc.reviewCount.toString()}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default DocumentsList;
