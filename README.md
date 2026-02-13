# Student Attendance Smart Contract

A decentralized student attendance tracking system deployed on Core Blockchain Testnet 2.

## 📄 Contract Details

| Property | Value |
|----------|-------|
| **Contract Address** | `0xd4916eD81E07d7A82A566C1ce11e17289eed78b8` |
| **Network** | Core Blockchain Testnet 2 |
| **Chain ID** | 1114 |
| **Solidity Version** | 0.8.28 |
| **Block Explorer** | [View Contract](https://scan.test2.btcs.network/address/0xd4916eD81E07d7A82A566C1ce11e17289eed78b8) |

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v18+)
- MetaMask wallet
- Test CORE tokens from [faucet](https://scan.test2.btcs.network/faucet)

### Installation
```bash
# Clone repository
git clone https://github.com/Litezy/defi-class-test.git
cd defi-class-test

# Install dependencies
npm install
```

### Configuration
Create `.env` file:
```bash
PRIVATE_KEY=0xYourPrivateKeyHere
CORESCAN_API_KEY=your_api_key_here
```

---

## 📦 Deployment
```bash
# Compile contract
npx hardhat compile

# Deploy to Core Testnet 2
npx hardhat run scripts/deploy.ts --network core

# Verify contract
npx hardhat verify --network core 0xd4916eD81E07d7A82A566C1ce11e17289eed78b8
```

---

## 💻 Usage

### Hardhat Console
```bash
npx hardhat console --network core
```
```javascript
const StudentContract = await ethers.getContractFactory("StudentContract");
const contract = StudentContract.attach("0xd4916eD81E07d7A82A566C1ce11e17289eed78b8");

// Mark attendance
await contract.markAttendance("Student123", true);

// Get attendance
const record = await contract.getAttendance("Student123");
```

### Web3 Integration
```javascript
import { ethers } from 'ethers';

const provider = new ethers.JsonRpcProvider("https://rpc.test2.btcs.network");
const contract = new ethers.Contract(
  "0xd4916eD81E07d7A82A566C1ce11e17289eed78b8",
  contractABI,
  signer
);
```

---

## 🌐 Network Information

| Parameter | Value |
|-----------|-------|
| **RPC URL** | https://rpc.test2.btcs.network |
| **Chain ID** | 1114 |
| **Symbol** | CORE |
| **Explorer** | https://scan.test2.btcs.network |
| **Faucet** | https://scan.test2.btcs.network/faucet |

### Add to MetaMask
1. Network Name: `Core Testnet 2`
2. RPC URL: `https://rpc.test2.btcs.network`
3. Chain ID: `1114`
4. Symbol: `CORE`

---

## 🧪 Testing
```bash
# Run tests
npx hardhat test

# With gas report
REPORT_GAS=true npx hardhat test

# Coverage
npx hardhat coverage
```

---

## 📚 Resources

- [Hardhat Docs](https://hardhat.org/docs)
- [Core Blockchain Docs](https://docs.coredao.org/)
- [Solidity Docs](https://docs.soliditylang.org/)

---

## 📝 License

MIT License - See [LICENSE](LICENSE) file

---

**Contract:** `0xd4916eD81E07d7A82A566C1ce11e17289eed78b8`  
**Explorer:** https://scan.test2.btcs.network/address/0xd4916eD81E07d7A82A566C1ce11e17289eed78b8

*Last Updated: February 2026*