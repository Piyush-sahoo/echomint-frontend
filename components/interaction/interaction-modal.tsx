"use client"

import { useState, useRef, useEffect } from "react"
import { useUIStore } from "@/store/ui-store"
import { Mic2, X, Play, Square, UploadCloud, CheckCircle2, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { useWallet, useConnection } from "@solana/wallet-adapter-react"
import { Transaction, SystemProgram, PublicKey, LAMPORTS_PER_SOL } from "@solana/web3.js"

// Treasury wallet (Devnet burner for testing)
const TREASURY_WALLET = new PublicKey("Gh9ZwEmdLJ8DscKNTkTqPbNwLNNBjuSzaG9Vp2KGtKJr")

export function InteractionModal() {
    const { isInteractionModalOpen, closeInteractionModal, interactionTarget } = useUIStore()
    const { publicKey, sendTransaction } = useWallet()
    const { connection } = useConnection()
    const [step, setStep] = useState<"fee" | "record" | "minting" | "success">("fee")
    const [paying, setPaying] = useState(false)
    const [paymentError, setPaymentError] = useState<string | null>(null)
    const [recording, setRecording] = useState(false)
    const [audioBlob, setAudioBlob] = useState<Blob | null>(null)
    const [duration, setDuration] = useState(0)

    // Media Recorder Refs
    const mediaRecorderRef = useRef<MediaRecorder | null>(null)
    const chunksRef = useRef<Blob[]>([])
    const timerRef = useRef<NodeJS.Timeout>()

    // Reset state on open
    useEffect(() => {
        if (isInteractionModalOpen) {
            setStep("fee")
            setAudioBlob(null)
            setDuration(0)
        }
    }, [isInteractionModalOpen])

    if (!isInteractionModalOpen) return null

    const targetUser = interactionTarget?.username || "Global Agent"

    // --- Actions ---

    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
            const mediaRecorder = new MediaRecorder(stream)
            mediaRecorderRef.current = mediaRecorder
            chunksRef.current = []

            mediaRecorder.ondataavailable = (e) => {
                if (e.data.size > 0) chunksRef.current.push(e.data)
            }

            mediaRecorder.onstop = () => {
                const blob = new Blob(chunksRef.current, { type: 'audio/webm' })
                setAudioBlob(blob)
                stream.getTracks().forEach(track => track.stop())
            }

            mediaRecorder.start()
            setRecording(true)

            // Timer
            const start = Date.now()
            timerRef.current = setInterval(() => {
                setDuration(Math.floor((Date.now() - start) / 1000))
            }, 1000)

        } catch (err) {
            console.error("Mic error", err)
            alert("Could not access microphone")
        }
    }

    const stopRecording = () => {
        if (mediaRecorderRef.current && recording) {
            mediaRecorderRef.current.stop()
            setRecording(false)
            clearInterval(timerRef.current)
        }
    }

    const handleMint = async () => {
        if (!audioBlob || !publicKey) return

        setStep("minting")

        try {
            // Create FormData for file upload
            const formData = new FormData()
            formData.append("file", audioBlob, "recording.webm")
            formData.append("creator_wallet", interactionTarget?.username || publicKey.toString())
            formData.append("user_wallet", publicKey.toString())
            formData.append("duration_seconds", duration.toString())

            // Call the mint-with-upload endpoint
            const response = await fetch("http://localhost:8000/api/v1/nft/nft/mint-with-upload", {
                method: "POST",
                body: formData,
            })

            if (!response.ok) {
                const error = await response.json()
                throw new Error(error.detail || "Minting failed")
            }

            const result = await response.json()
            console.log("NFT Minted!", result)

            setStep("success")
        } catch (error: any) {
            console.error("Minting failed:", error)
            alert(`Minting failed: ${error.message}`)
            setStep("record")
        }
    }

    // Payment Handler - Real SOL Transfer
    const handlePayment = async () => {
        if (!publicKey) {
            setPaymentError("Please connect your wallet first.")
            return
        }
        setPaying(true)
        setPaymentError(null)

        try {
            const lamports = 0.015 * LAMPORTS_PER_SOL // 0.015 SOL

            const transaction = new Transaction().add(
                SystemProgram.transfer({
                    fromPubkey: publicKey,
                    toPubkey: TREASURY_WALLET,
                    lamports,
                })
            )

            const signature = await sendTransaction(transaction, connection)
            console.log("Payment Tx Sent:", signature)

            // Wait for confirmation
            await connection.confirmTransaction(signature, "confirmed")
            console.log("Payment Confirmed!")

            // Move to record step
            setStep("record")
        } catch (error: any) {
            console.error("Payment failed:", error)
            setPaymentError(error?.message || "Transaction failed. Please try again.")
        } finally {
            setPaying(false)
        }
    }

    // --- Steps UI ---

    const renderFeeStep = () => (
        <div className="space-y-6">
            <div className="text-center space-y-2">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 mx-auto" />
                <h2 className="text-2xl font-bold">Talk to {targetUser}</h2>
                <p className="text-gray-400">Mint a permanent voice interaction.</p>
            </div>

            <div className="bg-white/5 rounded-xl p-4 space-y-3">
                <div className="flex justify-between">
                    <span>Base Fee</span>
                    <span className="font-mono">0.010 SOL</span>
                </div>
                <div className="flex justify-between text-yellow-500">
                    <span>Influence Fee (Legend)</span>
                    <span className="font-mono">+0.005 SOL</span>
                </div>
                <div className="h-px bg-white/10" />
                <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>0.015 SOL</span>
                </div>
            </div>

            {paymentError && (
                <div className="text-red-400 text-sm text-center">{paymentError}</div>
            )}

            <button
                onClick={handlePayment}
                disabled={paying || !publicKey}
                className="w-full py-4 bg-primary hover:bg-primary/90 text-white rounded-full font-bold text-lg disabled:opacity-50 flex items-center justify-center gap-2"
            >
                {paying ? (
                    <>
                        <Loader2 className="animate-spin" size={20} /> Confirming Payment...
                    </>
                ) : !publicKey ? (
                    "Connect Wallet First"
                ) : (
                    "Confirm & Pay 0.015 SOL 🎙️"
                )}
            </button>
        </div>
    )

    const renderRecordStep = () => (
        <div className="space-y-8 text-center">
            <div className="relative h-32 flex items-center justify-center">
                {/* Visualizer Animation */}
                {recording && (
                    <div className="flex gap-1 h-16 items-center">
                        {[...Array(10)].map((_, i) => (
                            <div key={i} className="w-2 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.1}s`, height: '100%' }} />
                        ))}
                    </div>
                )}
                {!recording && !audioBlob && <div className="text-gray-500">Ready to record...</div>}
                {!recording && audioBlob && <div className="text-green-500 font-bold text-xl">Recording Complete ({duration}s)</div>}
            </div>

            <div className="flex justify-center gap-4">
                {!audioBlob ? (
                    <button
                        onClick={recording ? stopRecording : startRecording}
                        className={cn(
                            "w-20 h-20 rounded-full flex items-center justify-center transition-all",
                            recording ? "bg-red-500 animate-pulse" : "bg-primary hover:scale-105"
                        )}
                    >
                        {recording ? <Square fill="white" size={32} /> : <Mic2 size={32} />}
                    </button>
                ) : (
                    <>
                        <button
                            onClick={() => { setAudioBlob(null); setDuration(0); }}
                            className="px-6 py-2 rounded-full border border-white/20 hover:bg-white/10"
                        >
                            Retry
                        </button>
                        <button
                            onClick={handleMint}
                            className="px-8 py-2 rounded-full bg-green-500 hover:bg-green-600 font-bold"
                        >
                            Mint NFT 🚀
                        </button>
                    </>
                )}
            </div>
        </div>
    )

    const renderMintingStep = () => (
        <div className="text-center space-y-6 py-8">
            <UploadCloud size={64} className="mx-auto text-blue-400 animate-bounce" />
            <h2 className="text-2xl font-bold">Minting your Voice NFT...</h2>
            <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 animate-[width_2s_ease-in-out_infinite] w-1/2" />
            </div>
            <p className="text-gray-400 text-sm">Uploading to S3 • Verifying Solana Tx • Indexing</p>
        </div>
    )

    const renderSuccessStep = () => (
        <div className="text-center space-y-6 py-8">
            <CheckCircle2 size={80} className="mx-auto text-green-500" />
            <h2 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
                Minted Successfully!
            </h2>
            <div className="bg-white/5 p-4 rounded-xl">
                <p className="text-gray-400">You earned <span className="text-white font-bold">+5 Influence</span></p>
                <p className="text-gray-400">See it on your profile or feed.</p>
            </div>
            <button
                onClick={closeInteractionModal}
                className="w-full py-3 bg-white text-black font-bold rounded-full hover:bg-gray-200"
            >
                Done
            </button>
        </div>
    )

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-zinc-900 border border-white/10 w-full max-w-md rounded-3xl p-6 shadow-2xl relative animate-in zoom-in-95 duration-200">
                <button
                    onClick={closeInteractionModal}
                    className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-full"
                >
                    <X size={20} />
                </button>

                {step === "fee" && renderFeeStep()}
                {step === "record" && renderRecordStep()}
                {step === "minting" && renderMintingStep()}
                {step === "success" && renderSuccessStep()}
            </div>
        </div>
    )
}
