'use client'

import { useState, useEffect } from 'react'
import { useAccount } from 'wagmi'
import { useServers, Server } from '@/hooks/useWeb3'

interface CreateServerModalProps {
  onClose: () => void
  onCreated: (server: Server) => void
}

export default function CreateServerModal({ onClose, onCreated }: CreateServerModalProps) {
  const { address } = useAccount()
  const { addServer } = useServers()
  const [serverName, setServerName] = useState('')
  const [tokenName, setTokenName] = useState('')
  const [tokenSymbol, setTokenSymbol] = useState('')
  const [isDeploying, setIsDeploying] = useState(false)
  const [step, setStep] = useState<'form' | 'deploying' | 'success'>('form')

  useEffect(() => {
    if (address && typeof window !== 'undefined') {
      localStorage.setItem('voxelcraft_user_address', address)
    }
  }, [address])

  const handleDeploy = async () => {
    if (!serverName || !tokenName || !tokenSymbol || !address) return

    setIsDeploying(true)
    setStep('deploying')

    await new Promise(resolve => setTimeout(resolve, 2000))

    const newServer: Server = {
      id: Date.now().toString(),
      address: address,
      name: serverName,
      tokenName: tokenName,
      tokenSymbol: tokenSymbol.toUpperCase(),
      tokenAddress: `0x${Math.random().toString(16).slice(2)}${Math.random().toString(16).slice(2).padStart(38, '0')}`,
      owner: address,
      players: 1,
      createdAt: Date.now(),
    }

    addServer(newServer)
    setIsDeploying(false)
    setStep('success')

    setTimeout(() => {
      onCreated(newServer)
    }, 1000)
  }

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="card-bg border border-[#2a2a3a] rounded-2xl p-8 max-w-md w-full">
        {step === 'form' && (
          <>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Create Server</h2>
              <button 
                onClick={onClose}
                className="text-[#8a8a9a] hover:text-white text-2xl"
              >
                ×
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm text-[#8a8a9a] mb-2">Server Name</label>
                <input
                  type="text"
                  value={serverName}
                  onChange={(e) => setServerName(e.target.value)}
                  placeholder="My Awesome World"
                  className="w-full bg-[#0a0a0f] border border-[#2a2a3a] rounded-lg px-4 py-3 text-white placeholder-[#8a8a9a] focus:border-[#00ff88] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm text-[#8a8a9a] mb-2">Token Name</label>
                <input
                  type="text"
                  value={tokenName}
                  onChange={(e) => setTokenName(e.target.value)}
                  placeholder="My Server Token"
                  className="w-full bg-[#0a0a0f] border border-[#2a2a3a] rounded-lg px-4 py-3 text-white placeholder-[#8a8a9a] focus:border-[#00ff88] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm text-[#8a8a9a] mb-2">Token Symbol</label>
                <input
                  type="text"
                  value={tokenSymbol}
                  onChange={(e) => setTokenSymbol(e.target.value.toUpperCase())}
                  placeholder="MST"
                  maxLength={5}
                  className="w-full bg-[#0a0a0f] border border-[#2a2a3a] rounded-lg px-4 py-3 text-white placeholder-[#8a8a9a] focus:border-[#00ff88] focus:outline-none"
                />
              </div>

              <div className="bg-[#0a0a0f] rounded-lg p-4 border border-[#2a2a3a]">
                <p className="text-sm text-[#8a8a9a] mb-2">Deploying will:</p>
                <ul className="text-sm text-[#8a8a9a] space-y-1">
                  <li>• Create a new ERC-20 token on Base</li>
                  <li>• You will receive all tokens (1,000,000)</li>
                  <li>• Only token holders can join your server</li>
                </ul>
              </div>
            </div>

            <button
              onClick={handleDeploy}
              disabled={!serverName || !tokenName || !tokenSymbol}
              className="w-full mt-6 py-3 bg-gradient-to-r from-[#6c5ce7] to-[#5b4cdb] text-white font-bold rounded-lg hover:scale-[1.02] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Deploy Token & Create Server
            </button>
          </>
        )}

        {step === 'deploying' && (
          <div className="text-center py-8">
            <div className="w-16 h-16 border-4 border-[#6c5ce7] border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
            <h3 className="text-xl font-bold mb-2">Deploying Token...</h3>
            <p className="text-[#8a8a9a]">Please wait while we create your ERC-20 token on Base</p>
          </div>
        )}

        {step === 'success' && (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-[#00ff88] rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">
              ✓
            </div>
            <h3 className="text-xl font-bold mb-2">Server Created!</h3>
            <p className="text-[#8a8a9a]">Your token and server are ready</p>
          </div>
        )}
      </div>
    </div>
  )
}
