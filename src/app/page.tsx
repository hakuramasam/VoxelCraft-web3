'use client'

import { useState } from 'react'
import { useGameStore, Server } from '@/lib/store'
import { useAccount } from 'wagmi'
import ServerBrowser from '@/components/ServerBrowser'
import CreateServerModal from '@/components/CreateServerModal'
import GameView from '@/components/GameView'
import WalletButton from '@/components/WalletButton'

export default function Home() {
  const { isConnected, address } = useAccount()
  const { currentServer, isPlaying, setCurrentServer, setIsPlaying } = useGameStore()
  const [showCreateModal, setShowCreateModal] = useState(false)

  const handleJoinServer = (server: Server) => {
    setCurrentServer(server)
    setIsPlaying(true)
  }

  const handleLeaveGame = () => {
    setCurrentServer(null)
    setIsPlaying(false)
  }

  if (isPlaying && currentServer) {
    return <GameView server={currentServer} onLeave={handleLeaveGame} />
  }

  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-center gap-4 mb-12">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#00ff88] to-[#6c5ce7] bg-clip-text text-transparent">
              VOXELCRAFT
            </h1>
            <p className="text-[#8a8a9a] mt-1">Web3 Token-Gated Minecraft</p>
          </div>
          
          <WalletButton />
        </header>

        {!isConnected ? (
          <div className="text-center py-20">
            <div className="card-bg border border-[#2a2a3a] rounded-xl p-12 max-w-md mx-auto">
              <div className="text-6xl mb-6">🎮</div>
              <h2 className="text-2xl font-bold mb-4">Connect Your Wallet</h2>
              <p className="text-[#8a8a9a] mb-6">
                Connect your wallet to browse servers or create your own token-gated world
              </p>
              <WalletButton />
            </div>
          </div>
        ) : (
          <ServerBrowser 
            onJoinServer={handleJoinServer}
            onCreateServer={() => setShowCreateModal(true)}
            userAddress={address}
          />
        )}
      </div>

      {showCreateModal && (
        <CreateServerModal 
          onClose={() => setShowCreateModal(false)}
          onCreated={handleJoinServer}
        />
      )}
    </main>
  )
}
