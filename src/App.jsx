import React, { useState, useEffect, useCallback } from 'react'
import './App.css'
import { connectWallet, fetchBalance, checkFreighter } from './services/stellar.js'
import WalletCard from './components/WalletCard.jsx'
import BalanceCard from './components/BalanceCard.jsx'
import SendPayment from './components/SendPayment.jsx'

export default function App() {
  const [address, setAddress] = useState(null)
  const [balance, setBalance] = useState(null)
  const [connecting, setConnecting] = useState(false)
  const [balanceLoading, setBalanceLoading] = useState(false)
  const [globalError, setGlobalError] = useState(null)

  const loadBalance = useCallback(async (addr) => {
    if (!addr) return
    setBalanceLoading(true)
    try {
      const bal = await fetchBalance(addr)
      setBalance(bal)
    } catch {
      setBalance('Error')
    } finally {
      setBalanceLoading(false)
    }
  }, [])

  async function handleConnect() {
    setConnecting(true)
    setGlobalError(null)
    try {
      await checkFreighter()
      const addr = await connectWallet()
      setAddress(addr)
      await loadBalance(addr)
    } catch (err) {
      setGlobalError(err.message || 'Could not connect wallet.')
    } finally {
      setConnecting(false)
    }
  }

  function handleDisconnect() {
    setAddress(null)
    setBalance(null)
    setGlobalError(null)
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-star">✦</span>
            <span className="logo-text">Stellar</span>
            <span className="logo-badge">TESTNET</span>
          </div>
        </div>
      </header>

      <main className="app-main">
        {globalError && (
          <div className="global-error">
            <span>⚠</span> {globalError}
          </div>
        )}

        <div className="grid">
          <WalletCard
            address={address}
            onConnect={handleConnect}
            onDisconnect={handleDisconnect}
            connecting={connecting}
          />
          <BalanceCard
            address={address}
            balance={balance}
            loading={balanceLoading}
            onRefresh={() => loadBalance(address)}
          />
          <SendPayment
            senderAddress={address}
            onSuccess={() => loadBalance(address)}
          />
        </div>
      </main>

      <footer className="app-footer">
        <p>Running on Stellar Testnet · Powered by Freighter</p>
      </footer>
    </div>
  )
}
