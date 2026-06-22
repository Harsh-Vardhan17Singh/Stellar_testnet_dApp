import React from 'react'

export default function WalletCard({ address, onConnect, onDisconnect, connecting }) {
  const shortAddress = address
    ? `${address.slice(0, 6)}…${address.slice(-6)}`
    : null

  return (
    <div className="card wallet-card">
      <div className="card-label">WALLET</div>

      {!address ? (
        <div className="wallet-disconnected">
          <div className="wallet-icon">⭐</div>
          <p className="wallet-hint">Connect Freighter to get started</p>
          <button
            className="btn btn-primary"
            onClick={onConnect}
            disabled={connecting}
          >
            {connecting ? <span className="spinner" /> : 'Connect Wallet'}
          </button>
        </div>
      ) : (
        <div className="wallet-connected">
          <div className="address-row">
            <span className="dot dot-green" />
            <span className="address-text">{shortAddress}</span>
            <button
              className="copy-btn"
              title="Copy address"
              onClick={() => navigator.clipboard.writeText(address)}
            >
              ⧉
            </button>
          </div>
          <p className="address-full">{address}</p>
          <button className="btn btn-ghost" onClick={onDisconnect}>
            Disconnect
          </button>
        </div>
      )}
    </div>
  )
}
