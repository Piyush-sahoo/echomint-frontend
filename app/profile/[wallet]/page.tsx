'use client'

import { useState, useEffect } from 'react'
import { useWallet } from '@solana/wallet-adapter-react'
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { influenceService, nftService } from '@/services/api'
import { InfluenceScoreResponse, NFTResponse } from '@/types/api'

function formatDuration(seconds: number) {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
}

function getTierColor(tier: string) {
    switch (tier) {
        case 'genesis': return 'text-gray-400'
        case 'amplified': return 'text-purple-400'
        case 'legendary': return 'text-yellow-400'
        default: return 'text-gray-400'
    }
}

export default function UserProfilePage() {
    const params = useParams()
    const wallet = params.wallet as string
    const { connected, publicKey } = useWallet()
    const [isFollowing, setIsFollowing] = useState(false)

    const [profile, setProfile] = useState<InfluenceScoreResponse | null>(null)
    const [nfts, setNfts] = useState<NFTResponse[]>([])
    const [loading, setLoading] = useState(true)

    const isOwnProfile = connected && publicKey?.toString() === wallet

    useEffect(() => {
        async function fetchData() {
            try {
                const [profileData, nftsData] = await Promise.all([
                    influenceService.getScore(wallet),
                    nftService.getUserNFTs(wallet)
                ])
                setProfile(profileData)
                setNfts(nftsData.nfts)
            } catch (error) {
                console.error("Failed to fetch profile data:", error)
            } finally {
                setLoading(false)
            }
        }
        if (wallet) {
            fetchData()
        }
    }, [wallet])

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
            </div>
        )
    }

    if (!profile) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-gray-400">Profile not found</p>
            </div>
        )
    }

    // Determine if creator based on if they have created ANY NFTs
    // In a real app, this should be a flag on the user profile
    const isCreator = nfts.some(nft => nft.creator_wallet === wallet)

    return (
        <div className="min-h-screen">
            {/* Navbar */}
            <nav className="sticky top-0 z-50 backdrop-blur-xl bg-black/50 border-b border-white/10">
                <div className="max-w-2xl mx-auto px-4 py-4 flex justify-between items-center">
                    <Link href="/" className="flex items-center gap-2">
                        <span className="text-2xl">🎙️</span>
                        <span className="text-xl font-bold gradient-text">EchoMint</span>
                    </Link>
                    <div className="flex items-center gap-4">
                        <Link href="/feed" className="text-gray-400 hover:text-white transition">
                            Feed
                        </Link>
                        <Link href="/explore" className="text-gray-400 hover:text-white transition">
                            Explore
                        </Link>
                        <WalletMultiButton />
                    </div>
                </div>
            </nav>

            {/* Profile Content */}
            <div className="max-w-2xl mx-auto px-4 py-8">
                {/* Profile Header */}
                <div className="glass p-6 mb-6">
                    <div className="flex items-center gap-6 mb-6">
                        <div className="w-24 h-24 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-5xl">
                            👤
                        </div>
                        <div className="flex-1">
                            <div className="flex items-center gap-3 mb-1">
                                <h1 className="text-2xl font-bold">{wallet.slice(0, 6)}...{wallet.slice(-4)}</h1>
                                {isCreator && (
                                    <span className="px-2 py-0.5 bg-purple-500/30 text-purple-300 text-xs rounded-full">
                                        Creator
                                    </span>
                                )}
                            </div>
                            <p className="text-gray-400 text-sm mb-2">{wallet}</p>
                            <div className="flex items-center gap-4">
                                <span className="text-sm text-purple-400">
                                    ⚡ {profile.score} influence
                                </span>
                            </div>
                        </div>
                        {!isOwnProfile && (
                            <button
                                onClick={() => setIsFollowing(!isFollowing)}
                                className={`px-6 py-2 rounded-lg font-semibold transition ${isFollowing
                                        ? 'glass hover:bg-white/10'
                                        : 'bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-90'
                                    }`}
                            >
                                {isFollowing ? 'Following' : 'Follow'}
                            </button>
                        )}
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4 text-center border-t border-white/10 pt-6">
                        <div>
                            <p className="text-2xl font-bold">{profile.total_interactions}</p>
                            <p className="text-gray-400 text-sm">Interactions</p>
                        </div>
                        <div>
                            <p className="text-2xl font-bold">{profile.total_reactions}</p>
                            <p className="text-gray-400 text-sm">Reactions</p>
                        </div>
                        <div>
                            <p className="text-2xl font-bold">{profile.legendary_nfts}</p>
                            <p className="text-gray-400 text-sm">Legendary</p>
                        </div>
                    </div>

                    {/* Interact CTA for creators */}
                    {isCreator && !isOwnProfile && (
                        <div className="mt-6 pt-6 border-t border-white/10">
                            <Link
                                href={`/interact/${wallet}`}
                                className="block text-center py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold hover:opacity-90 transition"
                            >
                                🎙️ Start Voice Interaction
                            </Link>
                        </div>
                    )}
                </div>

                {/* NFTs Section */}
                <h2 className="text-xl font-bold mb-4">
                    🎵 Your Collection
                </h2>

                {/* NFT Grid */}
                <div className="grid grid-cols-2 gap-4">
                    {nfts.map((nft) => (
                        <Link key={nft.id} href={`/nft/${nft.mint_address}`} className="glass p-4 card-hover block">
                            <div className="flex items-center gap-3 mb-3">
                                <span className="text-2xl">🎵</span>
                                <div>
                                    <p className="font-semibold text-sm">
                                        Interaction #{nft.interaction_id.slice(0, 4)}
                                    </p>
                                    <p className="text-gray-400 text-xs">
                                        With {nft.creator_wallet.slice(0, 4)}...
                                    </p>
                                </div>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-400">Ownership</span>
                                <span className="text-green-400 font-semibold">
                                    {(wallet === nft.creator_wallet ? nft.creator_ownership_weight : nft.user_ownership_weight) * 100}%
                                </span>
                            </div>
                            <div className="flex justify-between text-sm mt-1">
                                <span className={`text-xs capitalize ${getTierColor(nft.tier)}`}>
                                    {nft.tier}
                                </span>
                                <span>❤️ {nft.likes}</span>
                            </div>
                        </Link>
                    ))}
                </div>

                {nfts.length === 0 && (
                    <div className="text-center py-12 glass rounded-xl">
                        <span className="text-5xl mb-4 block">🔇</span>
                        <p className="text-gray-400">No interactions yet</p>
                    </div>
                )}
            </div>
        </div>
    )
}
