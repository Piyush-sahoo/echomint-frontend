"use client"

import { useState, useEffect } from "react"
import { TweetDetail } from "@/components/feed/tweet-detail"
import { VoiceCard } from "@/components/feed/voice-card"
import { StaggerList, FadeInItem } from "@/components/ui/motion"
import { api } from "@/lib/api"
import { Loader2 } from "lucide-react"

export default function StatusPage({ params }: { params: { username: string, id: string } }) {
    const [nft, setNft] = useState<any>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        loadNft()
    }, [params.id])

    const loadNft = async () => {
        try {
            const data = await api.feed.getById(params.id)
            setNft(data)
        } catch (e) {
            console.error("Failed to load NFT:", e)
            setError("NFT not found")
        } finally {
            setLoading(false)
        }
    }

    if (loading) {
        return (
            <div className="flex justify-center py-20">
                <Loader2 className="animate-spin text-purple-400" size={32} />
            </div>
        )
    }

    if (error || !nft) {
        return (
            <div className="text-center py-20 text-gray-500">
                {error || "NFT not found"}
            </div>
        )
    }

    // Map backend data to TweetDetail format
    const postData = {
        id: nft.id,
        creator: {
            username: nft.creator_wallet?.slice(0, 8) || "Unknown",
            avatar: `https://api.dicebear.com/7.x/identicon/svg?seed=${nft.creator_wallet}`,
            tier: nft.tier || "Genesis"
        },
        user: {
            username: nft.user_wallet?.slice(0, 8) || "Anon",
            avatar: `https://api.dicebear.com/7.x/identicon/svg?seed=${nft.user_wallet}`
        },
        audioUrl: nft.audio_uri || "",
        duration: nft.duration || 30,
        timestamp: nft.created_at ? new Date(nft.created_at).toLocaleString() : "Unknown",
        stats: {
            likes: nft.likes || 0,
            comments: nft.comments || 0,
            reshares: 0
        },
        isLiked: false
    }

    return (
        <div className="pb-40">
            {/* Main Tweet */}
            <TweetDetail data={postData} />

            {/* Replies placeholder */}
            <div className="p-4 text-center text-gray-500 border-t border-white/10">
                Replies coming soon
            </div>
        </div>
    )
}
