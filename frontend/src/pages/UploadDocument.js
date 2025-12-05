import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWallet } from '../context/WalletContext';
import { getContract } from '../utils/contract';
import { computeSHA256 } from '../utils/helpers';

const UploadDocument = () => {
  const { signer, isSepolia } = useWallet();
  const navigate = useNavigate();
  
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState('');
  const [documentHash, setDocumentHash] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [txHash, setTxHash] = useState(null);

  const handleFileChange = async (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setError(null);
      setSuccess(null);
      
      try {
        // Compute SHA-256 hash locally
        const hash = await computeSHA256(selectedFile);
        setDocumentHash(hash);
      } catch (err) {
        setError('Failed to compute file hash: ' + err.message);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!file || !title || !documentHash) {
      setError('Please select a file and enter a title');
      return;
    }

    if (!isSepolia) {
      setError('Please switch to Sepolia testnet');
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);
    setTxHash(null);

    try {
      const contract = getContract(signer);
      
      // Check if hash already exists
      const hashExists = await contract.checkHashExists(documentHash);
      if (hashExists) {
        setError('This document hash already exists in the system');
        setLoading(false);
        return;
      }

      // Upload document to blockchain
      const tx = await contract.uploadDocument(documentHash, title);
      setTxHash(tx.hash);
      
      // Wait for transaction confirmation
      const receipt = await tx.wait();
      
      // Get the document ID from the event
      const event = receipt.logs.find(log => {
        try {
          const parsedLog = contract.interface.parseLog(log);
          return parsedLog.name === 'DocumentUploaded';
        } catch {
          return false;
        }
      });

      if (event) {
        const parsedEvent = contract.interface.parseLog(event);
        const documentId = parsedEvent.args.documentId;
        
        setSuccess(`Document uploaded successfully! Document ID: ${documentId.toString()}`);
        
        // Reset form
        setTimeout(() => {
          navigate(`/document/${documentId.toString()}`);
        }, 2000);
      } else {
        setSuccess('Document uploaded successfully!');
      }
      
      setFile(null);
      setTitle('');
      setDocumentHash('');
      
    } catch (err) {
      console.error('Upload error:', err);
      setError(err.message || 'Failed to upload document');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>📤 Upload Document</h2>
        <p style={{ color: '#666', marginBottom: '20px' }}>
          Upload a document to create an immutable proof-of-existence on the blockchain.
          Your file is hashed locally and never leaves your device.
        </p>

        {error && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}
        {txHash && (
          <div className="info">
            Transaction Hash: 
            <a 
              href={`https://sepolia.etherscan.io/tx/${txHash}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ marginLeft: '5px', color: '#1e40af', textDecoration: 'underline' }}
            >
              {txHash.substring(0, 10)}...{txHash.substring(txHash.length - 8)}
            </a>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Document Title *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter document title"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label>Select File *</label>
            <div className="file-upload-area">
              <input
                type="file"
                onChange={handleFileChange}
                required
                disabled={loading}
              />
              <p style={{ marginTop: '10px', color: '#666', fontSize: '14px' }}>
                Click to select a file or drag and drop
              </p>
            </div>
            
            {file && (
              <div className="file-info">
                <strong>Selected File:</strong> {file.name} ({(file.size / 1024).toFixed(2)} KB)
              </div>
            )}
          </div>

          {documentHash && (
            <div className="form-group">
              <label>Document Hash (SHA-256)</label>
              <div className="document-hash" style={{ background: '#f0f0f0' }}>
                {documentHash}
              </div>
              <p style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
                This hash will be stored on the blockchain
              </p>
            </div>
          )}

          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={loading || !file || !title || !isSepolia}
          >
            {loading ? 'Uploading to Blockchain...' : 'Upload Document'}
          </button>
        </form>

        <div style={{ marginTop: '30px', padding: '15px', background: '#f9f9ff', borderRadius: '8px' }}>
          <h3 style={{ fontSize: '16px', marginBottom: '10px' }}>ℹ️ How it works</h3>
          <ul style={{ fontSize: '14px', color: '#666', lineHeight: '1.8', paddingLeft: '20px' }}>
            <li>Your file is processed locally in your browser</li>
            <li>A SHA-256 hash is computed (the file never leaves your device)</li>
            <li>Only the hash, title, and timestamp are stored on the blockchain</li>
            <li>This creates an immutable proof that you owned this document at this time</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default UploadDocument;
