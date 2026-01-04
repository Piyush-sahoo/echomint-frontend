"use client"

import { motion } from "framer-motion"
import { Mic2, Coins, Globe } from "lucide-react"

const FEATURES = [
    {
        icon: Mic2,
        title: "Voice as NFT",
        desc: "Every interaction is minted as a unique digital asset on Solana.",
        color: "bg-purple-500"
    },
    {
        icon: Coins,
        title: "Instant Liquidity",
        desc: "Earn SOL immediately when others interact with your voice agent.",
        color: "bg-green-500"
    },
    {
        icon: Globe,
        title: "Global Influence",
        desc: "Build your AI legacy. Your model lives forever on the blockchain.",
        color: "bg-blue-500"
    }
]

export function FeatureGrid() {
    return (
        <section className="py-32 px-6 max-w-7xl mx-auto">
            <motion.h2
                className="text-4xl font-bold text-center mb-16"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
            >
                Why EchoMint?
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {FEATURES.map((feat, i) => (
                    <motion.div
                        key={i}
                        className="bg-zinc-900/50 border border-white/10 p-8 rounded-3xl relative overflow-hidden group"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.2 }}
                        whileHover={{ y: -10 }}
                        viewport={{ once: true }}
                    >
                        {/* Glow Effect */}
                        <div className={`absolute top-0 right-0 w-32 h-32 ${feat.color} rounded-full blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity`} />

                        <div className={`w-14 h-14 rounded-2xl ${feat.color}/20 flex items-center justify-center mb-6`}>
                            <feat.icon className={`text-white w-7 h-7`} />
                        </div>

                        <h3 className="text-xl font-bold mb-3">{feat.title}</h3>
                        <p className="text-gray-400 leading-relaxed">
                            {feat.desc}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    )
}
