# 🔗 DocReviewChain

A decentralized application (DApp) for secure document proof-of-existence and transparent review tracking on Ethereum.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Architecture](#architecture)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Deployment](#deployment)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Smart Contract](#smart-contract)
- [Frontend](#frontend)
- [Testing](#testing)
- [Security](#security)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Overview

DocReviewChain is a blockchain-based document management system that provides:

- **Tamper-proof verification**: Immutable document registration on Ethereum
- **Transparent review history**: Public, permanent review records
- **Proof of authorship**: Timestamped ownership records
- **Multi-device access**: Access from anywhere with MetaMask
- **Privacy-preserving**: Only document hashes stored on-chain

### How It Works

1. **Upload Document**: User selects a file, app computes SHA-256 hash locally
2. **Register on Blockchain**: Hash + metadata stored immutably on Sepolia
3. **Public Review**: Anyone can approve/reject with comments
4. **Verify Anytime**: Permanent proof-of-existence accessible from any device

## ✨ Features

### Smart Contract Features

- Document registration with hash verification
- Duplicate hash prevention
- Public review system with approval/rejection
- Complete review history tracking
- Owner-based document queries
- Gas-optimized operations

### Frontend Features

- MetaMask wallet integration
- Wallet connect/disconnect (logout)
- Local SHA-256 file hashing
- Document upload interface
- Document browsing with filters
- Review submission system
- Responsive design
- Network detection (Sepolia)

## 🏗️ Architecture

```
┌─────────────┐
│   Browser   │
│  (React)    │
└──────┬──────┘
       │
       │ Ethers.js v6
       ▼
┌─────────────┐
│  MetaMask   │
│   Wallet    │
└──────┬──────┘
       │
       │ JSON-RPC
       ▼
┌─────────────┐
│  Ethereum   │
│   Sepolia   │
│  Testnet    │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│   Smart     │
│  Contract   │
│DocReviewChain│
└─────────────┘
```

For detailed architecture diagrams, see [docs/architecture.md](docs/architecture.md).

## 📦 Prerequisites

### Required Software

- **Node.js** >= 16.0.0
- **npm** >= 8.0.0
- **MetaMask** browser extension
- **Git**

### Required Accounts

- **Alchemy** or **Infura** account (for RPC endpoint)
- **Etherscan** account (for contract verification)
- **Sepolia testnet ETH** (from faucet)

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/docreviewchain.git
cd docreviewchain
```

### 2. Install Smart Contract Dependencies

```bash
npm install
```

### 3. Install Frontend Dependencies

```bash
cd frontend
npm install
cd ..
```

## ⚙️ Configuration

### 1. Create Environment File

```bash
cp .env.example .env
```

### 2. Configure Environment Variables

Edit `.env` with your credentials:

```env
# Sepolia RPC URL
SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR-ALCHEMY-API-KEY

# Deployer private key (without 0x prefix)
PRIVATE_KEY=your_private_key_here

# Etherscan API key
ETHERSCAN_API_KEY=your_etherscan_api_key
```

### 3. Get Sepolia Test ETH

Get free Sepolia ETH from these faucets:

- [Alchemy Sepolia Faucet](https://sepoliafaucet.com/)
- [Infura Sepolia Faucet](https://www.infura.io/faucet/sepolia)
- [Chainlink Faucet](https://faucets.chain.link/sepolia)

## 🚢 Deployment

### 1. Compile Smart Contract

```bash
npm run compile
```

### 2. Deploy to Sepolia

```bash
npm run deploy:sepolia
```

This will:

- Deploy the contract to Sepolia
- Save deployment info to `deployments/sepolia.json`
- Copy contract ABI to `frontend/src/contracts/`
- Display contract address and transaction hash

### 3. Verify Contract on Etherscan

```bash
npm run verify:sepolia
```

### 4. Update Frontend Configuration

The deployment script automatically updates the frontend configuration, but you can verify:

```json
// frontend/src/contracts/DocReviewChain.json
{
  "address": "0x...",
  "abi": [...],
  "network": "sepolia",
  "chainId": "11155111"
}
```

### 5. Start Frontend

```bash
cd frontend
npm start
```

The app will open at `http://localhost:3000`

## 📖 Usage

### For Document Owners

1. **Connect Wallet**

   - Click "Connect MetaMask Wallet"
   - Approve connection in MetaMask
   - Ensure you're on Sepolia network

2. **Upload Document**

   - Navigate to "Upload Document"
   - Enter document title
   - Select file (any format)
   - Review computed SHA-256 hash
   - Click "Upload Document"
   - Confirm transaction in MetaMask

3. **View Your Documents**
   - Go to "Documents" page
   - Click "My Documents" filter
   - View all your registered documents

### For Reviewers

1. **Browse Documents**

   - Navigate to "Documents" page
   - View all registered documents

2. **Review Document**

   - Click on any document
   - Read document details
   - Submit review (Approve/Reject)
   - Add comment
   - Confirm transaction

3. **View Review History**
   - All reviews are displayed on document details page
   - Reviews are timestamped and immutable

### Wallet Management

- **Logout**: Click "Logout" button in header
- **Switch Accounts**: Logout and reconnect with different MetaMask account
- **Switch Networks**: App will prompt if not on Sepolia

## 📁 Project Structure

```
docreviewchain/
├── smart-contract/
│   └── DocReviewChain.sol         # Main smart contract
├── scripts/
│   ├── deploy.js                   # Deployment script
│   └── verify.js                   # Verification script
├── frontend/
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── components/
│       │   ├── Header.js           # Navigation header
│       │   └── ConnectWallet.js    # Wallet connection
│       ├── pages/
│       │   ├── Home.js             # Landing page
│       │   ├── UploadDocument.js   # Upload interface
│       │   ├── DocumentsList.js    # Browse documents
│       │   └── DocumentDetails.js  # Document + reviews
│       ├── context/
│       │   └── WalletContext.js    # Wallet state management
│       ├── utils/
│       │   ├── contract.js         # Contract helpers
│       │   └── helpers.js          # Utility functions
│       ├── contracts/
│       │   └── DocReviewChain.json # Contract ABI + address
│       ├── App.js                  # Main app component
│       ├── index.js                # Entry point
│       └── index.css               # Global styles
├── docs/
│   ├── architecture.md             # System architecture
│   ├── uml-usecase.md             # Use case diagrams
│   ├── uml-sequence.md            # Sequence diagrams
│   └── user-roles.md              # User role documentation
├── deployments/                    # Deployment records
├── hardhat.config.js              # Hardhat configuration
├── package.json                    # Project dependencies
├── .env.example                    # Environment template
├── .gitignore
└── README.md
```

## 🔐 Smart Contract

### Contract Address

See `deployments/sepolia.json` after deployment

### Main Functions

```solidity
// Upload a document
function uploadDocument(bytes32 docHash, string title)
    returns (uint256 documentId)

// Get document details
function getDocument(uint256 documentId)
    returns (Document memory)

// Submit a review
function reviewDocument(uint256 documentId, bool isApproved, string comment)

// Get review history
function getReviewHistory(uint256 documentId)
    returns (Review[] memory)

// Get all documents (paginated)
function getAllDocuments(uint256 offset, uint256 limit)
    returns (Document[] memory)

// Get total document count
function getTotalDocuments()
    returns (uint256)

// Check if hash exists
function checkHashExists(bytes32 docHash)
    returns (bool)

// Get documents by owner
function getDocumentsByOwner(address owner)
    returns (uint256[] memory)
```

### Events

```solidity
event DocumentUploaded(
    uint256 indexed documentId,
    address indexed owner,
    bytes32 indexed docHash,
    string title,
    uint256 timestamp
)

event DocumentReviewed(
    uint256 indexed documentId,
    address indexed reviewer,
    bool isApproved,
    string comment,
    uint256 timestamp
)
```

## 💻 Frontend

### Technology Stack

- **React** 18.2
- **Ethers.js** v6
- **React Router** v6
- **Web Crypto API** (SHA-256 hashing)

### Key Components

- **WalletContext**: Manages wallet connection state
- **Header**: Navigation and wallet display
- **ConnectWallet**: Initial wallet connection
- **UploadDocument**: File upload and hashing
- **DocumentsList**: Browse all documents
- **DocumentDetails**: View document and submit reviews

### Styling

All styles are in `frontend/src/index.css` with a modern, responsive design.

## 🧪 Testing

### Test Smart Contract Locally

```bash
# Start local Hardhat node
npm run node

# In another terminal, deploy to local network
npm run deploy:local
```

### Test Frontend with Local Node

1. Update `frontend/src/contracts/DocReviewChain.json` with local contract address
2. Configure MetaMask to connect to `http://localhost:8545`
3. Import test account from Hardhat
4. Start frontend: `cd frontend && npm start`

### Manual Testing Checklist

- [ ] Connect wallet with MetaMask
- [ ] Upload document and verify transaction
- [ ] View document in list
- [ ] Open document details
- [ ] Submit review (from different account)
- [ ] Verify review appears in history
- [ ] Test logout and reconnect
- [ ] Test network switching

## 🔒 Security

### Smart Contract Security

- ✅ No reentrancy vulnerabilities
- ✅ Input validation on all functions
- ✅ Event emission for all state changes
- ✅ Access control (owners can't review own docs)
- ✅ Duplicate hash prevention
- ✅ Gas optimization

### Frontend Security

- ✅ Local file hashing (files never leave device)
- ✅ MetaMask signature validation
- ✅ Network verification
- ✅ Transaction confirmation
- ✅ Error handling

### Best Practices

- Never commit private keys
- Use `.env` for sensitive data
- Verify contract on Etherscan
- Test on testnet before mainnet
- Keep dependencies updated

## 🛠️ Development

### Available Scripts

```bash
# Smart contract
npm run compile        # Compile contracts
npm run deploy:local   # Deploy to local Hardhat network
npm run deploy:sepolia # Deploy to Sepolia testnet
npm run verify:sepolia # Verify on Etherscan
npm run clean          # Clean artifacts
npm run node           # Start local Hardhat node

# Frontend
cd frontend
npm start              # Start development server
npm run build          # Build for production
npm test               # Run tests
```

### Adding New Features

1. Update smart contract in `smart-contract/DocReviewChain.sol`
2. Recompile: `npm run compile`
3. Redeploy: `npm run deploy:sepolia`
4. Update frontend contract ABI
5. Add/modify React components
6. Test thoroughly

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🔗 Resources

### Documentation

- [Ethereum Development](https://ethereum.org/developers)
- [Hardhat Documentation](https://hardhat.org/docs)
- [Ethers.js Documentation](https://docs.ethers.org/v6/)
- [React Documentation](https://react.dev)
- [MetaMask Documentation](https://docs.metamask.io/)

### Tools

- [Remix IDE](https://remix.ethereum.org/)
- [Sepolia Etherscan](https://sepolia.etherscan.io/)
- [Alchemy Dashboard](https://dashboard.alchemy.com/)
- [Infura Dashboard](https://infura.io/)

### Faucets

- [Alchemy Sepolia Faucet](https://sepoliafaucet.com/)
- [Chainlink Faucet](https://faucets.chain.link/sepolia)

## 📞 Support

For issues, questions, or contributions:

- Open an issue on GitHub
- Contact: [your-email@example.com]
- Documentation: [docs/](docs/)

## 🎉 Acknowledgments

Built with:

- Ethereum & Solidity
- Hardhat
- React
- Ethers.js
- MetaMask

---

**Made with ❤️ for decentralized document management**
