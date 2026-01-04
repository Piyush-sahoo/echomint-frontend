"use client"

import { motion } from "framer-motion"
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui"
import { useWallet } from "@solana/wallet-adapter-react"
import { useRouter } from "next/navigation"
import { ArrowRight } from "lucide-react"

export function Hero() {
    const { connected } = useWallet()
    const router = useRouter()

    return (
        <div className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden">
            {/* Ambient Background */}
            <motion.div
                className="absolute inset-0 z-0 opacity-40"
                animate={{
                    background: [
                        "radial-gradient(circle at 50% 50%, #581c87 0%, transparent 50%)",
                        "radial-gradient(circle at 60% 40%, #1e3a8a 0%, transparent 50%)",
                        "radial-gradient(circle at 40% 60%, #581c87 0%, transparent 50%)"
                    ]
                }}
                transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
            />

            <div className="z-10 max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm text-purple-300 backdrop-blur-sm">
                        ✨ Redefining Social Voice
                    </span>
                </motion.div>

                <motion.h1
                    className="text-7xl md:text-9xl font-black mt-6 tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-gray-500"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    EchoMint
                </motion.h1>

                <motion.p
                    className="text-xl md:text-2xl text-gray-400 mt-6 max-w-2xl mx-auto"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                >
                    Turn your voice into a liquid asset.
                    <br />
                    <span className="text-white">Speak. Mint. Earn.</span>
                </motion.p>

                <motion.div
                    className="mt-10 flex flex-col items-center gap-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    <div className="scale-110 hover:scale-115 transition-transform duration-300">
                        <WalletMultiButton />
                    </div>

                    {connected && (
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => router.push("/home")}
                            className="mt-4 px-8 py-3 bg-white text-black rounded-full font-bold flex items-center gap-2"
                        >
                            Enter App <ArrowRight size={20} />
                        </motion.button>
                    )}
                </motion.div>
            </div>
        </div>
    )
}
