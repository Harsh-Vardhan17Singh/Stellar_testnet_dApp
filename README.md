# Stellar White Belt — Testnet Wallet

A submission-ready Stellar White Belt project built with React + Vite and Freighter wallet integration.

## Features

- Connect / Disconnect Freighter wallet
- Fetch and display live XLM balance (Testnet)
- Send XLM transactions with optional memo
- Transaction hash display with Stellar Expert link
- Loading and error states throughout

## Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [Freighter Wallet](https://www.freighter.app/) browser extension installed and set to **Testnet**
- A funded Testnet account — use [Stellar Friendbot](https://friendbot.stellar.org/?addr=YOUR_PUBLIC_KEY)

## Setup

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
  App.jsx               # Root component, state management
  App.css               # All styles
  services/
    stellar.js          # Freighter + Stellar SDK helpers
  components/
    WalletCard.jsx      # Connect / disconnect UI
    BalanceCard.jsx     # XLM balance display
    SendPayment.jsx     # Send XLM form + result
```

## Notes

- Strictly Testnet — no Mainnet transactions possible
- Freighter must be unlocked and set to Testnet network before connecting

## Photos
<img width="1502" height="971" alt="image" src="https://github.com/user-attachments/assets/19dedc2e-f756-4f92-918a-4102dc9a2061" />

