# UML Sequence Diagrams

## 1. Document Upload Sequence

### Mermaid Diagram

```mermaid
sequenceDiagram
    actor User
    participant Browser
    participant React
    participant Ethers
    participant MetaMask
    participant Sepolia
    participant Contract

    User->>Browser: Select file
    Browser->>Browser: Read file
    Browser->>Browser: Compute SHA-256 hash (Web Crypto API)
    Browser->>React: Display hash
    User->>React: Enter title
    User->>React: Click "Upload Document"

    React->>React: Validate inputs
    React->>Ethers: createTransaction(uploadDocument)
    Ethers->>Contract: Call uploadDocument(hash, title)
    Contract->>MetaMask: Request signature
    MetaMask->>User: Show transaction details
    User->>MetaMask: Approve transaction

    MetaMask->>Sepolia: Send signed transaction
    Sepolia->>Sepolia: Validate transaction
    Sepolia->>Contract: Execute uploadDocument()
    Contract->>Contract: Check hash doesn't exist
    Contract->>Contract: Increment documentCounter
    Contract->>Contract: Store document
    Contract->>Contract: Mark hash as used
    Contract->>Contract: Emit DocumentUploaded event
    Contract->>Sepolia: Return success

    Sepolia->>MetaMask: Transaction confirmed
    MetaMask->>Ethers: Return receipt
    Ethers->>React: Transaction successful
    React->>React: Extract document ID from event
    React->>User: Show success message
    React->>Browser: Redirect to document details
```

### ASCII Sequence Diagram

```
User    Browser    React    Ethers    MetaMask    Sepolia    Contract
 |         |         |         |          |           |          |
 |-------->|         |         |          |           |          |
 | Select  |         |         |          |           |          |
 | File    |         |         |          |           |          |
 |         |         |         |          |           |          |
 |    ┌────┴────┐    |         |          |           |          |
 |    │ Read    │    |         |          |           |          |
 |    │ File    │    |         |          |           |          |
 |    └────┬────┘    |         |          |           |          |
 |         |         |         |          |           |          |
 |    ┌────┴────┐    |         |          |           |          |
 |    │ Compute │    |         |          |           |          |
 |    │ SHA-256 │    |         |          |           |          |
 |    │  Hash   │    |         |          |           |          |
 |    └────┬────┘    |         |          |           |          |
 |         |         |         |          |           |          |
 |         |-------->|         |          |           |          |
 |         |  Hash   |         |          |           |          |
 |         |         |         |          |           |          |
 |------------------>|         |          |           |          |
 |  Enter Title      |         |          |           |          |
 |                   |         |          |           |          |
 |------------------>|         |          |           |          |
 |  Click Upload     |         |          |           |          |
 |                   |         |          |           |          |
 |              ┌────┴────┐    |          |           |          |
 |              │Validate │    |          |           |          |
 |              │ Inputs  │    |          |           |          |
 |              └────┬────┘    |          |           |          |
 |                   |         |          |           |          |
 |                   |-------->|          |           |          |
 |                   | Create  |          |           |          |
 |                   | TX      |          |           |          |
 |                   |         |          |           |          |
 |                   |         |--------->|           |          |
 |                   |         |uploadDoc |           |          |
 |                   |         |          |           |          |
 |                   |         |          |---------->|          |
 |                   |         |          | Request   |          |
 |                   |         |          | Signature |          |
 |                   |         |          |           |          |
 |<---------------------------------------------|     |          |
 |                  Show Transaction Details    |     |          |
 |                                              |     |          |
 |--------------------------------------------->|     |          |
 |                  Approve                     |     |          |
 |                                              |     |          |
 |                   |         |          |---------->|          |
 |                   |         |          |Signed TX  |          |
 |                   |         |          |           |          |
 |                   |         |          |      ┌────┴────┐     |
 |                   |         |          |      │Validate │     |
 |                   |         |          |      │   TX    │     |
 |                   |         |          |      └────┬────┘     |
 |                   |         |          |           |          |
 |                   |         |          |           |--------->|
 |                   |         |          |           | Execute  |
 |                   |         |          |           |          |
 |                   |         |          |           |     ┌────┴────┐
 |                   |         |          |           |     │ Check   │
 |                   |         |          |           |     │ Hash    │
 |                   |         |          |           |     │ Exists  │
 |                   |         |          |           |     └────┬────┘
 |                   |         |          |           |          |
 |                   |         |          |           |     ┌────┴────┐
 |                   |         |          |           |     │Increment│
 |                   |         |          |           |     │ Counter │
 |                   |         |          |           |     └────┬────┘
 |                   |         |          |           |          |
 |                   |         |          |           |     ┌────┴────┐
 |                   |         |          |           |     │  Store  │
 |                   |         |          |           |     │Document │
 |                   |         |          |           |     └────┬────┘
 |                   |         |          |           |          |
 |                   |         |          |           |     ┌────┴────┐
 |                   |         |          |           |     │  Emit   │
 |                   |         |          |           |     │  Event  │
 |                   |         |          |           |     └────┬────┘
 |                   |         |          |           |<---------|
 |                   |         |          |           | Success  |
 |                   |         |          |<----------|          |
 |                   |         |          | Confirmed |          |
 |                   |         |<---------|           |          |
 |                   |<--------|  Receipt |           |          |
 |                   | Success  |         |           |          |
 |                   |         |          |           |          |
 |<------------------|         |          |           |          |
 | Success Message   |         |          |           |          |
 |                   |         |          |           |          |
 |------------------>|         |          |           |          |
 | Navigate to       |         |          |           |          |
 | Document Details  |         |          |           |          |
 |                   |         |          |           |          |
```

## 2. Review Submission Sequence

### Mermaid Diagram

```mermaid
sequenceDiagram
    actor User
    participant React
    participant Ethers
    participant MetaMask
    participant Sepolia
    participant Contract

    User->>React: Navigate to document details
    React->>Ethers: getDocument(documentId)
    Ethers->>Contract: Call getDocument()
    Contract->>Ethers: Return document data
    Ethers->>React: Document details

    React->>Ethers: getReviewHistory(documentId)
    Ethers->>Contract: Call getReviewHistory()
    Contract->>Ethers: Return reviews array
    Ethers->>React: Review history
    React->>User: Display document & reviews

    User->>React: Select Approve/Reject
    User->>React: Enter comment
    User->>React: Click "Submit Review"

    React->>React: Validate comment not empty
    React->>React: Check user != owner
    React->>Ethers: createTransaction(reviewDocument)
    Ethers->>Contract: Call reviewDocument(id, approved, comment)
    Contract->>MetaMask: Request signature
    MetaMask->>User: Show transaction details
    User->>MetaMask: Approve transaction

    MetaMask->>Sepolia: Send signed transaction
    Sepolia->>Contract: Execute reviewDocument()
    Contract->>Contract: Verify document exists
    Contract->>Contract: Verify user != owner
    Contract->>Contract: Add review to array
    Contract->>Contract: Increment review count
    Contract->>Contract: Emit DocumentReviewed event
    Contract->>Sepolia: Return success

    Sepolia->>MetaMask: Transaction confirmed
    MetaMask->>Ethers: Return receipt
    Ethers->>React: Transaction successful
    React->>React: Refresh review list
    React->>User: Show success message
    React->>User: Display updated reviews
```

### ASCII Sequence Diagram

```
User       React      Ethers    MetaMask    Sepolia    Contract
 |           |           |          |           |          |
 |---------->|           |          |           |          |
 | View Doc  |           |          |           |          |
 | Details   |           |          |           |          |
 |           |           |          |           |          |
 |           |---------->|          |           |          |
 |           | getDoc()  |          |           |          |
 |           |           |----------|-----------|--------->|
 |           |           |          |           | Query    |
 |           |           |          |           | Document |
 |           |           |<---------|-----------|----------|
 |           |<----------|          |           |  Data    |
 |           |           |          |           |          |
 |           |---------->|          |           |          |
 |           |getReviews |          |           |          |
 |           |           |----------|-----------|--------->|
 |           |           |          |           | Query    |
 |           |           |          |           | Reviews  |
 |           |           |<---------|-----------|----------|
 |           |<----------|          |           | Reviews  |
 |           |           |          |           |          |
 |<----------|           |          |           |          |
 | Display   |           |          |           |          |
 | Doc +     |           |          |           |          |
 | Reviews   |           |          |           |          |
 |           |           |          |           |          |
 |---------->|           |          |           |          |
 | Select    |           |          |           |          |
 | Approve/  |           |          |           |          |
 | Reject    |           |          |           |          |
 |           |           |          |           |          |
 |---------->|           |          |           |          |
 | Enter     |           |          |           |          |
 | Comment   |           |          |           |          |
 |           |           |          |           |          |
 |---------->|           |          |           |          |
 | Submit    |           |          |           |          |
 | Review    |           |          |           |          |
 |           |           |          |           |          |
 |      ┌────┴────┐      |          |           |          |
 |      │Validate │      |          |           |          |
 |      │ Input   │      |          |           |          |
 |      └────┬────┘      |          |           |          |
 |           |           |          |           |          |
 |      ┌────┴────┐      |          |           |          |
 |      │ Check   │      |          |           |          |
 |      │Not Owner│      |          |           |          |
 |      └────┬────┘      |          |           |          |
 |           |           |          |           |          |
 |           |---------->|          |           |          |
 |           | Create TX |          |           |          |
 |           |           |--------->|           |          |
 |           |           | reviewDoc|           |          |
 |           |           |          |---------->|          |
 |           |           |          | Request   |          |
 |           |           |          | Signature |          |
 |           |           |          |           |          |
 |<----------------------|----------|           |          |
 |       Show TX Details            |           |          |
 |                                  |           |          |
 |------------------------------>   |           |          |
 |         Approve                  |           |          |
 |                                  |           |          |
 |           |           |          |---------->|          |
 |           |           |          |Signed TX  |          |
 |           |           |          |           |          |
 |           |           |          |           |--------->|
 |           |           |          |           | Execute  |
 |           |           |          |           |          |
 |           |           |          |           |     ┌────┴────┐
 |           |           |          |           |     │ Verify  │
 |           |           |          |           |     │Document │
 |           |           |          |           |     │ Exists  │
 |           |           |          |           |     └────┬────┘
 |           |           |          |           |          |
 |           |           |          |           |     ┌────┴────┐
 |           |           |          |           |     │ Verify  │
 |           |           |          |           |     │ User != │
 |           |           |          |           |     │  Owner  │
 |           |           |          |           |     └────┬────┘
 |           |           |          |           |          |
 |           |           |          |           |     ┌────┴────┐
 |           |           |          |           |     │   Add   │
 |           |           |          |           |     │  Review │
 |           |           |          |           |     │ to Array│
 |           |           |          |           |     └────┬────┘
 |           |           |          |           |          |
 |           |           |          |           |     ┌────┴────┐
 |           |           |          |           |     │Increment│
 |           |           |          |           |     │  Count  │
 |           |           |          |           |     └────┬────┘
 |           |           |          |           |          |
 |           |           |          |           |     ┌────┴────┐
 |           |           |          |           |     │  Emit   │
 |           |           |          |           |     │  Event  │
 |           |           |          |           |     └────┬────┘
 |           |           |          |           |<---------|
 |           |           |          |<----------|  Success |
 |           |           |<---------|  Receipt  |          |
 |           |<----------|          |           |          |
 |           | Success   |          |           |          |
 |           |           |          |           |          |
 |      ┌────┴────┐      |          |           |          |
 |      │ Refresh │      |          |           |          |
 |      │ Reviews │      |          |           |          |
 |      └────┬────┘      |          |           |          |
 |           |           |          |           |          |
 |<----------|           |          |           |          |
 | Success + |           |          |           |          |
 | Updated   |           |          |           |          |
 | Reviews   |           |          |           |          |
 |           |           |          |           |          |
```

## 3. Wallet Connection Sequence

### Mermaid Diagram

```mermaid
sequenceDiagram
    actor User
    participant React
    participant WalletContext
    participant Ethers
    participant MetaMask
    participant Sepolia

    User->>React: Open application
    React->>WalletContext: Initialize
    WalletContext->>MetaMask: Check if installed

    alt MetaMask Not Installed
        WalletContext->>React: Show installation prompt
        React->>User: Display "Install MetaMask"
    else MetaMask Installed
        WalletContext->>MetaMask: Check existing connection
        MetaMask->>WalletContext: No active connection
        WalletContext->>React: Show connect screen
        React->>User: Display "Connect Wallet" button

        User->>React: Click "Connect Wallet"
        React->>WalletContext: connectWallet()
        WalletContext->>Ethers: Create BrowserProvider
        Ethers->>MetaMask: Request accounts
        MetaMask->>User: Show account selection
        User->>MetaMask: Select account & approve
        MetaMask->>Ethers: Return accounts
        Ethers->>WalletContext: Account address

        WalletContext->>Ethers: Get network
        Ethers->>Sepolia: Query chainId
        Sepolia->>Ethers: Return chainId
        Ethers->>WalletContext: Network info

        alt Wrong Network
            WalletContext->>React: Show network warning
            React->>User: "Switch to Sepolia"
            User->>React: Click switch
            WalletContext->>MetaMask: wallet_switchEthereumChain
            MetaMask->>User: Confirm network switch
            User->>MetaMask: Approve
            MetaMask->>WalletContext: Network switched
        end

        WalletContext->>WalletContext: Store connection state
        WalletContext->>React: Connection successful
        React->>User: Show main application
    end
```

### ASCII Sequence Diagram

```
User    React    WalletContext    Ethers    MetaMask    Sepolia
 |         |            |            |          |           |
 |-------->|            |            |          |           |
 | Open    |            |            |          |           |
 | App     |            |            |          |           |
 |         |            |            |          |           |
 |         |----------->|            |          |           |
 |         | Initialize |            |          |           |
 |         |            |            |          |           |
 |         |            |------------|--------->|           |
 |         |            |       Check Installed |           |
 |         |            |<-----------|----------|           |
 |         |            |         Installed     |           |
 |         |            |            |          |           |
 |         |            |------------|--------->|           |
 |         |            |    Check Connection   |           |
 |         |            |<-----------|----------|           |
 |         |            |    Not Connected      |           |
 |         |            |            |          |           |
 |         |<-----------|            |          |           |
 |         | Show       |            |          |           |
 |         | Connect    |            |          |           |
 |         |            |            |          |           |
 |<--------|            |            |          |           |
 | Display |            |            |          |           |
 | Connect |            |            |          |           |
 | Button  |            |            |          |           |
 |         |            |            |          |           |
 |-------->|            |            |          |           |
 | Click   |            |            |          |           |
 | Connect |            |            |          |           |
 |         |            |            |          |           |
 |         |----------->|            |          |           |
 |         | connect    |            |          |           |
 |         | Wallet()   |            |          |           |
 |         |            |            |          |           |
 |         |            |----------->|          |           |
 |         |            | Create     |          |           |
 |         |            | Provider   |          |           |
 |         |            |            |          |           |
 |         |            |            |--------->|           |
 |         |            |            | Request  |           |
 |         |            |            | Accounts |           |
 |         |            |            |          |           |
 |<----------------------------------|----------|           |
 |         Show Account Selection    |          |           |
 |                                   |          |           |
 |---------------------------------->|--------->|           |
 |         Select & Approve          |          |           |
 |                                   |          |           |
 |         |            |            |<---------|           |
 |         |            |<-----------|  Address |           |
 |         |            |            |          |           |
 |         |            |----------->|          |           |
 |         |            | Get        |          |           |
 |         |            | Network    |          |           |
 |         |            |            |----------|---------->|
 |         |            |            |          |  Query    |
 |         |            |            |          | ChainId   |
 |         |            |            |<---------|-----------|
 |         |            |<-----------|          | ChainId   |
 |         |            |            |          |           |
 |         |       ┌────┴────┐       |          |           |
 |         |       │ Store   │       |          |           |
 |         |       │ State   │       |          |           |
 |         |       └────┬────┘       |          |           |
 |         |            |            |          |           |
 |         |<-----------|            |          |           |
 |         | Connected  |            |          |           |
 |         |            |            |          |           |
 |<--------|            |            |          |           |
 | Show    |            |            |          |           |
 | Main    |            |            |          |           |
 | App     |            |            |          |           |
 |         |            |            |          |           |
```

## 4. Logout (Disconnect Wallet) Sequence

### Mermaid Diagram

```mermaid
sequenceDiagram
    actor User
    participant Header
    participant WalletContext
    participant React

    User->>Header: Click "Logout" button
    Header->>WalletContext: disconnect()
    WalletContext->>WalletContext: Clear account state
    WalletContext->>WalletContext: Clear provider
    WalletContext->>WalletContext: Clear signer
    WalletContext->>WalletContext: Clear chainId
    WalletContext->>React: Update context
    React->>React: Re-render components
    React->>User: Show "Connect Wallet" screen
```

### ASCII Sequence Diagram

```
User     Header    WalletContext    React
 |          |            |            |
 |--------->|            |            |
 | Click    |            |            |
 | Logout   |            |            |
 |          |            |            |
 |          |----------->|            |
 |          | disconnect |            |
 |          |            |            |
 |          |       ┌────┴────┐       |
 |          |       │  Clear  │       |
 |          |       │ Account │       |
 |          |       └────┬────┘       |
 |          |            |            |
 |          |       ┌────┴────┐       |
 |          |       │  Clear  │       |
 |          |       │Provider │       |
 |          |       └────┬────┘       |
 |          |            |            |
 |          |       ┌────┴────┐       |
 |          |       │  Clear  │       |
 |          |       │ Signer  │       |
 |          |       └────┬────┘       |
 |          |            |            |
 |          |       ┌────┴────┐       |
 |          |       │  Clear  │       |
 |          |       │ChainId  │       |
 |          |       └────┬────┘       |
 |          |            |            |
 |          |            |----------->|
 |          |            | Update     |
 |          |            | Context    |
 |          |            |            |
 |          |            |       ┌────┴────┐
 |          |            |       │Re-render│
 |          |            |       │  All    │
 |          |            |       │Component│
 |          |            |       └────┬────┘
 |          |            |            |
 |<----------------------------------|
 |          Show Connect Wallet      |
 |          Screen                   |
 |                                   |
```

## 5. Document Browsing Sequence

### Mermaid Diagram

```mermaid
sequenceDiagram
    actor User
    participant React
    participant Ethers
    participant Contract

    User->>React: Navigate to Documents page
    React->>Ethers: getTotalDocuments()
    Ethers->>Contract: Query total count
    Contract->>Ethers: Return count
    Ethers->>React: Total documents

    alt Documents exist
        loop For each batch
            React->>Ethers: getAllDocuments(offset, limit)
            Ethers->>Contract: Query documents
            Contract->>Ethers: Return document array
            Ethers->>React: Documents batch
        end

        alt Filter: "My Documents"
            User->>React: Click "My Documents"
            React->>React: Filter by owner address
            React->>User: Show filtered documents
        else Filter: "All Documents"
            React->>User: Show all documents
        end
    else No documents
        React->>User: Show empty state
    end

    User->>React: Click on document
    React->>React: Navigate to document details
```

## Time Complexity Analysis

### Document Upload

- **Hash Computation**: O(n) where n = file size
- **Transaction Creation**: O(1)
- **Smart Contract Execution**: O(1)
- **Total**: O(n) dominated by hashing

### Review Submission

- **Transaction Creation**: O(1)
- **Smart Contract Execution**: O(1)
- **Array Append**: O(1)
- **Total**: O(1)

### Document Retrieval

- **Single Document**: O(1) mapping lookup
- **All Documents**: O(n) where n = total documents
- **Reviews**: O(m) where m = number of reviews
- **Total**: O(n + m)

### Filtering

- **My Documents**: O(n) where n = total documents
- **Can be optimized**: Use event logs or indexing service

## Error Handling Sequences

### Transaction Rejection

```
User -> React -> Ethers -> MetaMask
                            |
                            ▼
                    User Rejects
                            |
                            ▼
      MetaMask -> Ethers -> React -> User
                                    (Error)
```

### Network Error

```
React -> Ethers -> Sepolia
                    |
                    ▼
              Connection Failed
                    |
                    ▼
      Sepolia -> Ethers -> React -> User
                                   (Retry)
```

### Duplicate Hash

```
User -> React -> Ethers -> Contract
                            |
                            ▼
                     Check Hash Exists
                            |
                            ▼
                      Hash Found
                            |
                            ▼
                        Revert
                            |
                            ▼
      Contract -> Ethers -> React -> User
                                    (Error)
```
