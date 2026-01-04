# EchoMint Frontend

EchoMint is a voice-first social platform on Solana where interactions (replies, likes, comments) are minted as NFTs, creating an on-chain value graph.

## 🚀 Key Features
- **Voice NFTs**: Record and mint voice messages directly on-chain.
- **Valuation System**: Dynamic NFT pricing based on influence and engagement.
- **Solana Integration**: Full wallet connection, transaction signing, and minting.
- **LiveKit Integration**: Real-time voice processing and effects.

## 🛠️ Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Variables**
   Create a `.env.local` file:
   ```bash
   NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1  # Or your production URL
   NEXT_PUBLIC_LIVEKIT_SANDBOX_ID=your_id
   NEXT_PUBLIC_SOLANA_RPC=https://api.devnet.solana.com
   ```

3. **Run Locally**
   ```bash
   npm run dev
   ```

## 📦 Deployment (Vercel)

1. Push to GitHub.
2. Import project into Vercel.
3. Configure Environment Variables in Vercel Dashboard.
4. Deploy!

## 🏗️ Architecture
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Blockchain**: @solana/web3.js, @project-serum/anchor
