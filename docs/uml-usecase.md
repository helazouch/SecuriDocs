# UML Use Case Diagrams

## System Actors

### Primary Actors

1. **Document Owner**: User who uploads documents
2. **Reviewer**: User who reviews documents
3. **Verifier**: User who verifies document existence (read-only)

### Secondary Actors

1. **MetaMask**: Wallet provider and transaction signer
2. **Ethereum Network**: Blockchain infrastructure

## Use Case Diagram (Mermaid)

```mermaid
graph TB
    subgraph "DocReviewChain System"
        UC1[Upload Document]
        UC2[View Documents]
        UC3[View Document Details]
        UC4[Submit Review]
        UC5[View Review History]
        UC6[Connect Wallet]
        UC7[Disconnect Wallet]
        UC8[Switch Network]
        UC9[Verify Document Hash]
        UC10[Filter My Documents]
    end

    Owner[Document Owner]
    Reviewer[Reviewer]
    Verifier[Public Verifier]
    MetaMask[MetaMask Wallet]
    Blockchain[Ethereum Sepolia]

    Owner --> UC1
    Owner --> UC2
    Owner --> UC3
    Owner --> UC5
    Owner --> UC6
    Owner --> UC7
    Owner --> UC10

    Reviewer --> UC2
    Reviewer --> UC3
    Reviewer --> UC4
    Reviewer --> UC5
    Reviewer --> UC6
    Reviewer --> UC7

    Verifier --> UC2
    Verifier --> UC3
    Verifier --> UC5
    Verifier --> UC9
    Verifier --> UC6

    UC1 --> MetaMask
    UC4 --> MetaMask
    UC6 --> MetaMask
    UC7 --> MetaMask
    UC8 --> MetaMask

    UC1 --> Blockchain
    UC2 --> Blockchain
    UC3 --> Blockchain
    UC4 --> Blockchain
    UC5 --> Blockchain
    UC9 --> Blockchain
```

## Use Case Diagram (ASCII Art)

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         DocReviewChain System                            │
│                                                                          │
│  ┌──────────────────┐         ┌──────────────────┐                     │
│  │ Upload Document  │         │ View Documents   │                     │
│  └────────┬─────────┘         └────────┬─────────┘                     │
│           │                             │                                │
│           │                             │                                │
│  ┌────────▼─────────┐         ┌────────▼─────────┐                     │
│  │ Compute SHA-256  │         │ Filter Documents │                     │
│  │ Hash Locally     │         │ (All/Mine)       │                     │
│  └────────┬─────────┘         └────────┬─────────┘                     │
│           │                             │                                │
│           │         ┌───────────────────▼────────┐                      │
│           │         │ View Document Details      │                      │
│           │         │ - Owner                    │                      │
│           │         │ - Hash                     │                      │
│           │         │ - Timestamp                │                      │
│           │         └───────────┬────────────────┘                      │
│           │                     │                                        │
│           │         ┌───────────▼────────────────┐                      │
│           │         │ View Review History        │                      │
│           │         │ - Reviewer                 │                      │
│           │         │ - Approved/Rejected        │                      │
│           │         │ - Comment                  │                      │
│           │         │ - Timestamp                │                      │
│           │         └───────────┬────────────────┘                      │
│           │                     │                                        │
│           │         ┌───────────▼────────────────┐                      │
│           │         │ Submit Review              │                      │
│           │         │ - Approve/Reject           │                      │
│           │         │ - Add Comment              │                      │
│           │         └────────────────────────────┘                      │
│           │                                                              │
│  ┌────────▼──────────────────────────────────────┐                     │
│  │           Wallet Management                    │                     │
│  │  - Connect Wallet                              │                     │
│  │  - Disconnect (Logout)                         │                     │
│  │  - Switch Network (Sepolia)                    │                     │
│  │  - Sign Transactions                           │                     │
│  └────────────────────────────────────────────────┘                     │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘

                          Actors                    External Systems

    ┌──────────────┐       ┌──────────────┐         ┌──────────────┐
    │   Document   │       │   Reviewer   │         │   MetaMask   │
    │    Owner     │       │              │         │    Wallet    │
    └──────┬───────┘       └──────┬───────┘         └──────┬───────┘
           │                      │                         │
           │                      │                         │
           └──────────┬───────────┴─────────────────────────┘
                      │
                      ▼
           ┌────────────────────┐         ┌──────────────────┐
           │    DocReviewChain  │◄────────│    Ethereum      │
           │      Frontend      │         │     Sepolia      │
           └────────────────────┘         └──────────────────┘
```

## Detailed Use Cases

### UC1: Upload Document

**Actor**: Document Owner

**Preconditions**:

- Wallet is connected
- User is on Sepolia network
- User has sufficient ETH for gas

**Main Flow**:

1. User navigates to "Upload Document" page
2. User enters document title
3. User selects file from local system
4. System computes SHA-256 hash locally
5. System displays computed hash
6. User reviews information
7. User clicks "Upload Document"
8. System creates transaction
9. MetaMask prompts for signature
10. User confirms transaction
11. Transaction is sent to blockchain
12. System waits for confirmation
13. System displays success message with document ID
14. System redirects to document details page

**Postconditions**:

- Document is registered on blockchain
- DocumentUploaded event is emitted
- User can view document in list

**Alternative Flows**:

- 3a. File already uploaded (hash exists): System displays error
- 9a. User rejects transaction: Upload is cancelled
- 11a. Transaction fails: System displays error message

---

### UC2: View Documents

**Actor**: Any User (Owner, Reviewer, Verifier)

**Preconditions**:

- Wallet is connected

**Main Flow**:

1. User navigates to "Documents" page
2. System loads all documents from blockchain
3. System displays documents in grid layout
4. User can see:
   - Document title
   - Document ID
   - Owner address
   - Document hash
   - Upload timestamp
   - Number of reviews

**Postconditions**:

- User can browse all documents
- User can navigate to document details

**Alternative Flows**:

- 2a. No documents exist: System displays empty state
- 2b. User filters "My Documents": System shows only user's documents

---

### UC3: View Document Details

**Actor**: Any User

**Preconditions**:

- Wallet is connected
- Document exists

**Main Flow**:

1. User clicks on document from list
2. System loads document details from blockchain
3. System loads review history from blockchain
4. System displays:
   - Document title
   - Document ID
   - Owner address
   - Document hash
   - Upload timestamp
   - Total review count
   - List of all reviews with:
     - Reviewer address
     - Approved/Rejected status
     - Comment
     - Timestamp

**Postconditions**:

- User can view complete document information
- User can access review form (if not owner)

**Alternative Flows**:

- 2a. Document doesn't exist: System displays error
- 4a. No reviews yet: System displays "No reviews yet"

---

### UC4: Submit Review

**Actor**: Reviewer

**Preconditions**:

- Wallet is connected
- User is on Sepolia network
- User is NOT the document owner
- User has sufficient ETH for gas

**Main Flow**:

1. User is on document details page
2. User selects "Approve" or "Reject"
3. User enters review comment
4. User clicks "Submit Review"
5. System validates input
6. System checks user is not owner
7. System creates transaction
8. MetaMask prompts for signature
9. User confirms transaction
10. Transaction is sent to blockchain
11. System waits for confirmation
12. System displays success message
13. System refreshes review list
14. New review appears in history

**Postconditions**:

- Review is stored on blockchain
- DocumentReviewed event is emitted
- Review count is incremented
- Review appears in document history

**Alternative Flows**:

- 3a. Comment is empty: System displays error
- 6a. User is document owner: System prevents submission
- 9a. User rejects transaction: Review is cancelled
- 11a. Transaction fails: System displays error

---

### UC5: View Review History

**Actor**: Any User

**Preconditions**:

- Wallet is connected
- Document exists

**Main Flow**:

1. User is on document details page
2. System loads all reviews from blockchain
3. System displays reviews chronologically
4. Each review shows:
   - Reviewer address
   - Approved/Rejected badge
   - Comment text
   - Timestamp
   - "You" indicator if current user

**Postconditions**:

- User can see complete review history
- Reviews are immutable and transparent

**Alternative Flows**:

- 2a. No reviews exist: System displays "No reviews yet"

---

### UC6: Connect Wallet

**Actor**: Any User

**Preconditions**:

- MetaMask is installed

**Main Flow**:

1. User visits application
2. System detects no wallet connection
3. System displays "Connect Wallet" screen
4. User clicks "Connect MetaMask Wallet"
5. MetaMask prompts for account selection
6. User selects account and approves
7. System receives account address
8. System checks network (Sepolia)
9. System stores connection state
10. System displays main application

**Postconditions**:

- Wallet is connected
- User can interact with blockchain
- Header shows wallet address

**Alternative Flows**:

- 1a. MetaMask not installed: System shows installation instructions
- 8a. Wrong network: System prompts to switch to Sepolia
- 6a. User rejects connection: System remains on connect screen

---

### UC7: Disconnect Wallet (Logout)

**Actor**: Connected User

**Preconditions**:

- Wallet is connected

**Main Flow**:

1. User clicks "Logout" button in header
2. System clears wallet connection state
3. System clears account information
4. System redirects to connect wallet screen

**Postconditions**:

- User is disconnected
- Session is cleared
- User can reconnect with different account

---

### UC8: Switch Network

**Actor**: Connected User

**Preconditions**:

- Wallet is connected
- User is on wrong network

**Main Flow**:

1. System detects non-Sepolia network
2. System displays warning message
3. User clicks "Switch to Sepolia"
4. MetaMask prompts for network switch
5. User approves network switch
6. System detects Sepolia network
7. Warning message disappears

**Postconditions**:

- User is on Sepolia network
- All features are enabled

**Alternative Flows**:

- 4a. Sepolia not configured: MetaMask prompts to add network
- 5a. User rejects switch: Warning persists, features disabled

---

### UC9: Verify Document Hash

**Actor**: Public Verifier

**Preconditions**:

- User has original document file
- Wallet is connected

**Main Flow**:

1. User has a document file
2. User navigates to upload page or uses external tool
3. User computes SHA-256 hash of file
4. User searches for hash in blockchain
5. System checks if hash exists
6. If found, system shows:
   - When it was registered
   - Who registered it
   - Document ID
7. User can view full document details

**Postconditions**:

- User verified document existence
- User confirmed ownership and timestamp

**Alternative Flows**:

- 5a. Hash not found: Document was never registered
- 5b. Multiple matches: Should never happen (prevented by contract)

---

### UC10: Filter My Documents

**Actor**: Document Owner

**Preconditions**:

- Wallet is connected
- User has uploaded documents

**Main Flow**:

1. User is on Documents page
2. User clicks "My Documents" filter
3. System filters documents by owner address
4. System displays only user's documents
5. User can click "All Documents" to clear filter

**Postconditions**:

- User sees only their documents
- Filter state is maintained until changed

**Alternative Flows**:

- 4a. User has no documents: System shows empty state

## Actor Relationships

```
┌─────────────────┐
│ Document Owner  │
│                 │
│ Capabilities:   │
│ - Upload docs   │
│ - View all docs │
│ - View reviews  │
│ - Cannot review │
│   own docs      │
└────────┬────────┘
         │
         │ is-a
         ▼
┌─────────────────┐
│  General User   │
│                 │
│ Capabilities:   │
│ - Connect       │
│ - Disconnect    │
│ - View docs     │
│ - View reviews  │
└────────┬────────┘
         │
         │ can-be
         ▼
┌─────────────────┐
│    Reviewer     │
│                 │
│ Capabilities:   │
│ - All above     │
│ - Submit review │
│ - Cannot review │
│   own docs      │
└────────┬────────┘
         │
         │ can-be
         ▼
┌─────────────────┐
│    Verifier     │
│                 │
│ Capabilities:   │
│ - View docs     │
│ - Verify hash   │
│ - Read-only     │
└─────────────────┘
```

## Use Case Priorities

### High Priority (MVP)

- ✅ UC6: Connect Wallet
- ✅ UC1: Upload Document
- ✅ UC2: View Documents
- ✅ UC3: View Document Details
- ✅ UC4: Submit Review
- ✅ UC5: View Review History
- ✅ UC7: Disconnect Wallet

### Medium Priority (Enhanced)

- ✅ UC8: Switch Network
- ✅ UC10: Filter My Documents
- ✅ UC9: Verify Document Hash (partial)

### Future Enhancements

- Search documents by title
- Search documents by hash
- Export document proof
- Download document certificate
- Email notifications for reviews
- IPFS integration for metadata
- Batch document upload
- Review voting system
- Reputation scoring
