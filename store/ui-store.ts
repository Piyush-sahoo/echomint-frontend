import { create } from 'zustand'

interface UIState {
    isInteractionModalOpen: boolean
    interactionTarget?: { username: string, avatar: string }
    openInteractionModal: (target?: { username: string, avatar: string }) => void
    closeInteractionModal: () => void
}

export const useUIStore = create<UIState>((set) => ({
    isInteractionModalOpen: false,
    interactionTarget: undefined,
    openInteractionModal: (target) => set({ isInteractionModalOpen: true, interactionTarget: target }),
    closeInteractionModal: () => set({ isInteractionModalOpen: false, interactionTarget: undefined }),
}))
