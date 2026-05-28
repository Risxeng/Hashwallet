# HashWallet

A **client-side** cryptocurrency wallet interface for **Solana** and **Ethereum**. Generate or import a recovery phrase, derive multiple accounts, and manage keys entirely in your browser—no backend, no sign-up, and no data sent to any server.

<p align="center">
  <a href="https://github.com/Risxeng/HashWallet"><img src="https://img.shields.io/github/stars/Risxeng/HashWallet?style=social" alt="GitHub stars"></a>
  <img src="https://img.shields.io/badge/license-MIT-green" alt="License: MIT">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" alt="React 19">
  <img src="https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white" alt="Vite 7">
  <img src="https://img.shields.io/badge/ethers.js-6-627EEA" alt="ethers.js v6">
  <img src="https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js&logoColor=white" alt="Node.js 18+">
  <img src="https://img.shields.io/badge/Solana-9945FF?logo=solana&logoColor=white" alt="Solana">
  <img src="https://img.shields.io/badge/Ethereum-627EEA?logo=ethereum&logoColor=white" alt="Ethereum">
</p>

<p align="center">
  <a href="#screenshots">Screenshots</a> •
  <a href="#what-makes-hashwallet-unique">What's unique</a> •
  <a href="#getting-started">Getting started</a> •
  <a href="#license">License</a>
</p>

---

## Screenshots

<table>
  <tr>
    <td align="center" width="33%">
      <strong>Chain selection</strong><br>
      <img src="docs/screenshots/chain-selection.png" alt="HashWallet chain selection screen" width="100%">
      <br><sub>Pick Solana or Ethereum to begin</sub>
    </td>
    <td align="center" width="33%">
      <strong>Wallet dashboard</strong><br>
      <img src="docs/screenshots/wallet-dashboard.png" alt="HashWallet recovery phrase and account view" width="100%">
      <br><sub>Recovery phrase, accounts, and masked keys</sub>
    </td>
    <td align="center" width="33%">
      <strong>PIN protection</strong><br>
      <img src="docs/screenshots/pin-modal.png" alt="HashWallet PIN modal" width="100%">
      <br><sub>4-digit PIN before revealing private keys</sub>
    </td>
  </tr>
</table>

> **Tip:** After cloning, run `npm run dev` to use the live app. Replace these preview images with your own captures from `localhost:5173` if you prefer exact UI screenshots.

---

## What makes HashWallet unique

Most wallet demos focus on a single chain or require a hosted service. HashWallet is built around a few ideas that set it apart:

| Feature | Why it matters |
|--------|----------------|
| **100% in-browser** | Seed phrases, private keys, and PINs are processed locally. Nothing is uploaded or stored on a server. |
| **Dual-chain from one app** | Switch between **Solana** and **Ethereum** without leaving the UI—each chain uses the correct HD derivation paths. |
| **PIN-protected private keys** | Before an account is created, you set a **4-digit PIN**. Revealing a private key always requires that PIN again. |
| **One seed, many accounts** | A single 12- or 24-word phrase can derive **multiple accounts** (HD wallets) on the active chain. |
| **Import or generate** | Create a fresh mnemonic or import an existing phrase; both paths use the same derivation flow. |
| **Privacy by default** | Recovery phrases and private keys are **blurred** until you explicitly show or unlock them. |
| **No install required for users** | Run as a static web app (`npm run dev` / `npm run build`)—ideal for local demos and learning how wallets work. |

HashWallet is intended as a **transparent, educational** wallet UI: you can read the source, see how mnemonics and keys are derived, and understand where your secrets live (only on your device).

---

## Features

- **Chain selection** — Solana or Ethereum with a clear, chain-specific UI
- **BIP39 mnemonics** — Generate **12-word** (128-bit) or **24-word** (256-bit) recovery phrases
- **Import existing phrase** — Validate and import a 12- or 24-word seed
- **HD account derivation** — Add multiple accounts from one mnemonic
- **Per-account PIN** — Set and confirm a PIN when creating an account; verify to reveal private keys
- **Wallet cards** — Collapsible cards with public address, masked private key, and copy actions
- **Toast notifications** — Feedback for copy, errors, and actions
- **Chain switch** — Switch networks (with confirmation if wallets already exist)

---

## Tech stack

- [React](https://react.dev/) 19 + [Vite](https://vite.dev/) 7
- [ethers.js](https://docs.ethers.org/) v6 — mnemonic generation, validation, and HD derivation
- Custom Base58 encoding for Solana public/private key display

---

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+ (20+ recommended)
- npm

### Install and run

```bash
git clone https://github.com/Risxeng/HashWallet.git
cd HashWallet
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

### Other scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

---

## Project structure

```
src/
├── App.jsx                 # Root layout and composition
├── main.jsx                # React entry point
├── styles/
│   └── HashWallet.css      # Application styles
├── utils/
│   └── crypto.js           # Mnemonic & key derivation (ethers)
├── hooks/
│   └── useHashWallet.js    # Wallet state and actions
└── components/
    ├── Header.jsx
    ├── ChainSection.jsx
    ├── WalletSection.jsx
    ├── WalletCard.jsx
    ├── Toast.jsx
    └── PinModal.jsx

docs/
└── screenshots/            # README preview images
```

---

## How it works (high level)

1. **Choose a chain** — Solana or Ethereum.
2. **Create or import** — Generate a new mnemonic or paste an existing one.
3. **Set a PIN** — Required before the first account is derived; used later to reveal private keys.
4. **Manage accounts** — Add more HD-derived accounts, copy addresses/keys, collapse cards, or remove accounts.

Derivation paths (via ethers.js):

- **Ethereum:** `m/44'/60'/0'/0/{index}`
- **Solana:** `m/44'/501'/0'/0'/{index}` with Base58-encoded keys for display

---

## Security notice

> **HashWallet is not a production wallet.** It is a browser-based demo for learning and local use.

- Do **not** use it with mainnet funds or high-value keys unless you fully understand the risks.
- PINs and keys exist only in **browser memory**; refreshing or closing the tab clears unsaved state.
- There is **no** encrypted persistence, hardware wallet support, or audit.
- Anyone with access to your device or screen can compromise keys if they are visible.
- **Never share** your recovery phrase or private keys with anyone.

Use an audited, production wallet (e.g. hardware or established software wallets) for real assets.

---

## License

This project is licensed under the **MIT License**.

Copyright (c) 2026 [Risxeng](https://github.com/Risxeng)

See the full text in [LICENSE](LICENSE).

```
MIT License — free to use, modify, and distribute with attribution.
```

---

## Contributing

Issues and pull requests are welcome on [GitHub](https://github.com/Risxeng/HashWallet).

**Author:** [Risxeng](https://github.com/Risxeng)
