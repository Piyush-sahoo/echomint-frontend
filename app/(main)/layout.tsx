import { Sidebar } from "@/components/nav/sidebar"
import { RightSidebar } from "@/components/nav/right-sidebar"
import { InteractionModal } from "@/components/interaction/interaction-modal"

export default function MainLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex min-h-screen bg-black text-white">
            <Sidebar />
            <main className="flex-1 md:ml-[275px] lg:mr-[350px] min-h-screen border-r border-white/10 pb-20 md:pb-0">
                {children}
            </main>
            <RightSidebar />
            <InteractionModal />
        </div>
    )
}
