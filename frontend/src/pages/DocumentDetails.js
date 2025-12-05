import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useWallet } from '../context/WalletContext';
import { getContract } from '../utils/contract';
import { formatAddress, formatDate } from '../utils/helpers';

const DocumentDetails = () => {
  const { id } = useParams();
  const { signer, account, isSepolia } = useWallet();
  
  const [document, setDocument] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Review form state
  const [isApproved, setIsApproved] = useState(true);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [reviewSuccess, setReviewSuccess] = useState(null);
  const [reviewError, setReviewError] = useState(null);

  useEffect(() => {
    if (signer) {
      loadDocument();
    }
  }, [id, signer]);

  const loadDocument = async () => {
    setLoading(true);
    setError(null);

    try {
      const contract = getContract(signer);
      
      // Load document details
      const doc = await contract.getDocument(id);
      setDocument(doc);
      
      // Load review history
      const reviewHistory = await contract.getReviewHistory(id);
      setReviews(reviewHistory);
      
    } catch (err) {
      console.error('Error loading document:', err);
      setError('Failed to load document: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    
    if (!comment.trim()) {
      setReviewError('Please enter a comment');
      return;
    }

    if (!isSepolia) {
      setReviewError('Please switch to Sepolia testnet');
      return;
    }

    // Check if user is the owner
    if (document.owner.toLowerCase() === account.toLowerCase()) {
      setReviewError('You cannot review your own document');
      return;
    }

    setSubmitting(true);
    setReviewError(null);
    setReviewSuccess(null);

    try {
      const contract = getContract(signer);
      const tx = await contract.reviewDocument(id, isApproved, comment);
      
      await tx.wait();
      
      setReviewSuccess('Review submitted successfully!');
      setComment('');
      
      // Reload document and reviews
      setTimeout(() => {
        loadDocument();
        setReviewSuccess(null);
      }, 2000);
      
    } catch (err) {
      console.error('Review error:', err);
      setReviewError(err.message || 'Failed to submit review');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading document...</div>
      </div>
    );
  }

  if (error || !document) {
    return (
      <div className="container">
        <div className="card">
          <div className="error">{error || 'Document not found'}</div>
          <Link to="/documents" className="btn btn-primary" style={{ marginTop: '20px' }}>
            Back to Documents
          </Link>
        </div>
      </div>
    );
  }

  const isOwner = document.owner.toLowerCase() === account?.toLowerCase();
  const approvedCount = reviews.filter(r => r.isApproved).length;
  const rejectedCount = reviews.filter(r => !r.isApproved).length;

  return (
    <div className="container">
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2>📄 Document Details</h2>
          <Link to="/documents" className="btn btn-secondary">
            Back to List
          </Link>
        </div>

        <div style={{ marginBottom: '30px' }}>
          <h3 style={{ fontSize: '24px', marginBottom: '15px' }}>{document.title}</h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '10px 20px', marginBottom: '20px' }}>
            <strong>Document ID:</strong>
            <span>#{document.id.toString()}</span>
            
            <strong>Owner:</strong>
            <span>
              {formatAddress(document.owner)}
              {isOwner && <span style={{ marginLeft: '10px', color: '#667eea', fontWeight: 'bold' }}>(You)</span>}
            </span>
            
            <strong>Uploaded:</strong>
            <span>{formatDate(document.timestamp)}</span>
            
            <strong>Total Reviews:</strong>
            <span>
              {document.reviewCount.toString()} 
              ({approvedCount} approved, {rejectedCount} rejected)
            </span>
          </div>

          <div>
            <strong>Document Hash (SHA-256):</strong>
            <div className="document-hash" style={{ marginTop: '10px' }}>
              {document.docHash}
            </div>
            <a
              href={`https://sepolia.etherscan.io/tx/${document.docHash}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontSize: '12px', color: '#667eea', textDecoration: 'underline' }}
            >
              View on Etherscan
            </a>
          </div>
        </div>

        {/* Submit Review Form */}
        {!isOwner && (
          <div style={{ marginBottom: '30px', padding: '20px', background: '#f9f9ff', borderRadius: '8px' }}>
            <h3>✍️ Submit a Review</h3>
            
            {reviewError && <div className="error">{reviewError}</div>}
            {reviewSuccess && <div className="success">{reviewSuccess}</div>}

            <form onSubmit={handleSubmitReview}>
              <div className="form-group">
                <label>Your Decision *</label>
                <div className="radio-group">
                  <label>
                    <input
                      type="radio"
                      value="approved"
                      checked={isApproved}
                      onChange={() => setIsApproved(true)}
                      disabled={submitting}
                    />
                    ✅ Approve
                  </label>
                  <label>
                    <input
                      type="radio"
                      value="rejected"
                      checked={!isApproved}
                      onChange={() => setIsApproved(false)}
                      disabled={submitting}
                    />
                    ❌ Reject
                  </label>
                </div>
              </div>

              <div className="form-group">
                <label>Comment *</label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Enter your review comment..."
                  required
                  disabled={submitting}
                />
              </div>

              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={submitting || !isSepolia}
              >
                {submitting ? 'Submitting Review...' : 'Submit Review'}
              </button>
            </form>
          </div>
        )}

        {isOwner && (
          <div className="info" style={{ marginBottom: '30px' }}>
            You are the owner of this document and cannot review it.
          </div>
        )}

        {/* Review History */}
        <div className="reviews-section">
          <h3>📝 Review History ({reviews.length})</h3>
          
          {reviews.length === 0 ? (
            <div className="empty-state" style={{ padding: '40px' }}>
              <p>No reviews yet. Be the first to review this document!</p>
            </div>
          ) : (
            <div style={{ marginTop: '20px' }}>
              {reviews.map((review, index) => (
                <div 
                  key={index} 
                  className={`review-item ${review.isApproved ? 'approved' : 'rejected'}`}
                >
                  <div className="review-header">
                    <div>
                      <div className="reviewer-address">
                        {formatAddress(review.reviewer)}
                        {review.reviewer.toLowerCase() === account?.toLowerCase() && 
                          <span style={{ marginLeft: '8px', fontWeight: 'bold' }}>(You)</span>
                        }
                      </div>
                    </div>
                    <span className={`review-status ${review.isApproved ? 'approved' : 'rejected'}`}>
                      {review.isApproved ? '✅ Approved' : '❌ Rejected'}
                    </span>
                  </div>
                  
                  <div className="review-comment">
                    {review.comment}
                  </div>
                  
                  <div className="review-timestamp">
                    {formatDate(review.timestamp)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DocumentDetails;
