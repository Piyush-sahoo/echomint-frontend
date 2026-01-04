"use client"

import { PageWrapper } from "@/components/ui/motion"

export default function Template({ children }: { children: React.ReactNode }) {
    return (
        <PageWrapper className="w-full h-full">
            {children}
        </PageWrapper>
    )
}
