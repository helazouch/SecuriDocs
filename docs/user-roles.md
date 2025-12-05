# User Roles and Permissions

## Overview

DocReviewChain implements a flexible role system where users can have multiple roles simultaneously based on their actions. The system is permissionless and does not require pre-registration.

## Role Hierarchy

```
┌─────────────────────────────────────┐
│         Connected User              │
│   (Anyone with MetaMask wallet)     │
└──────────────┬──────────────────────┘
               │
               ├─────────────────┬─────────────────┬──────────────────┐
               │                 │                 │                  │
               ▼                 ▼                 ▼                  ▼
      ┌────────────────┐ ┌──────────────┐ ┌──────────────┐ ┌────────────────┐
      │     Viewer     │ │    Owner     │ │   Reviewer   │ │   Verifier     │
      │   (Default)    │ │ (Uploads docs)│ │(Reviews docs)│ │(Verifies hash) │
      └────────────────┘ └──────────────┘ └──────────────┘ └────────────────┘
```

## Role Definitions

### 1. Connected User (Base Role)

**Description**: Any user who has connected their MetaMask wallet to the application.

**Requirements**:

- MetaMask browser extension installed
- Ethereum address
- Connected to Sepolia network
- No registration or approval needed

**Capabilities**:

- Connect wallet
- Disconnect wallet (logout)
- Switch networks
- View application interface

**Restrictions**:

- Cannot interact with blockchain until connected
- Must have ETH for gas fees to perform transactions

---

### 2. Viewer (Read-Only User)

**Description**: A connected user who only browses documents without uploading or reviewing.

**Requirements**:

- Connected wallet (no ETH required for viewing)

**Capabilities**:

- ✅ Browse all documents
- ✅ View document details
- ✅ View document hashes
- ✅ View owner information
- ✅ View upload timestamps
- ✅ View review history
- ✅ View review statistics
- ✅ Filter documents
- ✅ Search documents (if implemented)

**Restrictions**:

- ❌ Cannot upload documents
- ❌ Cannot submit reviews
- ❌ Cannot modify any data

**Use Cases**:

- Public verification of document existence
- Research and due diligence
- Transparency auditing
- Learning about the system

---

### 3. Document Owner

**Description**: A user who has uploaded one or more documents to the blockchain.

**Requirements**:

- Connected wallet
- Sepolia testnet ETH (for gas fees)

**Capabilities**:

- ✅ All Viewer capabilities
- ✅ Upload documents
- ✅ Compute document hashes locally
- ✅ Register documents on blockchain
- ✅ View own documents
- ✅ Filter "My Documents"
- ✅ Prove ownership via blockchain records

**Restrictions**:

- ❌ Cannot review own documents
- ❌ Cannot modify uploaded documents (immutable)
- ❌ Cannot delete documents (permanent)
- ❌ Cannot transfer ownership

**Responsibilities**:

- Ensure document accuracy before upload
- Maintain original document files
- Pay gas fees for uploads

**Use Cases**:

- Intellectual property protection
- Contract timestamping
- Academic paper registration
- Legal document verification
- Proof of creation

---

### 4. Reviewer

**Description**: A user who submits reviews (approval/rejection) for documents.

**Requirements**:

- Connected wallet
- Sepolia testnet ETH (for gas fees)
- Not the owner of the document being reviewed

**Capabilities**:

- ✅ All Viewer capabilities
- ✅ Submit document reviews
- ✅ Approve documents
- ✅ Reject documents
- ✅ Add review comments
- ✅ View own review history

**Restrictions**:

- ❌ Cannot review own documents
- ❌ Cannot edit submitted reviews (immutable)
- ❌ Cannot delete submitted reviews (permanent)
- ❌ Multiple reviews from same user allowed

**Responsibilities**:

- Conduct thorough document evaluation
- Provide honest feedback
- Write meaningful comments
- Pay gas fees for reviews

**Use Cases**:

- Peer review in academic settings
- Compliance verification
- Quality assurance
- Community validation
- Expert opinion recording

---

### 5. Verifier

**Description**: A user who verifies the existence of documents by checking hashes.

**Requirements**:

- Connected wallet (optional)
- Original document file (to compute hash)

**Capabilities**:

- ✅ Compute SHA-256 hash of local file
- ✅ Check if hash exists in blockchain
- ✅ Verify document registration date
- ✅ Verify document owner
- ✅ Access proof-of-existence records
- ✅ Can work offline (hash computation)

**Restrictions**:

- ❌ Cannot see document contents (only hash)
- ❌ Cannot verify without original file

**Responsibilities**:

- Maintain original documents for verification
- Use correct file (byte-perfect match required)

**Use Cases**:

- Validate document authenticity
- Verify timestamps in disputes
- Prove document existed at specific time
- Check if document was tampered with

---

## Role Matrix

| Capability       | Viewer | Owner | Reviewer | Verifier |
| ---------------- | ------ | ----- | -------- | -------- |
| View Documents   | ✅     | ✅    | ✅       | ✅       |
| View Reviews     | ✅     | ✅    | ✅       | ✅       |
| Upload Documents | ❌     | ✅    | ❌       | ❌       |
| Submit Reviews   | ❌     | ✅\*  | ✅       | ❌       |
| Verify Hash      | ✅     | ✅    | ✅       | ✅       |
| Filter My Docs   | ❌     | ✅    | ❌       | ❌       |

\*Owners can review other users' documents, but not their own.

## Permission System

### Smart Contract Level

```solidity
// No restrictions on upload
function uploadDocument() external {
    // Anyone can upload
}

// Restriction: Not document owner
modifier notOwner(uint256 _documentId) {
    require(documents[_documentId].owner != msg.sender,
            "Owner cannot review their own document");
    _;
}

function reviewDocument() external notOwner(_documentId) {
    // Anyone except owner can review
}

// No restrictions on view
function getDocument() external view {
    // Anyone can view
}
```

### Frontend Level

```javascript
// Check if user is owner
const isOwner = document.owner.toLowerCase() === account?.toLowerCase();

// Conditionally render review form
{
  !isOwner && <ReviewForm />;
}

// Show owner indicator
{
  isOwner && <Badge>You</Badge>;
}
```

## Role Transitions

### Becoming a Document Owner

```
Connected User
      |
      | 1. Navigate to Upload page
      | 2. Select file
      | 3. Enter title
      | 4. Confirm transaction
      ▼
Document Owner
```

### Becoming a Reviewer

```
Connected User
      |
      | 1. Navigate to document (not owned)
      | 2. Click document details
      | 3. Fill review form
      | 4. Submit review
      | 5. Confirm transaction
      ▼
Reviewer
```

## Multi-Role Scenarios

### Scenario 1: Owner + Reviewer

```
User uploads Document A → becomes Owner of A
User reviews Document B → becomes Reviewer of B

Status: Both Owner AND Reviewer (for different documents)
```

### Scenario 2: Owner Cannot Self-Review

```
User uploads Document A
User tries to review Document A
❌ BLOCKED by smart contract

Reason: Conflict of interest prevention
```

### Scenario 3: Multiple Reviews

```
User reviews Document B → Review 1
[Time passes]
User reviews Document B again → Review 2

Status: Both reviews stored permanently
Use Case: Updated opinion, additional findings
```

## Access Control Implementation

### 1. Smart Contract Validation

```solidity
// Check document exists
modifier documentExists(uint256 _documentId) {
    require(_documentId > 0 && _documentId <= documentCounter,
            "Document does not exist");
    _;
}

// Check not owner
modifier notOwner(uint256 _documentId) {
    require(documents[_documentId].owner != msg.sender,
            "Owner cannot review their own document");
    _;
}

// Applied to review function
function reviewDocument(uint256 _documentId, bool _isApproved, string memory _comment)
    external
    documentExists(_documentId)
    notOwner(_documentId)
{
    // Review logic
}
```

### 2. Frontend Validation

```javascript
// WalletContext checks
const { account, isConnected, isSepolia } = useWallet();

// Pre-transaction validation
if (!isConnected) {
  return <ConnectWallet />;
}

if (!isSepolia) {
  return <NetworkWarning />;
}

if (document.owner === account) {
  return <OwnerCannotReview />;
}

// Proceed with transaction
```

### 3. Network-Level Security

```
MetaMask:
- Signs all transactions
- User must approve each action
- Private keys never exposed

Ethereum:
- Validates all transactions
- Executes smart contract code
- Ensures atomic operations
- Prevents double-spending
```

## Special Considerations

### Gas Fee Requirements

| Action          | Gas Required  | Role Needs ETH |
| --------------- | ------------- | -------------- |
| View Documents  | No gas        | ❌ No          |
| Upload Document | ~100,000 gas  | ✅ Yes         |
| Submit Review   | ~80,000 gas   | ✅ Yes         |
| Check Hash      | No gas (view) | ❌ No          |

### Anonymity and Privacy

- **Public Information**: All addresses are public
- **Pseudonymous**: Addresses don't reveal identity
- **Review Transparency**: All reviews are public
- **Document Privacy**: Only hashes stored, not files

### Immutability Implications

- **Cannot Edit**: Reviews and documents are permanent
- **Cannot Delete**: Data persists forever on blockchain
- **Responsibility**: Users must verify before submitting
- **Reputation**: Poor reviews affect perception

## Future Role Enhancements

### Proposed Advanced Roles

1. **Moderator**

   - Flag inappropriate content
   - Verify reviewer credentials
   - Resolve disputes

2. **Expert Reviewer**

   - Verified credentials
   - Higher review weight
   - Specialized categories

3. **Organization**

   - Multi-signature uploads
   - Shared document management
   - Team reviews

4. **Premium User**
   - Priority indexing
   - Advanced analytics
   - API access

### Proposed Permissions

1. **Review Weighting**

   - Reputation-based importance
   - Expert opinions valued higher

2. **Category Specialization**

   - Domain-specific reviewers
   - Technical vs legal reviews

3. **Privacy Options**
   - Private documents (encrypted hashes)
   - Permissioned reviews
   - Anonymous reviews

## Best Practices by Role

### For Owners

1. ✅ Verify document accuracy before upload
2. ✅ Store original files securely
3. ✅ Use descriptive titles
4. ✅ Keep record of document IDs
5. ❌ Don't upload sensitive data (use hashes only)

### For Reviewers

1. ✅ Review thoroughly before submitting
2. ✅ Provide constructive feedback
3. ✅ Be honest and fair
4. ✅ Double-check your decision
5. ❌ Don't submit spam or malicious reviews

### For Verifiers

1. ✅ Use exact original file
2. ✅ Verify hash matches exactly
3. ✅ Check timestamp carefully
4. ✅ Understand hash limitations
5. ❌ Don't trust visual similarity (use hash)

## Conclusion

DocReviewChain's role system is:

- **Permissionless**: No registration required
- **Flexible**: Users can have multiple roles
- **Transparent**: All actions are public
- **Immutable**: All data is permanent
- **Fair**: Equal opportunity for all participants
- **Secure**: Protected by Ethereum blockchain
