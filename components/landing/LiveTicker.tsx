"use client"

import { motion } from "framer-motion"

const TICKER_ITEMS = [
    "🚀 @ElonMuskAI minted 'Mars Strategy' (+0.5 SOL)",
    "💎 @SatoshiVoice sold for 12.5 SOL",
    "🎵 New Voice Model: 'Philosopher' added",
    "🔥 @CryptoKing reached Legend Tier",
    "🎙️ 500+ minutes recorded today",
    "💰 Total Protocol Revenue: 1,240 SOL",
]

export function LiveTicker() {
    return (
        <div className="w-full bg-purple-900/20 border-y border-white/5 overflow-hidden py-3 backdrop-blur-md">
            <div className="flex w-[200%]">
                <motion.div
                    className="flex min-w-full justify-around gap-8 px-4"
                    animate={{ x: ["0%", "-100%"] }}
                    transition={{ repeat: Infinity, ease: "linear", duration: 25 }}
                >
                    {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
                        <span key={i} className="text-sm font-mono text-purple-200 whitespace-nowrap flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                            {item}
                        </span>
                    ))}
                </motion.div>
                <motion.div
                    className="flex min-w-full justify-around gap-8 px-4"
                    animate={{ x: ["0%", "-100%"] }}
                    transition={{ repeat: Infinity, ease: "linear", duration: 25 }}
                >
                    {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
                        <span key={`dup-${i}`} className="text-sm font-mono text-purple-200 whitespace-nowrap flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                            {item}
                        </span>
                    ))}
                </motion.div>
            </div>
        </div>
    )
}
