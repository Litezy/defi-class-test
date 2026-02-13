// scripts/deploy.ts

import { ethers } from "hardhat";

async function main() {
  console.log("Starting deployment...\n");

  // Get the deployer account
  const [deployer] = await ethers.getSigners();
  console.log("Deploying contracts with the account:", deployer.address);
  console.log("Account balance:", (await ethers.provider.getBalance(deployer.address)).toString(), "\n");

  // Get the contract factory
  const StudentContract = await ethers.getContractFactory("StudentContract");
  
  console.log("Deploying StudentContract...");
  
  // Deploy the contract
  const studentContract = await StudentContract.deploy();
  
  // Wait for deployment to complete
  await studentContract.waitForDeployment();
  
  const contractAddress = await studentContract.getAddress();
  
  console.log("✅ StudentContract deployed successfully!");
  console.log("Contract address:", contractAddress);
  console.log("\nDeployment complete!");
}

// Execute deployment
main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });