import React from 'react'

export default function BalanceCard({ balance, loading, onRefresh, address }) {
  if (!address) return null

  return (
    <div className="card balance-card">
      <div className="card-label">BALANCE</div>

      {loading ? (
        <div className="balance-loading">
          <span className="spinner spinner-lg" />
        </div>
      ) : (
        <div className="balance-display">
          <span className="balance-amount">{balance ?? '—'}</span>
          <span className="balance-unit">XLM</span>
        </div>
      )}

      <div className="balance-meta">
        <span className="network-badge">TESTNET</span>
        <button className="refresh-btn" onClick={onRefresh} disabled={loading} title="Refresh balance">
          ↻
        </button>
      </div>
    </div>
  )
}
