
export interface NFTResponse {
    id: string;
    mint_address: string;
    interaction_id: string;
    creator_wallet: string;
    user_wallet: string;
    audio_uri: string;
    metadata_uri: string;
    tier: 'genesis' | 'amplified' | 'legendary';
    engagement_score: number;
    likes: number;
    comments: number;
    creator_ownership_weight: number;
    user_ownership_weight: number;
    created_at: string;
}

export interface InfluenceScoreResponse {
    wallet: string;
    score: number;
    total_interactions: number;
    total_reactions: number;
    legendary_nfts: number;
}

export interface PriceCalculationResponse {
    creator_wallet: string;
    user_wallet: string;
    creator_influence: number;
    user_influence: number;
    influence_delta: number;
    base_price_lamports: number;
    total_price_lamports: number;
    total_price_sol: number;
    creator_ownership_weight: number;
    user_ownership_weight: number;
}
