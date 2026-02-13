// scripts/deploy.ts

import { ethers } from "hardhat";
import * as dotenv from "dotenv";

dotenv.config();

async function main() {
  console.log("Starting deployment...\n");

  // Get the deployer account from private key explicitly
  const privateKey = process.env.PRIVATE_KEY;
  
  if (!privateKey) {
    throw new Error("❌ PRIVATE_KEY not found in .env file");
  }

  // Create wallet from private key
  const provider = new ethers.JsonRpcProvider("https://rpc.test2.btcs.network");
  const wallet = new ethers.Wallet(privateKey, provider);
  
  console.log("Deploying contracts with the account:", wallet.address);
  
  const balance = await provider.getBalance(wallet.address);
  console.log("Account balance:", ethers.formatEther(balance), "CORE\n");

  // Get the contract factory connected to the wallet
  const StudentContract = await ethers.getContractFactory("StudentContract", wallet);
  
  console.log("Deploying StudentContract...");
  
  // Deploy the contract
  const studentContract = await StudentContract.deploy();
  
  // Wait for deployment to complete
  await studentContract.waitForDeployment();
  
  const contractAddress = await studentContract.getAddress();
  
  console.log("✅ StudentContract deployed successfully!");
  console.log("Contract address:", contractAddress);
  console.log("Deployer address:", wallet.address);
  console.log("Block explorer:", `https://scan.test2.btcs.network/address/${contractAddress}`);
  console.log("\nDeployment complete!");
}

// Execute deployment
main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Deployment failed:");
    console.error(error);
    process.exit(1);
  });