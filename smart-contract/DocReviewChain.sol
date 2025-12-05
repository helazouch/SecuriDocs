// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title DocReviewChain
 * @dev Decentralized document proof-of-existence and review system
 * @notice This contract allows users to register document hashes and submit reviews
 */
contract DocReviewChain {
    // Structs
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

    // State variables
    uint256 private documentCounter;
    mapping(uint256 => Document) public documents;
    mapping(uint256 => Review[]) private documentReviews;
    mapping(bytes32 => bool) private hashExists;

    // Events
    event DocumentUploaded(
        uint256 indexed documentId,
        address indexed owner,
        bytes32 indexed docHash,
        string title,
        uint256 timestamp
    );

    event DocumentReviewed(
        uint256 indexed documentId,
        address indexed reviewer,
        bool isApproved,
        string comment,
        uint256 timestamp
    );

    // Modifiers
    modifier documentExists(uint256 _documentId) {
        require(_documentId > 0 && _documentId <= documentCounter, "Document does not exist");
        _;
    }

    modifier notOwner(uint256 _documentId) {
        require(documents[_documentId].owner != msg.sender, "Owner cannot review their own document");
        _;
    }

    /**
     * @dev Upload a new document to the blockchain
     * @param _docHash SHA-256 hash of the document
     * @param _title Title of the document
     * @return documentId The unique ID of the uploaded document
     */
    function uploadDocument(bytes32 _docHash, string memory _title) 
        external 
        returns (uint256) 
    {
        require(_docHash != bytes32(0), "Invalid document hash");
        require(bytes(_title).length > 0, "Title cannot be empty");
        require(!hashExists[_docHash], "Document hash already exists");

        documentCounter++;
        uint256 newDocumentId = documentCounter;

        documents[newDocumentId] = Document({
            id: newDocumentId,
            owner: msg.sender,
            docHash: _docHash,
            title: _title,
            timestamp: block.timestamp,
            reviewCount: 0
        });

        hashExists[_docHash] = true;

        emit DocumentUploaded(
            newDocumentId,
            msg.sender,
            _docHash,
            _title,
            block.timestamp
        );

        return newDocumentId;
    }

    /**
     * @dev Get document details by ID
     * @param _documentId The ID of the document
     * @return Document struct containing all document details
     */
    function getDocument(uint256 _documentId) 
        external 
        view 
        documentExists(_documentId)
        returns (Document memory) 
    {
        return documents[_documentId];
    }

    /**
     * @dev Submit a review for a document
     * @param _documentId The ID of the document to review
     * @param _isApproved Whether the document is approved
     * @param _comment Review comment
     */
    function reviewDocument(
        uint256 _documentId,
        bool _isApproved,
        string memory _comment
    ) 
        external 
        documentExists(_documentId)
        notOwner(_documentId)
    {
        require(bytes(_comment).length > 0, "Comment cannot be empty");

        Review memory newReview = Review({
            reviewer: msg.sender,
            isApproved: _isApproved,
            comment: _comment,
            timestamp: block.timestamp
        });

        documentReviews[_documentId].push(newReview);
        documents[_documentId].reviewCount++;

        emit DocumentReviewed(
            _documentId,
            msg.sender,
            _isApproved,
            _comment,
            block.timestamp
        );
    }

    /**
     * @dev Get all reviews for a document
     * @param _documentId The ID of the document
     * @return Array of Review structs
     */
    function getReviewHistory(uint256 _documentId) 
        external 
        view 
        documentExists(_documentId)
        returns (Review[] memory) 
    {
        return documentReviews[_documentId];
    }

    /**
     * @dev Get all documents (pagination support)
     * @param _offset Starting index
     * @param _limit Number of documents to return
     * @return Array of Document structs
     */
    function getAllDocuments(uint256 _offset, uint256 _limit) 
        external 
        view 
        returns (Document[] memory) 
    {
        require(_limit > 0 && _limit <= 100, "Limit must be between 1 and 100");
        
        uint256 totalDocs = documentCounter;
        if (_offset >= totalDocs) {
            return new Document[](0);
        }

        uint256 remaining = totalDocs - _offset;
        uint256 size = remaining < _limit ? remaining : _limit;
        
        Document[] memory result = new Document[](size);
        
        for (uint256 i = 0; i < size; i++) {
            result[i] = documents[_offset + i + 1];
        }
        
        return result;
    }

    /**
     * @dev Get total number of documents
     * @return Total document count
     */
    function getTotalDocuments() external view returns (uint256) {
        return documentCounter;
    }

    /**
     * @dev Check if a document hash already exists
     * @param _docHash The hash to check
     * @return Boolean indicating if hash exists
     */
    function checkHashExists(bytes32 _docHash) external view returns (bool) {
        return hashExists[_docHash];
    }

    /**
     * @dev Get documents owned by a specific address
     * @param _owner The owner address
     * @return Array of document IDs
     */
    function getDocumentsByOwner(address _owner) 
        external 
        view 
        returns (uint256[] memory) 
    {
        uint256[] memory tempIds = new uint256[](documentCounter);
        uint256 count = 0;

        for (uint256 i = 1; i <= documentCounter; i++) {
            if (documents[i].owner == _owner) {
                tempIds[count] = i;
                count++;
            }
        }

        uint256[] memory result = new uint256[](count);
        for (uint256 i = 0; i < count; i++) {
            result[i] = tempIds[i];
        }

        return result;
    }
}
