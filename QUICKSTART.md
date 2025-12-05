# DocReviewChain - Quick Start Guide

## 🚀 Quick Start (5 Minutes)

### 1. Install Dependencies

```powershell
npm install
cd frontend
npm install
cd ..
```

### 2. Configure Environment

```powershell
copy .env.example .env
# Edit .env with your keys
```

### 3. Deploy Contract

```powershell
npm run compile
npm run deploy:sepolia
npm run verify:sepolia
```

### 4. Start Frontend

```powershell
cd frontend
npm start
```

### 5. Connect & Use

- Open http://localhost:3000
- Connect MetaMask (Sepolia network)
- Upload documents and review!

## 📚 Full Documentation

- [README.md](README.md) - Complete guide
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) - Detailed deployment
- [docs/architecture.md](docs/architecture.md) - System architecture
- [docs/uml-usecase.md](docs/uml-usecase.md) - Use cases
- [docs/uml-sequence.md](docs/uml-sequence.md) - Sequence diagrams
- [docs/user-roles.md](docs/user-roles.md) - User roles

## 🔑 Required Keys

1. Alchemy/Infura API key: https://dashboard.alchemy.com/
2. Etherscan API key: https://etherscan.io/myapikey
3. MetaMask private key: Export from MetaMask
4. Sepolia test ETH: https://sepoliafaucet.com/

## 📞 Need Help?

Check [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for troubleshooting!
