# defi-class-test
# Student Attendance Smart Contract

A decentralized student attendance tracking system deployed on Core Blockchain Testnet 2.

## 📋 Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Contract Details](#contract-details)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Deployment](#deployment)
- [Usage](#usage)
- [Contract Verification](#contract-verification)
- [Testing](#testing)
- [Network Information](#network-information)
- [Troubleshooting](#troubleshooting)

---

## 🎯 Overview

The Student Attendance Smart Contract is a blockchain-based solution for tracking and managing student attendance records in an immutable, transparent, and decentralized manner.

**Deployed Contract Address:** `0x5FbDB2315678afecb367f032d93F642f64180aa3`

**Network:** Core Blockchain Testnet 2

**Block Explorer:** https://scan.test2.btcs.network/address/0x5FbDB2315678afecb367f032d93F642f64180aa3

---

## ✨ Features

- ✅ **Immutable Records** - Attendance data stored permanently on blockchain
- ✅ **Transparent** - All records publicly verifiable
- ✅ **Decentralized** - No central authority can manipulate data
- ✅ **Tamper-Proof** - Blockchain ensures data integrity
- ✅ **Gas Optimized** - Efficient smart contract design
- ✅ **Event Logging** - Real-time tracking of attendance actions

---

## 📄 Contract Details

| Property | Value |
|----------|-------|
| **Contract Address** | `0x5FbDB2315678afecb367f032d93F642f64180aa3` |
| **Network** | Core Blockchain Testnet 2 |
| **Chain ID** | 1114 |
| **Solidity Version** | 0.8.28 |
| **Compiler** | Optimized (200 runs) |
| **License** | MIT |

---

## 🔧 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18.0.0 or higher)
- **npm** or **yarn**
- **Git**
- **MetaMask** or another Web3 wallet
```bash
# Check Node.js version
node --version

# Check npm version
npm --version
```

---

## 📦 Installation

### 1. Clone the Repository
```bash
git clone <your-repository-url>
cd student-attendance-contract
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Install Hardhat (if not included)
```bash
npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox
```

---

## ⚙️ Configuration

### 1. Create Environment File

Create a `.env` file in the project root:
```bash
touch .env
```

### 2. Add Configuration Variables
```bash
# .env

# Your wallet private key (KEEP THIS SECRET!)
PRIVATE_KEY=0x1234567890abcdef...

# Core Blockchain Testnet 2 Explorer API Key (optional for verification)
CORESCAN_API_KEY=your_api_key_here
```

⚠️ **IMPORTANT:** 
- Never commit your `.env` file to version control
- Use a testnet wallet with test tokens only
- Keep your private key secure

### 3. Verify `.gitignore`

Ensure your `.gitignore` includes:
```bash
# .gitignore
.env
.env.local
.env.*.local
node_modules/
artifacts/
cache/
typechain-types/
coverage/
```

---

## 🚀 Deployment

### Step 1: Get Test Tokens

Get Core Testnet 2 tokens from the faucet:

🔗 **Faucet:** https://scan.test2.btcs.network/faucet

1. Visit the faucet
2. Enter your wallet address
3. Request test tokens
4. Wait for confirmation

### Step 2: Compile Contract
```bash
npx hardhat compile
```

Expected output:
```
Compiling 1 file with 0.8.28
Compilation finished successfully
```

### Step 3: Deploy to Core Testnet 2
```bash
npx hardhat run scripts/deploy.ts --network core
```

Expected output:
```
Starting deployment...

Deploying contracts with the account: 0x...
Account balance: 1000000000000000000

Deploying StudentContract...
✅ StudentContract deployed successfully!
Contract address: 0x5FbDB2315678afecb367f032d93F642f64180aa3

Deployment complete!
```

### Step 4: Save Contract Address

Copy the deployed contract address and save it for future reference.

---

## 💻 Usage

### Interacting with the Contract

#### Using Hardhat Console
```bash
npx hardhat console --network core
```
```javascript
// Get contract instance
const StudentContract = await ethers.getContractFactory("StudentContract");
const contract = StudentContract.attach("0x5FbDB2315678afecb367f032d93F642f64180aa3");

// Example: Mark attendance (adjust based on your contract functions)
const tx = await contract.markAttendance("Student123", true);
await tx.wait();
console.log("Attendance marked!");

// Example: Get attendance record
const record = await contract.getAttendance("Student123");
console.log("Attendance:", record);
```

#### Using Ethers.js in a Script
```typescript
// scripts/interact.ts
import { ethers } from "hardhat";

async function main() {
  const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
  
  const StudentContract = await ethers.getContractFactory("StudentContract");
  const contract = StudentContract.attach(contractAddress);
  
  // Mark attendance
  const tx = await contract.markAttendance("Student001", true);
  await tx.wait();
  
  console.log("✅ Attendance marked successfully!");
}

main().catch(console.error);
```

Run the script:
```bash
npx hardhat run scripts/interact.ts --network core
```

#### Using Web3 Frontend
```javascript
// Example with ethers.js in React/Next.js
import { ethers } from 'ethers';

const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
const contractABI = [...]; // Your contract ABI

// Connect to Core Testnet 2
const provider = new ethers.JsonRpcProvider("https://rpc.test2.btcs.network");
const signer = await provider.getSigner();

// Create contract instance
const contract = new ethers.Contract(contractAddress, contractABI, signer);

// Mark attendance
const tx = await contract.markAttendance("Student001", true);
await tx.wait();
```

---

## ✅ Contract Verification

### Verify on Core Blockchain Explorer
```bash
npx hardhat verify --network core 0x5FbDB2315678afecb367f032d93F642f64180aa3
```

If your contract has constructor arguments:
```bash
npx hardhat verify --network core 0x5FbDB2315678afecb367f032d93F642f64180aa3 "Constructor Arg 1" "Constructor Arg 2"
```

### Manual Verification

1. Go to https://scan.test2.btcs.network/address/0x5FbDB2315678afecb367f032d93F642f64180aa3
2. Click "Contract" tab
3. Click "Verify and Publish"
4. Select:
   - Compiler: `0.8.28`
   - Optimization: `Yes` (200 runs)
5. Paste your contract source code
6. Submit

---

## 🧪 Testing

### Run All Tests
```bash
npx hardhat test
```

### Run Specific Test File
```bash
npx hardhat test test/StudentContract.test.ts
```

### Run Tests with Gas Report
```bash
REPORT_GAS=true npx hardhat test
```

### Run Tests with Coverage
```bash
npx hardhat coverage
```

---

## 🌐 Network Information

### Core Blockchain Testnet 2

| Parameter | Value |
|-----------|-------|
| **Network Name** | Core Blockchain Testnet 2 |
| **RPC URL** | https://rpc.test2.btcs.network |
| **Chain ID** | 1114 |
| **Currency Symbol** | CORE |
| **Block Explorer** | https://scan.test2.btcs.network |
| **Faucet** | https://scan.test2.btcs.network/faucet |

### Add to MetaMask

1. Open MetaMask
2. Click Network dropdown
3. Click "Add Network"
4. Enter the following:
   - **Network Name:** Core Testnet 2
   - **RPC URL:** https://rpc.test2.btcs.network
   - **Chain ID:** 1114
   - **Currency Symbol:** CORE
   - **Block Explorer:** https://scan.test2.btcs.network
5. Click "Save"

---

## 📁 Project Structure
```
student-attendance-contract/
├── contracts/
│   └── StudentContract.sol      # Main smart contract
├── scripts/
│   ├── deploy.ts                # Deployment script
│   └── interact.ts              # Interaction examples
├── test/
│   └── StudentContract.test.ts  # Contract tests
├── hardhat.config.ts            # Hardhat configuration
├── .env                         # Environment variables (DO NOT COMMIT)
├── .gitignore                   # Git ignore file
├── package.json                 # Project dependencies
├── tsconfig.json                # TypeScript config
└── README.md                    # This file
```

---

## 🔍 Troubleshooting

### Issue: "Insufficient funds for gas"

**Solution:**
- Get more test tokens from the faucet: https://scan.test2.btcs.network/faucet
- Check your wallet balance on the explorer

### Issue: "Nonce too high"

**Solution:**
```bash
# Reset your account nonce in MetaMask
# Settings > Advanced > Reset Account
```

### Issue: "Network request failed"

**Solution:**
- Check your internet connection
- Verify RPC URL is correct: `https://rpc.test2.btcs.network`
- Try again after a few minutes (network might be congested)

### Issue: "Transaction reverted"

**Solution:**
- Check your contract logic
- Ensure you're sending correct parameters
- Review error messages in the transaction on block explorer

### Issue: "Private key not found"

**Solution:**
- Ensure `.env` file exists in project root
- Verify `PRIVATE_KEY` is set correctly
- Check private key starts with `0x`

---

## 📚 Additional Resources

### Documentation
- **Hardhat Docs:** https://hardhat.org/docs
- **Ethers.js Docs:** https://docs.ethers.org/v6/
- **Solidity Docs:** https://docs.soliditylang.org/

### Core Blockchain
- **Official Website:** https://coredao.org/
- **Developer Docs:** https://docs.coredao.org/
- **GitHub:** https://github.com/coredao-org

### Learning Resources
- **Solidity by Example:** https://solidity-by-example.org/
- **Smart Contract Programmer:** https://www.youtube.com/c/SmartContractProgrammer
- **CryptoZombies:** https://cryptozombies.io/

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👤 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- Twitter: [@yourusername](https://twitter.com/yourusername)

---

## ⚠️ Disclaimer

This smart contract is deployed on a **testnet** for educational and testing purposes only. Do not use real funds or deploy to mainnet without proper security audits.

---

## 🙏 Acknowledgments

- Core Blockchain team for the testnet infrastructure
- OpenZeppelin for secure smart contract libraries
- Hardhat team for excellent development tools

---

**Contract Address:** `0x5FbDB2315678afecb367f032d93F642f64180aa3`

**Explorer:** https://scan.test2.btcs.network/address/0x5FbDB2315678afecb367f032d93F642f64180aa3

---

*Last Updated: February 2026*
