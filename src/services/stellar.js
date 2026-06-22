import {
  isConnected,
  isAllowed,
  getAddress,
  requestAccess,
  signTransaction,
} from '@stellar/freighter-api'
import {
  Horizon,
  Networks,
  TransactionBuilder,
  Operation,
  Asset,
  BASE_FEE,
} from 'stellar-sdk'

const HORIZON_URL = 'https://horizon-testnet.stellar.org'
const NETWORK_PASSPHRASE = Networks.TESTNET

export const server = new Horizon.Server(HORIZON_URL)

export async function checkFreighter() {
  const connected = await isConnected()
  if (!connected?.isConnected) throw new Error('Freighter not installed.')
  return true
}

export async function connectWallet() {
  await checkFreighter()
  const allowed = await isAllowed()
  if (!allowed?.isAllowed) {
    await requestAccess()
  }
  const result = await getAddress()
  if (result?.error) throw new Error(result.error)
  return result.address
}

export async function getPublicKey() {
  const result = await getAddress()
  if (result?.error) throw new Error(result.error)
  return result.address
}

export async function fetchBalance(publicKey) {
  const account = await server.loadAccount(publicKey)
  const xlm = account.balances.find((b) => b.asset_type === 'native')
  return xlm ? parseFloat(xlm.balance).toFixed(7) : '0.0000000'
}

export async function sendXLM(senderPublicKey, destinationId, amount, memo = '') {
  const sourceAccount = await server.loadAccount(senderPublicKey)

  let txBuilder = new TransactionBuilder(sourceAccount, {
    fee: BASE_FEE,
    networkPassphrase: NETWORK_PASSPHRASE,
  }).addOperation(
    Operation.payment({
      destination: destinationId,
      asset: Asset.native(),
      amount: amount.toString(),
    })
  )

  if (memo.trim()) {
    const { Memo } = await import('stellar-sdk')
    txBuilder = txBuilder.addMemo(Memo.text(memo.trim()))
  }

  const transaction = txBuilder.setTimeout(30).build()
  const xdr = transaction.toXDR()

  const signResult = await signTransaction(xdr, {
    networkPassphrase: NETWORK_PASSPHRASE,
  })

  if (signResult?.error) throw new Error(signResult.error)

  const { TransactionBuilder: TB } = await import('stellar-sdk')
  const signedTx = TB.fromXDR(signResult.signedTxXdr, NETWORK_PASSPHRASE)
  const response = await server.submitTransaction(signedTx)
  return response.hash
}
