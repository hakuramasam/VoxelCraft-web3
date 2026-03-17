import { create } from 'zustand'

export interface Server {
  id: string
  address: string
  name: string
  tokenName: string
  tokenSymbol: string
  tokenAddress: string
  owner: string
  players: number
  createdAt: number
}

export interface GameState {
  currentServer: Server | null
  isPlaying: boolean
  setCurrentServer: (server: Server | null) => void
  setIsPlaying: (playing: boolean) => void
}

export const useGameStore = create<GameState>((set) => ({
  currentServer: null,
  isPlaying: false,
  setCurrentServer: (server) => set({ currentServer: server }),
  setIsPlaying: (playing) => set({ isPlaying: playing }),
}))
