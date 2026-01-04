"use client"

import { useState, useRef, useEffect } from "react"
import { Play, Pause, Heart, MessageCircle, Repeat, Share } from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { motion } from "framer-motion"
import { useRouter } from "next/navigation"

export interface VoiceCardProps {
    id: string
    creator: {
        username: string
        avatar: string
        tier: string
    }
    user: {
        username: string
        avatar: string
    }
    audioUrl: string
    duration: number
    timestamp: string
    stats: {
        likes: number
        comments: number
        reshares: number
    }
    mintPrice?: number
    isLiked?: boolean
}

export function VoiceCard({ data }: { data: VoiceCardProps }) {
    const [isPlaying, setIsPlaying] = useState(false)
    const [liked, setLiked] = useState(data.isLiked || false)
    const [likesCount, setLikesCount] = useState(data.stats.likes)

    const audioRef = useRef<HTMLAudioElement | null>(null)

    const togglePlay = () => {
        if (!audioRef.current) return

        if (isPlaying) {
            audioRef.current.pause()
        } else {
            audioRef.current.play()
        }
        setIsPlaying(!isPlaying)
    }

    const handleEnded = () => setIsPlaying(false)

    const handleLike = (e: React.MouseEvent) => {
        e.preventDefault()
        e.stopPropagation()
        if (liked) {
            setLiked(false)
            setLikesCount(p => p - 1)
        } else {
            setLiked(true)
            setLikesCount(p => p + 1)
            // Trigger API call in background
        }
    }

    const router = useRouter()

    const handleCardClick = () => {
        router.push(`/${data.creator.username}/status/${data.id}`)
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -2, transition: { duration: 0.2 } }}
            onClick={handleCardClick}
            className="border-b border-white/10 p-4 hover:bg-white/5 transition-colors cursor-pointer"
        >
            <div className="flex gap-3">
                {/* Creator Avatar */}
                <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-gray-700 relative overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={data.creator.avatar} alt={data.creator.username} className="object-cover w-full h-full" />
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                    {/* Header */}
                    <div className="flex items-baseline gap-2">
                        <span className="font-bold hover:underline">{data.creator.username}</span>
                        {data.creator.tier === "Legend" && <span className="text-yellow-500 text-xs">👑</span>}
                        <span className="text-gray-500 text-sm">talking to</span>
                        <span className="font-bold text-gray-400 hover:underline">@{data.user.username}</span>
                        <span className="text-gray-500 text-sm">· {data.timestamp}</span>
                    </div>

                    {/* Audio Visualizer (Mock for now) */}
                    <div className="mt-3 bg-white/5 rounded-2xl p-3 border border-white/10 flex items-center gap-4 max-w-md">
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                togglePlay();
                            }}
                            className="w-10 h-10 rounded-full bg-primary flex items-center justify-center hover:bg-primary/90 transition-colors"
                        >
                            {isPlaying ? <Pause size={18} fill="white" /> : <Play size={18} fill="white" ml-1 />}
                        </button>

                        <div className="flex-1 h-8 flex items-center gap-1 opacity-50">
                            {/* Fake Waveform Bars */}
                            {[...Array(20)].map((_, i) => (
                                <div
                                    key={i}
                                    className="w-1 bg-white rounded-full transition-all duration-300"
                                    style={{ height: `${Math.random() * 100}%`, opacity: isPlaying ? 1 : 0.5 }}
                                />
                            ))}
                        </div>

                        <span className="text-xs font-mono text-gray-400">
                            {Math.floor(data.duration / 60)}:{(data.duration % 60).toString().padStart(2, '0')}
                        </span>

                        <audio
                            ref={audioRef}
                            src={data.audioUrl}
                            onEnded={handleEnded}
                            className="hidden"
                        />
                    </div>

                    {/* Action Bar */}
                    <div className="flex justify-between max-w-md mt-3 text-gray-500">
                        <button className="flex items-center gap-2 group hover:text-blue-400 transition-colors">
                            <div className="p-2 rounded-full group-hover:bg-blue-400/10">
                                <MessageCircle size={18} />
                            </div>
                            <span className="text-sm">{data.stats.comments}</span>
                        </button>

                        <button className="flex items-center gap-2 group hover:text-green-400 transition-colors">
                            <div className="p-2 rounded-full group-hover:bg-green-400/10">
                                <Repeat size={18} />
                            </div>
                            <span className="text-sm">{data.stats.reshares}</span>
                        </button>

                        <button
                            onClick={handleLike}
                            className={cn(
                                "flex items-center gap-2 group transition-colors",
                                liked ? "text-pink-500" : "hover:text-pink-500"
                            )}
                        >
                            <div className="p-2 rounded-full group-hover:bg-pink-500/10">
                                <Heart size={18} fill={liked ? "currentColor" : "none"} />
                            </div>
                            <span className="text-sm">{likesCount}</span>
                        </button>

                        <button className="flex items-center gap-2 group hover:text-blue-400 transition-colors">
                            <div className="p-2 rounded-full group-hover:bg-blue-400/10">
                                <Share size={18} />
                            </div>
                        </button>
                    </div>
                </div>
            </div>
        </motion.div>
    )
}
