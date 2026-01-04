"use client"

import { motion } from "framer-motion"

const STEPS = [
    { num: "01", title: "Connect", desc: "Link your Solana wallet to get started." },
    { num: "02", title: "Record", desc: "Speak naturally to train your AI Voice Model." },
    { num: "03", title: "Mint", desc: "Your voice is tokenized as a verified NFT." },
    { num: "04", title: "Earn", desc: "Get paid automatically when people talk to you." },
]

export function FlowSteps() {
    return (
        <section className="py-20 max-w-5xl mx-auto px-6">
            <div className="space-y-12 relative">
                {/* Vertical Line */}
                <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-px bg-gradient-to-b from-transparent via-purple-500 to-transparent opacity-30" />

                {STEPS.map((step, i) => (
                    <motion.div
                        key={i}
                        className={`flex flex-col md:flex-row items-center gap-8 ${i % 2 === 0 ? "md:flex-row-reverse" : ""}`}
                        initial={{ opacity: 0, x: i % 2 === 0 ? 50 : -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                    >
                        {/* Content */}
                        <div className={`flex-1 ${i % 2 === 0 ? "text-left md:text-left" : "text-left md:text-right"}`}>
                            <h3 className="text-2xl font-bold text-white mb-2">{step.title}</h3>
                            <p className="text-gray-400">{step.desc}</p>
                        </div>

                        {/* Number Bubble */}
                        <div className="relative z-10 w-12 h-12 rounded-full bg-black border border-purple-500 flex items-center justify-center font-bold text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.5)]">
                            {step.num}
                        </div>

                        {/* Spacer */}
                        <div className="flex-1 hidden md:block" />
                    </motion.div>
                ))}
            </div>
        </section>
    )
}
