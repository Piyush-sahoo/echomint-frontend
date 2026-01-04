"use client"

import { useState } from "react"
import { Search as SearchIcon, Loader2, User } from "lucide-react"
import { api } from "@/lib/api"
import Link from "next/link"
import { motion } from "framer-motion"

export default function SearchPage() {
    const [query, setQuery] = useState("")
    const [results, setResults] = useState<any[]>([])
    const [loading, setLoading] = useState(false)
    const [searched, setSearched] = useState(false)

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!query.trim()) return

        setLoading(true)
        setSearched(true)
        try {
            const data = await api.voice.search(query)
            setResults(data.profiles || [])
        } catch (error) {
            console.error("Search failed", error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="max-w-xl mx-auto pt-8 px-4">
            <h1 className="text-2xl font-bold mb-6">Search</h1>

            <form onSubmit={handleSearch} className="relative mb-8">
                <input
                    type="text"
                    placeholder="Search creators..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-full py-3 pl-12 pr-4 text-white focus:outline-none focus:border-purple-500 transition-colors"
                />
                <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <button
                    type="submit"
                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-xs px-3 py-1 rounded-full transition-colors"
                >
                    Search
                </button>
            </form>

            {loading && (
                <div className="flex justify-center py-10">
                    <Loader2 className="animate-spin text-purple-400" />
                </div>
            )}

            {!loading && searched && results.length === 0 && (
                <div className="text-center text-gray-500 py-10">
                    No creators found matching "{query}"
                </div>
            )}

            <div className="space-y-4">
                {results.map((profile) => (
                    <motion.div
                        key={profile.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <Link href={`/u/${profile.creator_wallet}`} className="block p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-gray-700 flex items-center justify-center overflow-hidden">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={`https://api.dicebear.com/7.x/identicon/svg?seed=${profile.creator_wallet}`}
                                        alt="Avatar"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div>
                                    <div className="font-bold">{profile.name || "Unknown Creator"}</div>
                                    <div className="text-sm text-gray-400">@{profile.creator_wallet.slice(0, 6)}</div>
                                </div>
                            </div>
                        </Link>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}
