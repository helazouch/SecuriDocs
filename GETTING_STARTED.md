# 🚀 Getting Started with DocReviewChain

Welcome to DocReviewChain! This guide will help you get up and running in just a few minutes.

---

## 📋 What You'll Need

Before starting, make sure you have:

- [ ] **Node.js** v16 or higher ([Download](https://nodejs.org/))
- [ ] **MetaMask** browser extension ([Install](https://metamask.io/))
- [ ] **10 minutes** of your time

---

## ⚡ Quick Start (5 Steps)

### Step 1: Install Dependencies

Open PowerShell in the project directory and run:

```powershell
# Install smart contract dependencies
npm install

# Install frontend dependencies
cd frontend
npm install
cd ..
```

**Expected time**: 2-3 minutes

---

### Step 2: Get Free Resources

You'll need these three keys (all free):

#### A. Alchemy API Key (1 minute)

1. Go to [https://dashboard.alchemy.com/](https://dashboard.alchemy.com/)
2. Sign up (free)
3. Create a new app:
   - Name: DocReviewChain
   - Chain: Ethereum
   - Network: Sepolia
4. Copy your API key

#### B. Etherscan API Key (1 minute)

1. Go to [https://etherscan.io/](https://etherscan.io/)
2. Sign up (free)
3. Go to [API Keys](https://etherscan.io/myapikey)
4. Create new key
5. Copy your API key

#### C. MetaMask Private Key (1 minute)

⚠️ **Use a test account, NOT your main wallet!**

1. Open MetaMask
2. Create a new account: "DocReviewChain Test"
3. Click three dots (⋮) → "Account Details"
4. Click "Export Private Key"
5. Enter password
6. Copy the private key (remove `0x` if present)

#### D. Get Sepolia Test ETH (2 minutes)

1. Copy your wallet address from MetaMask
2. Visit [https://sepoliafaucet.com/](https://sepoliafaucet.com/)
3. Paste your address
4. Get 0.5 test ETH (free)

---

### Step 3: Configure Environment

```powershell
# Create environment file
copy .env.example .env

# Open in notepad
notepad .env
```

**Replace** the values with your keys:

```env
SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR_ALCHEMY_KEY_HERE
PRIVATE_KEY=your_private_key_without_0x_prefix_here
ETHERSCAN_API_KEY=your_etherscan_key_here
```

**Save and close** the file.

---

### Step 4: Deploy Smart Contract

```powershell
# Compile the contract
npm run compile

# Deploy to Sepolia testnet
npm run deploy:sepolia

# Verify on Etherscan (optional but recommended)
npm run verify:sepolia
```

**Expected time**: 1-2 minutes

**Success?** You should see:

```
✅ DocReviewChain deployed to: 0x1234...5678
```

**Copy** the contract address!

---

### Step 5: Start the Application

```powershell
# Start the frontend
cd frontend
npm start
```

Your browser should automatically open to `http://localhost:3000`

**That's it!** 🎉

---

## 🎯 First Time Using the App

### 1. Connect Your Wallet

1. Click **"Connect MetaMask Wallet"**
2. Select your test account
3. Click **"Connect"**
4. If prompted, switch to Sepolia network

### 2. Upload Your First Document

1. Click **"Upload Document"** in the navigation
2. Enter a title: `My First Document`
3. Click **"Choose File"** and select any file
4. Watch as the SHA-256 hash is computed locally
5. Click **"Upload Document"**
6. Confirm the transaction in MetaMask
7. Wait 10-30 seconds for confirmation
8. Success! 🎉

### 3. View Your Document

You'll be automatically redirected to your document's details page where you can see:

- Document ID
- Title
- Your wallet address as owner
- The document hash
- Upload timestamp
- Review section (empty for now)

### 4. Submit a Review (Optional)

To test the review feature, you'll need a second MetaMask account:

1. Create a new account in MetaMask: "Reviewer Test"
2. Get Sepolia ETH for this account too
3. **Logout** from the app (click "Logout" button)
4. Reconnect with your new account
5. Go to "Documents" and click on your document
6. Now you'll see the review form!
7. Select "Approve" or "Reject"
8. Enter a comment: `This looks great!`
9. Click "Submit Review"
10. Confirm in MetaMask
11. Your review appears instantly!

### 5. Switch Back to Original Account

1. Click **"Logout"**
2. Click **"Connect Wallet"**
3. Select your original account
4. View your document to see the review!

---

## 🎓 Understanding the App

### What Happens When You Upload?

1. **Your browser** computes a SHA-256 hash of your file
2. **The file never leaves your device** - only the hash is sent
3. **The hash is stored** on the Ethereum blockchain
4. **You get proof** that you had this document at this specific time
5. **Anyone can verify** the document exists by comparing hashes

### Why is This Useful?

- **Proof of Creation**: Timestamp proves you had the document first
- **Tamper-Proof**: Cannot be altered or deleted
- **Public Verification**: Anyone can verify authenticity
- **Review Tracking**: All reviews are permanent and transparent

### What's a Hash?

A hash is like a unique fingerprint for your file:

- If you change even 1 character in the file, the hash changes completely
- Same file always produces the same hash
- Cannot reverse-engineer the original file from the hash
- Perfect for proof-of-existence!

---

## 🔍 Exploring the Features

### Home Page

- Overview of the system
- How it works explanation
- Key features

### Upload Document

- File selection
- Local SHA-256 hashing
- Document title
- Submit to blockchain

### Documents List

- All documents view
- My Documents filter
- Document cards with info
- Click to view details

### Document Details

- Full document information
- Review form (if not owner)
- Complete review history
- Approved/Rejected status

---

## 💡 Tips & Best Practices

### For Document Owners

✅ **DO:**

- Use descriptive titles
- Keep your original files safe
- Remember your document IDs
- Verify the hash before uploading

❌ **DON'T:**

- Upload sensitive information (only hash is stored, but be careful)
- Worry about file size (only hash matters)
- Try to review your own documents (blocked by contract)

### For Reviewers

✅ **DO:**

- Review documents fairly
- Write meaningful comments
- Double-check before submitting (reviews are permanent!)

❌ **DON'T:**

- Submit spam reviews
- Review without reading
- Expect to edit reviews later (immutable!)

---

## 🆘 Common Issues & Solutions

### "MetaMask is not installed"

**Solution**: Install MetaMask from [metamask.io](https://metamask.io/)

### "Please switch to Sepolia testnet"

**Solution**:

- Click the network dropdown in MetaMask
- Select "Sepolia test network"
- Or click "Switch to Sepolia" in the app

### "Insufficient funds for gas"

**Solution**: Get more test ETH from [sepoliafaucet.com](https://sepoliafaucet.com/)

### Contract address is "0x000..."

**Solution**:

1. Check `frontend/src/contracts/DocReviewChain.json`
2. Replace the address with your deployed contract address
3. Restart the frontend (`npm start`)

### "Transaction underpriced"

**Solution**:

- Wait a minute and try again
- Or increase gas price in MetaMask

### Can't see my documents

**Solution**:

- Make sure you're on Sepolia network
- Check you're connected with the correct account
- Try refreshing the page

---

## 📚 Learn More

Want to dive deeper? Check out these docs:

- **README.md** - Complete documentation
- **docs/DEPLOYMENT.md** - Detailed deployment guide
- **docs/architecture.md** - How the system works
- **docs/uml-usecase.md** - User workflows
- **docs/user-roles.md** - Permissions and roles

---

## 🎯 What's Next?

Now that you have DocReviewChain running:

1. **Test all features** - Upload, review, browse
2. **Invite friends** - Share your contract address
3. **Check Etherscan** - View your transactions
4. **Read the docs** - Learn about the architecture
5. **Customize** - Modify for your use case!

---

## 🌟 Example Use Cases

### Academic Research

- Register papers before publication
- Timestamp your discoveries
- Peer review tracking

### Legal Documents

- Proof of contract existence
- Timestamp agreements
- Verification of authenticity

### Creative Works

- Copyright protection
- Proof of creation date
- Portfolio verification

### Business Documents

- Invoice timestamping
- Contract verification
- Audit trail creation

---

## 🔗 Useful Links

### Development

- [Hardhat Docs](https://hardhat.org/docs)
- [Ethers.js Docs](https://docs.ethers.org/v6/)
- [React Docs](https://react.dev)

### Ethereum

- [Sepolia Etherscan](https://sepolia.etherscan.io/)
- [Sepolia Faucet](https://sepoliafaucet.com/)
- [Ethereum.org](https://ethereum.org/)

### Tools

- [Remix IDE](https://remix.ethereum.org/) - Test contracts
- [MetaMask](https://metamask.io/) - Web3 wallet
- [Alchemy](https://www.alchemy.com/) - RPC provider

---

## ❓ Need Help?

### In This Project

- Check `VERIFICATION_CHECKLIST.md` - Complete feature list
- Check `docs/DEPLOYMENT.md` - Troubleshooting section
- Check `README.md` - Comprehensive guide

### External Resources

- [Ethereum Stack Exchange](https://ethereum.stackexchange.com/)
- [Hardhat Discord](https://hardhat.org/discord)
- [React Community](https://react.dev/community)

---

## 🎉 Congratulations!

You're now running your own decentralized document management system on the Ethereum blockchain!

**What you've accomplished:**

- ✅ Deployed a smart contract to Ethereum
- ✅ Built a Web3 application
- ✅ Integrated MetaMask wallet
- ✅ Implemented blockchain interactions
- ✅ Created an immutable document registry

**Share your success:**

- Tweet about it with #DocReviewChain
- Share your contract address
- Show friends your DApp
- Build something awesome!

---

## 🚀 Ready to Go Live?

For production deployment (Ethereum Mainnet):

1. **Security Audit**: Get contract audited (IMPORTANT!)
2. **Get Real ETH**: ~$50 for deployment + gas
3. **Update Config**: Change network to mainnet
4. **Deploy**: `npm run deploy:mainnet`
5. **Test Thoroughly**: On testnet first!

⚠️ **Warning**: Mainnet costs real money. Test extensively on Sepolia first!

---

**Welcome to the world of Web3!** 🌐

You're now part of the decentralized future. Happy building! 🎊

---

_Last Updated: December 1, 2025_
_Version: 1.0.0_
_Status: Production Ready_
