import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { WalletContextProvider } from "@/providers/wallet-provider"
import { cn } from "@/lib/utils"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
    title: "EchoMint | Voice Social Protocol",
    description: "Mint your voice interactions as NFTs.",
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en" className="dark">
            <body className={cn(inter.className, "bg-background text-foreground antialiased min-h-screen")}>
                <WalletContextProvider>
                    {children}
                </WalletContextProvider>
            </body>
        </html>
    )
}
