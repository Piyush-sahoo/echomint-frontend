"use client"

import { useEffect, useState } from "react"
import { VoiceCard, VoiceCardProps } from "@/components/feed/voice-card"
import { StaggerList, FadeInItem } from "@/components/ui/motion"
import { api } from "@/lib/api"
import { Loader2 } from "lucide-react"

export default function HomePage() {
    const [posts, setPosts] = useState<VoiceCardProps[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        loadFeed()
    }, [])

    const loadFeed = async () => {
        try {
            const data = await api.feed.list()
            const mapped: VoiceCardProps[] = data.nfts.map((nft: any) => ({
                id: nft.id,
                audioUrl: nft.audio_uri,
                duration: 30, // Default duration if missing
                creator: {
                    username: nft.creator_wallet ? (nft.creator_wallet.slice(0, 6) + "...") : "Unknown",
                    avatar: `https://api.dicebear.com/7.x/identicon/svg?seed=${nft.creator_wallet || "anon"}`,
                    tier: nft.tier || "Genesis"
                },
                user: {
                    username: nft.user_wallet ? nft.user_wallet.slice(0, 6) + "..." : "Anon",
                    avatar: `https://api.dicebear.com/7.x/identicon/svg?seed=${nft.user_wallet || "user"}`
                },
                timestamp: new Date(nft.created_at).toLocaleString(),
                stats: {
                    likes: nft.likes || 0,
                    comments: nft.comments || 0,
                    reshares: 0
                }
            }))
            setPosts(mapped)
        } catch (e) {
            console.error("Failed to load feed", e)
        } finally {
            setLoading(false)
        }
    }

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <Loader2 className="animate-spin text-white/50 w-8 h-8" />
            </div>
        )
    }

    if (posts.length === 0) {
        return (
            <div className="text-center py-20 text-white/50">
                <p className="text-lg mb-2">No voice interactions yet.</p>
                <p className="text-sm">Be the first to mint one!</p>
            </div>
        )
    }

    return (
        <div className="max-w-xl mx-auto pt-4 px-4">
            <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400 mb-6">
                Live Feed
            </h1>

            {/* Feed */}
            <StaggerList className="pb-20">
                {posts.map(post => (
                    <FadeInItem key={post.id}>
                        <VoiceCard data={post} />
                    </FadeInItem>
                ))}
            </StaggerList>
        </div>
    )
}
