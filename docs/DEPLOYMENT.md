# 🚀 DocReviewChain Deployment Guide

Complete step-by-step guide to deploy DocReviewChain to Sepolia testnet.

## Prerequisites Checklist

Before starting, ensure you have:

- [ ] Node.js v16+ installed
- [ ] npm v8+ installed
- [ ] MetaMask browser extension
- [ ] Git (optional, for cloning)

## Phase 1: Get Required Accounts and Keys

### Step 1: Get Alchemy API Key

1. Visit [Alchemy](https://dashboard.alchemy.com/)
2. Sign up for a free account
3. Click "Create App"
4. Fill in:
   - **Name**: DocReviewChain
   - **Chain**: Ethereum
   - **Network**: Sepolia
5. Click "Create App"
6. Click "View Key" and copy the API Key
7. Your RPC URL will be: `https://eth-sepolia.g.alchemy.com/v2/YOUR-API-KEY`

**Alternative: Use Infura**

- Visit [Infura](https://infura.io/)
- Create project, select Sepolia
- Copy the HTTPS endpoint

### Step 2: Get Etherscan API Key

1. Visit [Etherscan](https://etherscan.io/)
2. Sign up for free account
3. Go to [API Keys](https://etherscan.io/myapikey)
4. Click "Add" to create new API key
5. Copy the API key

### Step 3: Export MetaMask Private Key

⚠️ **SECURITY WARNING**: Never share your private key or commit it to Git!

1. Open MetaMask
2. Click three dots (⋮) next to your account
3. Click "Account Details"
4. Click "Export Private Key"
5. Enter your password
6. Copy the private key
7. **Remove the `0x` prefix** (if present)

### Step 4: Get Sepolia Test ETH

You need test ETH to deploy and interact with the contract.

**Recommended Faucets:**

1. **Alchemy Sepolia Faucet**

   - Visit: https://sepoliafaucet.com/
   - Sign in with Alchemy account
   - Enter your wallet address
   - Receive 0.5 ETH per day

2. **Infura Sepolia Faucet**

   - Visit: https://www.infura.io/faucet/sepolia
   - Connect wallet
   - Complete CAPTCHA
   - Receive 0.5 ETH

3. **Chainlink Faucet**
   - Visit: https://faucets.chain.link/sepolia
   - Connect wallet with GitHub or Twitter
   - Receive 0.1 ETH

**Tip**: Use multiple faucets if you need more ETH.

## Phase 2: Project Setup

### Step 1: Clone/Setup Project

```powershell
# If you don't have the project yet, navigate to your directory
cd C:\Users\User\Desktop\IGL4_S1\Blockchain\docreviewchain2

# Verify you're in the right directory
ls
```

### Step 2: Install Smart Contract Dependencies

```powershell
# Install Hardhat and dependencies
npm install

# Verify installation
npx hardhat --version
```

Expected output: `Hardhat version 2.19.0` (or similar)

### Step 3: Configure Environment Variables

```powershell
# Create .env file from example
copy .env.example .env

# Edit .env file
notepad .env
```

**Edit the .env file:**

```env
# Replace with your Alchemy API key
SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR-ALCHEMY-API-KEY

# Replace with your private key (NO 0x prefix!)
PRIVATE_KEY=your_private_key_without_0x_prefix

# Replace with your Etherscan API key
ETHERSCAN_API_KEY=your_etherscan_api_key_here

# Optional
REPORT_GAS=false
```

**Save and close the file.**

### Step 4: Verify Configuration

```powershell
# Check your .env file (don't share output!)
type .env

# Verify your wallet has ETH
# Check balance at: https://sepolia.etherscan.io/address/YOUR-ADDRESS
```

## Phase 3: Smart Contract Deployment

### Step 1: Compile Contract

```powershell
# Compile the smart contract
npm run compile
```

Expected output:

```
Compiled 1 Solidity file successfully
```

**Troubleshooting:**

- If compilation fails, check Solidity version
- Ensure no syntax errors in contract
- Try `npm run clean` then compile again

### Step 2: Deploy to Sepolia

```powershell
# Deploy to Sepolia testnet
npm run deploy:sepolia
```

**Expected Output:**

```
🚀 Starting DocReviewChain deployment to Sepolia...

📝 Deploying contract with account: 0x...
💰 Account balance: 0.5 ETH

⏳ Deploying DocReviewChain contract...
✅ DocReviewChain deployed to: 0x1234...5678
🔗 Transaction hash: 0xabcd...ef01
⛽ Gas used: 1234567

📄 Deployment info saved to: deployments/sepolia.json
📦 Contract ABI saved to frontend

⏳ Waiting for 5 block confirmations...

✅ Deployment complete!

📋 Next steps:
1. Verify contract on Etherscan:
   npx hardhat verify --network sepolia 0x1234...5678
2. View on Sepolia Etherscan:
   https://sepolia.etherscan.io/address/0x1234...5678
3. Update frontend with contract address if needed
```

**Important**: Copy the contract address (0x1234...5678)

**Troubleshooting:**

- **"Insufficient funds"**: Get more Sepolia ETH from faucets
- **"Invalid API key"**: Check your Alchemy/Infura URL
- **"Invalid private key"**: Ensure no 0x prefix, correct format
- **Network error**: Check internet connection, try again

### Step 3: Verify Contract on Etherscan

```powershell
# Verify contract source code
npm run verify:sepolia
```

**Expected Output:**

```
🔍 Starting contract verification on Etherscan...

📝 Contract address: 0x1234...5678
🌐 Network: sepolia

⏳ Verifying contract...
✅ Contract verified successfully!
🔗 View on Etherscan: https://sepolia.etherscan.io/address/0x1234...5678#code
```

**Why verify?**

- Makes contract source code public
- Allows users to read contract directly
- Enables Etherscan interaction
- Increases trust and transparency

**Troubleshooting:**

- **"Already Verified"**: Contract already verified, skip
- **Verification failed**: Wait 1 minute, try again
- **Wrong constructor args**: Re-deploy if needed

### Step 4: Test Contract on Etherscan

1. Visit: `https://sepolia.etherscan.io/address/YOUR-CONTRACT-ADDRESS`
2. Click "Contract" tab
3. Click "Write Contract"
4. Click "Connect to Web3" (MetaMask)
5. Try calling `getTotalDocuments` (should return 0)

## Phase 4: Frontend Setup

### Step 1: Install Frontend Dependencies

```powershell
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Return to root
cd ..
```

### Step 2: Verify Contract Configuration

```powershell
# Check contract address was saved
type frontend\src\contracts\DocReviewChain.json
```

**Should contain:**

```json
{
  "address": "0x1234...5678",
  "abi": [...],
  "network": "sepolia",
  "chainId": "11155111"
}
```

If address is wrong or still placeholder:

1. Edit `frontend/src/contracts/DocReviewChain.json`
2. Replace address with your deployed contract address
3. Save file

### Step 3: Start Frontend

```powershell
# Start development server
cd frontend
npm start
```

**Expected Output:**

```
Compiled successfully!

You can now view docreviewchain-frontend in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.1.x:3000
```

Browser should automatically open to `http://localhost:3000`

## Phase 5: Testing the Application

### Step 1: Connect Wallet

1. Application loads → "Connect Wallet" screen
2. Click "Connect MetaMask Wallet"
3. MetaMask popup appears
4. Select account with Sepolia ETH
5. Click "Connect"
6. Application loads main interface

**Troubleshooting:**

- **MetaMask not installed**: Install from https://metamask.io
- **Wrong network**: App prompts to switch to Sepolia
- **Connection rejected**: Try again, approve in MetaMask

### Step 2: Upload Test Document

1. Click "Upload Document" in navigation
2. Enter title: `Test Document 1`
3. Click "Choose File" and select any file (e.g., text file)
4. Hash automatically computed and displayed
5. Click "Upload Document"
6. MetaMask popup → Review gas fee
7. Click "Confirm"
8. Wait for transaction confirmation (10-30 seconds)
9. Success message appears with Document ID
10. Automatically redirected to document details

**Expected Gas Cost**: ~0.001-0.003 ETH (~$2-6 USD equivalent)

### Step 3: View Documents

1. Click "Documents" in navigation
2. See your uploaded document in grid
3. Document shows:
   - Title
   - Document ID
   - Your address as owner
   - Hash
   - Timestamp
   - 0 reviews

### Step 4: Submit Review (Different Account)

To test reviews, you need a second account:

**Option A: Create New MetaMask Account**

1. Click MetaMask icon
2. Click account icon
3. "Create Account"
4. Name it "Test Reviewer"
5. Get Sepolia ETH for this account from faucets

**Option B: Use Another Device/Browser**

**Steps:**

1. Switch to second account in MetaMask
2. Refresh application
3. Click "Documents"
4. Click on the test document
5. Review form appears (not owner)
6. Select "Approve"
7. Enter comment: `This document looks good`
8. Click "Submit Review"
9. Confirm in MetaMask
10. Wait for confirmation
11. Review appears in history

### Step 5: View Review History

1. Stay on document details page
2. Scroll to "Review History"
3. See your review:
   - Reviewer address
   - Approved badge (green)
   - Comment
   - Timestamp

### Step 6: Test Logout

1. Click "Logout" button in header
2. Application returns to "Connect Wallet" screen
3. Click "Connect MetaMask Wallet"
4. Can select different account
5. Connect again

## Phase 6: Production Deployment (Optional)

### Deploy Frontend to Production

**Option 1: Vercel (Recommended)**

```powershell
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
cd frontend
vercel --prod
```

**Option 2: Netlify**

1. Build frontend: `npm run build`
2. Upload `build` folder to Netlify
3. Configure: Build command: `npm run build`, Publish dir: `build`

**Option 3: GitHub Pages**

```powershell
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts:
"predeploy": "npm run build",
"deploy": "gh-pages -d build"

# Deploy
npm run deploy
```

## Verification Checklist

After deployment, verify everything works:

- [ ] Contract deployed to Sepolia
- [ ] Contract verified on Etherscan
- [ ] Frontend connects to wallet
- [ ] Can upload documents
- [ ] Documents appear in list
- [ ] Can view document details
- [ ] Can submit reviews (from different account)
- [ ] Reviews appear in history
- [ ] Logout/login works
- [ ] Network switching works

## Common Issues and Solutions

### Issue: "Insufficient funds for gas"

**Solution:**

- Get more Sepolia ETH from faucets
- Wait and try again (network congestion)
- Check your wallet has ETH

### Issue: "Transaction underpriced"

**Solution:**

- Increase gas price in MetaMask
- Wait a few minutes, try again
- Clear MetaMask pending transactions

### Issue: "Nonce too low"

**Solution:**

- MetaMask → Settings → Advanced → Reset Account
- Try transaction again

### Issue: Contract not showing in frontend

**Solution:**

1. Check `frontend/src/contracts/DocReviewChain.json`
2. Verify address matches deployed contract
3. Clear browser cache
4. Restart frontend: `npm start`

### Issue: "Cannot read property of undefined"

**Solution:**

- Wait for MetaMask to fully load
- Refresh page
- Reconnect wallet

### Issue: Wrong network detected

**Solution:**

- Open MetaMask
- Click network dropdown
- Select "Sepolia test network"
- Or click "Switch to Sepolia" in app

## Next Steps

### For Development

1. Add tests: Create `test` folder with Hardhat tests
2. Add more features: Search, categories, etc.
3. Improve UI: Add more styling, animations
4. Add analytics: Track usage, popular documents

### For Production (Mainnet)

⚠️ **Warning**: Mainnet deployment costs real money!

1. Get real ETH (not testnet)
2. Update network to `mainnet` in hardhat.config.js
3. Deploy: `npm run deploy:mainnet`
4. Verify contract
5. Update frontend configuration
6. Thorough security audit recommended

## Cost Estimation

### Sepolia (Testnet)

- **Deployment**: FREE (test ETH)
- **Upload**: FREE (test ETH)
- **Review**: FREE (test ETH)

### Mainnet (Production)

- **Deployment**: ~$20-50 (depending on gas)
- **Upload**: ~$2-5 per document
- **Review**: ~$1-3 per review

## Support and Resources

### Documentation

- Project README: `README.md`
- Architecture: `docs/architecture.md`
- Use Cases: `docs/uml-usecase.md`
- Sequences: `docs/uml-sequence.md`
- User Roles: `docs/user-roles.md`

### External Resources

- [Hardhat Docs](https://hardhat.org/docs)
- [Ethers.js Docs](https://docs.ethers.org/v6/)
- [Sepolia Faucets](https://sepoliafaucet.com)
- [Sepolia Explorer](https://sepolia.etherscan.io)

### Troubleshooting

- Check browser console for errors
- Check MetaMask for pending transactions
- View transaction on Etherscan
- Verify contract address is correct

## Backup Important Information

After deployment, save these details:

```
Project: DocReviewChain
Deployment Date: [DATE]
Network: Sepolia Testnet
Contract Address: 0x...
Deployer Address: 0x...
Transaction Hash: 0x...
Etherscan: https://sepolia.etherscan.io/address/0x...
Frontend URL: http://localhost:3000 (or production URL)
```

## Congratulations! 🎉

You have successfully deployed DocReviewChain!

Your decentralized document management system is now live on the Ethereum blockchain.
