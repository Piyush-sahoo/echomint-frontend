"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Search, Bell, User, Mic2, PlusSquare } from "lucide-react"
import { cn } from "@/lib/utils"
import { useUIStore } from "@/store/ui-store"
import { useWallet } from "@solana/wallet-adapter-react"
import { motion } from "framer-motion"

export function Sidebar() {
    const pathname = usePathname()
    const { openInteractionModal } = useUIStore()

    const { connected, publicKey } = useWallet()

    const SIDEBAR_LINKS = [
        { icon: Home, label: "Home", href: "/home" },
        { icon: Search, label: "Search", href: "/search" },
        {
            icon: User,
            label: "Profile",
            href: connected && publicKey ? `/u/${publicKey.toString()}` : "/home"
        },
    ]

    return (
        <aside className="w-[275px] h-screen fixed left-0 top-0 border-r border-white/10 p-4 flex flex-col justify-between hidden md:flex">
            <div>
                {/* Logo */}
                <div className="px-4 py-4 mb-4">
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                        EchoMint
                    </h1>
                </div>

                {/* Nav Links */}
                <nav className="space-y-2">
                    {SIDEBAR_LINKS.map((link) => {
                        const Icon = link.icon
                        const isActive = pathname === link.href || pathname?.startsWith(link.href + "/")
                        return (
                            <motion.div
                                key={link.href}
                                whileHover={{ x: 5 }}
                                transition={{ type: "spring", stiffness: 300 }}
                            >
                                <Link
                                    href={link.href}
                                    className={cn(
                                        "flex items-center gap-4 px-4 py-3 rounded-full text-xl transition-colors hover:bg-white/10 relative",
                                        isActive ? "font-bold text-white" : "text-gray-400"
                                    )}
                                >
                                    <Icon size={26} strokeWidth={isActive ? 3 : 2} />
                                    <span>{link.label}</span>
                                </Link>
                            </motion.div>
                        )
                    })}
                </nav>

                {/* Mint Button */}
                <div className="mt-8 px-2">
                    <button
                        onClick={() => openInteractionModal()}
                        className="w-full py-3 bg-primary hover:bg-primary/90 text-white rounded-full font-bold text-lg shadow-[0_0_20px_rgba(124,58,237,0.5)] transition-all"
                    >
                        🎙️ Start Talk
                    </button>
                </div>
            </div>

            {/* User Mini Profile (Bottom) */}
            <div className="p-4 hover:bg-white/5 rounded-full cursor-pointer transition-colors flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500" />
                <div className="flex-1">
                    <div className="font-bold text-sm">
                        {connected && publicKey ? publicKey.toString().slice(0, 4) + "..." : "Connect"}
                    </div>
                </div>
            </div>
        </aside>
    )
}
