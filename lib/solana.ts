/**
 * Solana transaction helper functions
 * Used for building and sending transactions from the frontend
 */

import {
    Connection,
    PublicKey,
    Transaction,
    TransactionInstruction,
    SystemProgram,
    LAMPORTS_PER_SOL,
} from '@solana/web3.js'
import { WalletContextState } from '@solana/wallet-adapter-react'

// Devnet connection
const DEVNET_RPC = 'https://api.devnet.solana.com'

/**
 * Get a connection to Solana
 */
export function getConnection(): Connection {
    return new Connection(DEVNET_RPC, 'confirmed')
}

/**
 * Build a transaction from instruction data returned by backend
 */
export async function buildTransaction(
    connection: Connection,
    feePayer: PublicKey,
    instructionData: {
        program_id: string
        accounts: Array<{
            pubkey: string
            is_mut: boolean
            is_signer: boolean
        }>
        data?: number[]
    }
): Promise<Transaction> {
    const transaction = new Transaction()

    // Build the instruction
    const keys = instructionData.accounts.map((acc) => ({
        pubkey: new PublicKey(acc.pubkey),
        isSigner: acc.is_signer,
        isWritable: acc.is_mut,
    }))

    const instruction = new TransactionInstruction({
        keys,
        programId: new PublicKey(instructionData.program_id),
        data: instructionData.data ? Buffer.from(instructionData.data) : Buffer.alloc(0),
    })

    transaction.add(instruction)

    // Get recent blockhash
    const { blockhash } = await connection.getLatestBlockhash()
    transaction.recentBlockhash = blockhash
    transaction.feePayer = feePayer

    return transaction
}

/**
 * Sign and send a transaction using the wallet adapter
 */
export async function signAndSendTransaction(
    wallet: WalletContextState,
    transaction: Transaction
): Promise<string> {
    if (!wallet.signTransaction || !wallet.publicKey) {
        throw new Error('Wallet not connected')
    }

    const connection = getConnection()

    // Sign the transaction
    const signedTransaction = await wallet.signTransaction(transaction)

    // Send the transaction
    const signature = await connection.sendRawTransaction(signedTransaction.serialize())

    // Confirm the transaction
    await connection.confirmTransaction(signature, 'confirmed')

    return signature
}

/**
 * Build and send a SOL transfer (for testing)
 */
export async function sendSolTransfer(
    wallet: WalletContextState,
    to: string,
    amountSol: number
): Promise<string> {
    if (!wallet.publicKey) {
        throw new Error('Wallet not connected')
    }

    const connection = getConnection()
    const transaction = new Transaction()

    transaction.add(
        SystemProgram.transfer({
            fromPubkey: wallet.publicKey,
            toPubkey: new PublicKey(to),
            lamports: amountSol * LAMPORTS_PER_SOL,
        })
    )

    const { blockhash } = await connection.getLatestBlockhash()
    transaction.recentBlockhash = blockhash
    transaction.feePayer = wallet.publicKey

    return signAndSendTransaction(wallet, transaction)
}

/**
 * Get SOL balance for a wallet
 */
export async function getBalance(wallet: string): Promise<number> {
    const connection = getConnection()
    const balance = await connection.getBalance(new PublicKey(wallet))
    return balance / LAMPORTS_PER_SOL
}

console.log('✅ Solana helpers loaded')
