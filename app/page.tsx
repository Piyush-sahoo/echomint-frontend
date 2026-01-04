"use client"

import { Hero } from "@/components/landing/Hero"
import { LiveTicker } from "@/components/landing/LiveTicker"
import { FeatureGrid } from "@/components/landing/FeatureGrid"
import { FlowSteps } from "@/components/landing/FlowSteps"

export default function LandingPage() {
    return (
        <main className="min-h-screen bg-black text-white selection:bg-purple-500/30">
            <Hero />
            <LiveTicker />
            <FeatureGrid />
            <FlowSteps />

            {/* Simple Footer */}
            <footer className="py-8 border-t border-white/10 text-center text-gray-500 text-sm">
                <p>© 2026 EchoMint Protocol. Built on Solana.</p>
            </footer>
        </main>
    )
}
