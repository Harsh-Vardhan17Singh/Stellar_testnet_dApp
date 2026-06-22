import React, { useState } from 'react'
import { sendXLM } from '../services/stellar.js'
import { StrKey } from 'stellar-sdk'

const HORIZON_TESTNET = 'https://stellar.expert/explorer/testnet/tx/'

export default function SendPayment({ senderAddress, onSuccess }) {
  const [destination, setDestination] = useState('')
  const [amount, setAmount] = useState('')
  const [memo, setMemo] = useState('')
  const [status, setStatus] = useState(null) // null | 'loading' | 'success' | 'error'
  const [txHash, setTxHash] = useState(null)
  const [errorMsg, setErrorMsg] = useState('')

  if (!senderAddress) return null

  const isValidDest = destination.length > 0 && StrKey.isValidEd25519PublicKey(destination)
  const isValidAmt = parseFloat(amount) > 0
  const canSubmit = isValidDest && isValidAmt && status !== 'loading'

  async function handleSend() {
    setStatus('loading')
    setTxHash(null)
    setErrorMsg('')
    try {
      const hash = await sendXLM(senderAddress, destination, amount, memo)
      setTxHash(hash)
      setStatus('success')
      setDestination('')
      setAmount('')
      setMemo('')
      onSuccess?.()
    } catch (err) {
      setErrorMsg(err?.message || 'Transaction failed.')
      setStatus('error')
    }
  }

  return (
    <div className="card send-card">
      <div className="card-label">SEND XLM</div>

      <div className="form-group">
        <label className="form-label">Destination Address</label>
        <input
          className={`form-input ${destination && !isValidDest ? 'input-error' : ''}`}
          type="text"
          placeholder="G…"
          value={destination}
          onChange={(e) => setDestination(e.target.value.trim())}
          disabled={status === 'loading'}
          spellCheck={false}
        />
        {destination && !isValidDest && (
          <span className="field-error">Not a valid Stellar address.</span>
        )}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Amount (XLM)</label>
          <input
            className="form-input"
            type="number"
            placeholder="0.0"
            min="0.0000001"
            step="0.1"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            disabled={status === 'loading'}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Memo (optional)</label>
          <input
            className="form-input"
            type="text"
            placeholder="Note"
            maxLength={28}
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            disabled={status === 'loading'}
          />
        </div>
      </div>

      <button
        className="btn btn-primary btn-full"
        onClick={handleSend}
        disabled={!canSubmit}
      >
        {status === 'loading' ? (
          <>
            <span className="spinner" /> Signing &amp; Submitting…
          </>
        ) : (
          'Send XLM'
        )}
      </button>

      {status === 'success' && txHash && (
        <div className="tx-result tx-success">
          <span className="tx-icon">✓</span>
          <div className="tx-info">
            <p className="tx-label">Transaction confirmed</p>
            <a
              href={`${HORIZON_TESTNET}${txHash}`}
              target="_blank"
              rel="noopener noreferrer"
              className="tx-hash"
            >
              {txHash.slice(0, 16)}…{txHash.slice(-8)}
            </a>
          </div>
        </div>
      )}

      {status === 'error' && (
        <div className="tx-result tx-error">
          <span className="tx-icon">✕</span>
          <div className="tx-info">
            <p className="tx-label">Transaction failed</p>
            <p className="tx-err-msg">{errorMsg}</p>
          </div>
        </div>
      )}
    </div>
  )
}
