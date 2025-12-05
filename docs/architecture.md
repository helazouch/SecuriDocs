# DocReviewChain Architecture

## System Overview

DocReviewChain is a three-tier decentralized application built on Ethereum:

1. **Blockchain Layer**: Ethereum Sepolia testnet
2. **Smart Contract Layer**: Solidity contracts for document and review management
3. **Frontend Layer**: React application with MetaMask integration

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                        USER INTERFACE                            │
│                                                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │
│  │   Upload     │  │   Browse     │  │   Review     │         │
│  │  Documents   │  │  Documents   │  │  Documents   │         │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘         │
│         │                  │                  │                  │
└─────────┼──────────────────┼──────────────────┼──────────────────┘
          │                  │                  │
          ▼                  ▼                  ▼
┌─────────────────────────────────────────────────────────────────┐
│                      FRONTEND LAYER                              │
│                                                                  │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │                    React Application                       │ │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐   │ │
│  │  │ WalletContext│  │  Components  │  │    Pages     │   │ │
│  │  │  (MetaMask)  │  │  - Header    │  │  - Home      │   │ │
│  │  │  - Connect   │  │  - Connect   │  │  - Upload    │   │ │
│  │  │  - Logout    │  │              │  │  - Documents │   │ │
│  │  │  - State     │  │              │  │  - Details   │   │ │
│  │  └──────┬───────┘  └──────────────┘  └──────────────┘   │ │
│  │         │                                                 │ │
│  │         │          ┌──────────────┐                      │ │
│  │         └──────────► Ethers.js v6 │                      │ │
│  │                    │ - Provider   │                      │ │
│  │                    │ - Signer     │                      │ │
│  │                    │ - Contract   │                      │ │
│  │                    └──────┬───────┘                      │ │
│  └───────────────────────────┼────────────────────────────────┘ │
└────────────────────────────────┼────────────────────────────────┘
                                 │
                                 │ JSON-RPC
                                 ▼
┌─────────────────────────────────────────────────────────────────┐
│                      WALLET LAYER                                │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │                      MetaMask                              │ │
│  │  - Account Management                                      │ │
│  │  - Transaction Signing                                     │ │
│  │  - Network Management (Sepolia)                           │ │
│  └───────────────────────┬───────────────────────────────────┘ │
└────────────────────────────┼────────────────────────────────────┘
                             │
                             │ eth_sendTransaction
                             │ eth_call
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                   BLOCKCHAIN LAYER                               │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │              Ethereum Sepolia Testnet                      │ │
│  │  - Block Production                                        │ │
│  │  - Transaction Validation                                  │ │
│  │  - State Management                                        │ │
│  └───────────────────────┬───────────────────────────────────┘ │
└────────────────────────────┼────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                   SMART CONTRACT LAYER                           │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │                DocReviewChain Contract                     │ │
│  │                                                            │ │
│  │  State Variables:                                          │ │
│  │  ├─ documentCounter                                        │ │
│  │  ├─ documents (mapping)                                    │ │
│  │  ├─ documentReviews (mapping)                             │ │
│  │  └─ hashExists (mapping)                                   │ │
│  │                                                            │ │
│  │  Functions:                                                │ │
│  │  ├─ uploadDocument()                                       │ │
│  │  ├─ getDocument()                                          │ │
│  │  ├─ reviewDocument()                                       │ │
│  │  ├─ getReviewHistory()                                     │ │
│  │  ├─ getAllDocuments()                                      │ │
│  │  ├─ getTotalDocuments()                                    │ │
│  │  ├─ checkHashExists()                                      │ │
│  │  └─ getDocumentsByOwner()                                  │ │
│  │                                                            │ │
│  │  Events:                                                   │ │
│  │  ├─ DocumentUploaded                                       │ │
│  │  └─ DocumentReviewed                                       │ │
│  └────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

## Component Architecture

### 1. Blockchain Layer

**Technology**: Ethereum Sepolia Testnet

**Responsibilities**:

- Transaction execution and validation
- Block production and consensus
- State storage and retrieval
- Gas fee calculation

**Characteristics**:

- Public, permissionless network
- Proof-of-Stake consensus
- 12-second block time
- Test ETH required for transactions

### 2. Smart Contract Layer

**Technology**: Solidity ^0.8.20

**Contract: DocReviewChain**

**Data Structures**:

```solidity
struct Document {
    uint256 id;
    address owner;
    bytes32 docHash;
    string title;
    uint256 timestamp;
    uint256 reviewCount;
}

struct Review {
    address reviewer;
    bool isApproved;
    string comment;
    uint256 timestamp;
}
```

**Storage Patterns**:

- Sequential document IDs (counter-based)
- Mapping for O(1) document lookup
- Nested mapping for review storage
- Hash existence check mapping

**Gas Optimization**:

- Efficient data types (bytes32 for hashes)
- Minimal storage writes
- Pagination support for large queries
- Event emission instead of storage for logs

### 3. Frontend Layer

**Technology**: React 18.2, Ethers.js v6

**Architecture Pattern**: Component-based with Context API

**Key Components**:

#### WalletContext (State Management)

- Global wallet state
- Connection management
- Network detection
- Account switching
- Logout functionality

#### Pages

- **Home**: Landing page with information
- **UploadDocument**: File upload and hash computation
- **DocumentsList**: Browse and filter documents
- **DocumentDetails**: View document and submit reviews

#### Components

- **Header**: Navigation and wallet display
- **ConnectWallet**: Initial connection screen

**State Flow**:

```
User Action → Component → Context → Ethers.js → MetaMask → Blockchain
                ↓                                            ↓
            UI Update ← Event Listener ← Transaction Receipt
```

## Data Flow

### Document Upload Flow

```
1. User selects file in browser
   └─→ File object passed to FileReader API

2. Browser computes SHA-256 hash locally
   └─→ Web Crypto API (crypto.subtle.digest)
   └─→ Hash never leaves user's device

3. User submits upload form
   └─→ React validates inputs
   └─→ Ethers.js creates transaction
   └─→ MetaMask prompts user for signature

4. Transaction sent to Sepolia
   └─→ Miners/validators process transaction
   └─→ Smart contract executes uploadDocument()
   └─→ State updated on blockchain

5. Transaction confirmed
   └─→ DocumentUploaded event emitted
   └─→ Frontend receives receipt
   └─→ UI updated with document ID
   └─→ User redirected to document details
```

### Review Submission Flow

```
1. User navigates to document details
   └─→ Frontend loads document from contract
   └─→ Frontend loads review history

2. User fills review form
   └─→ Selects approve/reject
   └─→ Enters comment

3. User submits review
   └─→ Frontend validates input
   └─→ Checks user is not document owner
   └─→ Ethers.js creates transaction

4. Transaction processed
   └─→ Smart contract executes reviewDocument()
   └─→ Review added to array
   └─→ DocumentReviewed event emitted

5. Review confirmed
   └─→ Frontend refreshes review list
   └─→ UI displays new review
```

## Security Architecture

### Smart Contract Security

**Access Control**:

- Public upload (anyone can register documents)
- Public review (anyone except owner)
- No admin/privileged roles
- Owner verification in modifiers

**Data Validation**:

```solidity
require(_docHash != bytes32(0), "Invalid document hash");
require(bytes(_title).length > 0, "Title cannot be empty");
require(!hashExists[_docHash], "Document hash already exists");
```

**Reentrancy Protection**:

- No external calls to untrusted contracts
- No ETH transfers
- State changes before events

**Gas Optimization**:

- Minimal storage writes
- Efficient data structures
- View functions for reads
- Pagination for large datasets

### Frontend Security

**Private Key Management**:

- Never handled by application
- Managed entirely by MetaMask
- No server-side key storage

**File Privacy**:

- All hashing done in browser
- Files never uploaded to server
- Only hashes stored on-chain
- Original files remain with user

**Network Validation**:

- Sepolia network check
- Chain ID verification
- Automatic network switch prompts

**Transaction Safety**:

- User confirmation required
- Transaction preview in MetaMask
- Gas estimation
- Error handling and user feedback

## Deployment Architecture

### Development Environment

```
Local Machine
├── Hardhat Node (localhost:8545)
├── Smart Contract (deployed locally)
└── React Dev Server (localhost:3000)
```

### Testing Environment

```
Sepolia Testnet
├── Deployed Contract (verified on Etherscan)
├── Frontend (local or hosted)
└── MetaMask (Sepolia network)
```

### Production Environment

```
Ethereum Mainnet (future)
├── Deployed Contract (verified)
├── Frontend (IPFS/CDN)
└── MetaMask (Mainnet)
```

## Scalability Considerations

### Current Limitations

- All data stored on-chain (expensive at scale)
- Linear scan for owner-based queries
- Unbounded arrays for review history
- No pagination in review display

### Scaling Solutions

1. **Off-chain Storage**: Store document metadata in IPFS, only hash on-chain
2. **Indexing**: Use The Graph protocol for efficient queries
3. **Layer 2**: Deploy to Polygon, Arbitrum, or Optimism for lower fees
4. **Pagination**: Implement pagination for all list views
5. **Caching**: Cache blockchain data in frontend
6. **Events**: Use event logs instead of state queries where possible

## Technology Stack Summary

| Layer              | Technology        | Version | Purpose                |
| ------------------ | ----------------- | ------- | ---------------------- |
| Blockchain         | Ethereum Sepolia  | -       | Decentralized ledger   |
| Smart Contract     | Solidity          | ^0.8.20 | Business logic         |
| Development        | Hardhat           | ^2.19.0 | Contract development   |
| Frontend Framework | React             | 18.2    | User interface         |
| Blockchain Library | Ethers.js         | 6.9     | Blockchain interaction |
| Wallet             | MetaMask          | Latest  | Account management     |
| Routing            | React Router      | 6.20    | Navigation             |
| Hashing            | Web Crypto API    | Native  | SHA-256 computation    |
| Deployment         | Hardhat           | ^2.19.0 | Contract deployment    |
| Verification       | Hardhat Etherscan | Latest  | Contract verification  |

## Monitoring and Maintenance

### Contract Monitoring

- Etherscan for transaction history
- Event logs for document uploads and reviews
- Gas usage tracking

### Frontend Monitoring

- Browser console for errors
- MetaMask connection status
- Network state monitoring

### Maintenance Tasks

- Update dependencies regularly
- Monitor gas prices
- Backup deployment information
- Keep documentation updated
- Test on testnet before mainnet deployment
