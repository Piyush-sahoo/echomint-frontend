export function RightSidebar() {
    return (
        <aside className="w-[350px] h-screen fixed right-0 top-0 border-l border-white/10 p-4 hidden lg:block overflow-y-auto">
            {/* Search Bar Placeholder */}
            <div className="mb-6">
                <input
                    type="text"
                    placeholder="Search EchoMint..."
                    className="w-full bg-white/5 border border-white/10 rounded-full px-5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
            </div>

            {/* Trending Box */}
            <div className="bg-white/5 rounded-2xl p-4 mb-6">
                <h2 className="font-bold text-xl mb-4">What's happening</h2>

                <div className="space-y-4">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="hover:bg-white/5 p-2 -mx-2 rounded-lg cursor-pointer transition-colors">
                            <div className="text-xs text-gray-500">Trending in Voice</div>
                            <div className="font-bold">#SolanaVoiceAgent</div>
                            <div className="text-xs text-gray-500">2.4k Mints</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Who to Follow */}
            <div className="bg-white/5 rounded-2xl p-4">
                <h2 className="font-bold text-xl mb-4">Who to talk to</h2>

                <div className="space-y-4">
                    {[1, 2].map(i => (
                        <div key={i} className="flex items-center gap-3 hover:bg-white/5 p-2 -mx-2 rounded-lg cursor-pointer transition-colors">
                            <div className="w-10 h-10 rounded-full bg-gray-600" />
                            <div className="flex-1">
                                <div className="font-bold text-sm">Elon Musk AI</div>
                                <div className="text-xs text-gray-500">@elon_voice</div>
                            </div>
                            <button className="px-3 py-1 bg-white text-black rounded-full text-xs font-bold hover:bg-gray-200">
                                Talk
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </aside>
    )
}
