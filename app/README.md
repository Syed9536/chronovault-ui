# ChronoVault ⏳💀
> **Zama FHEVM Powered: The Encrypted Dead Man's Switch**

## 🏆 Introduction
**ChronoVault** is a privacy-first decentralized application built for the Zama Bounty Track (Dec 2025). It solves the problem of digital inheritance without compromising security.

It allows users to encrypt sensitive secrets (like Wallet Seed Phrases, Wills, or Passwords) using **Fully Homomorphic Encryption (FHE)**. The contract enforces a "Dead Man's Switch" logic: if the owner stops "Pinging" (checking in), the secret is securely transferred to a beneficiary.

## ✨ Key Features
- **🔒 Zero-Knowledge Storage:** Secrets are encrypted on the client side. Even the blockchain nodes cannot see the data.
- **⏱️ Time-Based FHE Logic:** Uses `TFHE.gt` (Greater Than) to validate inactivity time completely on-chain without revealing timestamps.
- **🛡️ 2-Step Fail-Safe:** Includes a "Grace Period" mechanism. Owners can veto unauthorized claims within 48 hours.
- **🎨 Cyberpunk UI:** A fully immersive 3D interface built with Next.js and Framer Motion.

## 🛠 Tech Stack
- **Smart Contract:** Solidity v0.8.24 + `fhevm` library.
- **Frontend:** Next.js (App Router), TailwindCSS, Framer Motion.
- **Testing:** Hardhat + `fhevm-core-mock`.

## 🚀 Quick Start

### 1. Installation
Clone the repo and install dependencies:
\`\`\`bash
git clone https://github.com/YOUR_USERNAME/chronovault.git
cd chronovault
npm install
\`\`\`

### 2. Run Tests (Crucial)
We have implemented critical test cases for the "Failed Heist" and "Success" scenarios:
\`\`\`bash
npx hardhat test
\`\`\`

## 🎥 Demo
[Link to Live Demo goes here]

## 📜 License
MIT