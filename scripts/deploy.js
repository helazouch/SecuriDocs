const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  console.log("🚀 Starting DocReviewChain deployment to Sepolia...\n");

  // Get deployer account
  const [deployer] = await hre.ethers.getSigners();
  console.log("📝 Deploying contract with account:", deployer.address);

  // Check deployer balance
  const balance = await hre.ethers.provider.getBalance(deployer.address);
  console.log("💰 Account balance:", hre.ethers.formatEther(balance), "ETH\n");

  if (balance === 0n) {
    console.error("❌ Error: Deployer account has no balance!");
    console.log("Get Sepolia test ETH from: https://sepoliafaucet.com");
    process.exit(1);
  }

  // Deploy the contract
  console.log("⏳ Deploying DocReviewChain contract...");
  const DocReviewChain = await hre.ethers.getContractFactory("DocReviewChain");
  const docReviewChain = await DocReviewChain.deploy();

  await docReviewChain.waitForDeployment();
  const contractAddress = await docReviewChain.getAddress();

  console.log("✅ DocReviewChain deployed to:", contractAddress);
  console.log("🔗 Transaction hash:", docReviewChain.deploymentTransaction().hash);
  console.log("⛽ Gas used:", docReviewChain.deploymentTransaction().gasLimit.toString());

  // Save deployment info
  const deploymentInfo = {
    network: hre.network.name,
    contractAddress: contractAddress,
    deployer: deployer.address,
    deploymentTime: new Date().toISOString(),
    transactionHash: docReviewChain.deploymentTransaction().hash,
    blockNumber: docReviewChain.deploymentTransaction().blockNumber,
  };

  const deploymentPath = path.join(__dirname, "../deployments");
  if (!fs.existsSync(deploymentPath)) {
    fs.mkdirSync(deploymentPath, { recursive: true });
  }

  fs.writeFileSync(
    path.join(deploymentPath, `${hre.network.name}.json`),
    JSON.stringify(deploymentInfo, null, 2)
  );

  console.log("\n📄 Deployment info saved to:", path.join(deploymentPath, `${hre.network.name}.json`));

  // Save contract ABI to frontend
  const artifactPath = path.join(__dirname, "../artifacts/smart-contract/DocReviewChain.sol/DocReviewChain.json");
  const artifact = JSON.parse(fs.readFileSync(artifactPath, "utf8"));

  const frontendContractPath = path.join(__dirname, "../frontend/src/contracts");
  if (!fs.existsSync(frontendContractPath)) {
    fs.mkdirSync(frontendContractPath, { recursive: true });
  }

  const contractData = {
    address: contractAddress,
    abi: artifact.abi,
    network: hre.network.name,
    chainId: (await hre.ethers.provider.getNetwork()).chainId.toString(),
  };

  fs.writeFileSync(
    path.join(frontendContractPath, "DocReviewChain.json"),
    JSON.stringify(contractData, null, 2)
  );

  console.log("📦 Contract ABI saved to frontend");

  // Wait for block confirmations before verification
  console.log("\n⏳ Waiting for 5 block confirmations...");
  await docReviewChain.deploymentTransaction().wait(5);

  console.log("\n✅ Deployment complete!");
  console.log("\n📋 Next steps:");
  console.log("1. Verify contract on Etherscan:");
  console.log(`   npx hardhat verify --network sepolia ${contractAddress}`);
  console.log("2. View on Sepolia Etherscan:");
  console.log(`   https://sepolia.etherscan.io/address/${contractAddress}`);
  console.log("3. Update frontend with contract address if needed");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Deployment failed:", error);
    process.exit(1);
  });
