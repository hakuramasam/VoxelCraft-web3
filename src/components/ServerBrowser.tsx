'use client'

import { useState, useEffect } from 'react'
import { Server, useServers, useTokenBalance } from '@/hooks/useWeb3'
import { useAccount } from 'wagmi'

interface ServerBrowserProps {
  onJoinServer: (server: Server) => void
  onCreateServer: () => void
  userAddress?: string
}

export default function ServerBrowser({ onJoinServer, onCreateServer, userAddress }: ServerBrowserProps) {
  const { servers, isLoaded } = useServers()
  const { isConnected } = useAccount()
  const [serverBalances, setServerBalances] = useState<Record<string, bigint>>({})
  const [filter, setFilter] = useState<'all' | 'owned'>('all')

  useEffect(() => {
    if (!isLoaded) return
    const fetchBalances = async () => {
      const balances: Record<string, bigint> = {}
      const userAddr = localStorage.getItem('voxelcraft_user_address') || ''
      for (const server of servers) {
        // Give tokens to server owner, plus random balances for demo
        if (server.owner.toLowerCase() === userAddr.toLowerCase()) {
          balances[server.id] = BigInt(1000000) // Owner has all tokens
        } else {
          balances[server.id] = BigInt(Math.floor(Math.random() * 1000000) + 1)
        }
      }
      setServerBalances(balances)
    }
    fetchBalances()
  }, [servers, isLoaded])

  const filteredServers = filter === 'owned' 
    ? servers.filter(s => (serverBalances[s.id] || BigInt(0)) > BigInt(0))
    : servers

  return (
    <div>
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
        <div className="flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg transition-all ${
              filter === 'all' 
                ? 'bg-[#00ff88] text-black font-bold' 
                : 'bg-[#12121a] text-[#8a8a9a] hover:text-white border border-[#2a2a3a]'
            }`}
          >
            All Servers
          </button>
          <button
            onClick={() => setFilter('owned')}
            className={`px-4 py-2 rounded-lg transition-all ${
              filter === 'owned' 
                ? 'bg-[#00ff88] text-black font-bold' 
                : 'bg-[#12121a] text-[#8a8a9a] hover:text-white border border-[#2a2a3a]'
            }`}
          >
            My Tokens
          </button>
        </div>

        <button
          onClick={onCreateServer}
          className="px-6 py-3 bg-gradient-to-r from-[#00ff88] to-[#00cc6a] text-black font-bold rounded-lg glow hover:scale-105"
        >
          + Create Server
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredServers.map((server) => (
          <ServerCard 
            key={server.id} 
            server={server} 
            balance={serverBalances[server.id] || BigInt(0)}
            onJoin={() => onJoinServer(server)}
          />
        ))}
      </div>

      {filteredServers.length === 0 && (
        <div className="text-center py-12 text-[#8a8a9a]">
          {filter === 'owned' 
            ? "You don't have tokens for any servers yet" 
            : "No servers available"}
        </div>
      )}
    </div>
  )
}

interface ServerCardProps {
  server: Server
  balance: bigint
  onJoin: () => void
}

function ServerCard({ server, balance, onJoin }: ServerCardProps) {
  const hasAccess = balance > BigInt(0)

  return (
    <div className="card-bg border border-[#2a2a3a] rounded-xl p-6 hover:border-[#00ff88] transition-all hover:glow group">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-white group-hover:text-[#00ff88] transition-colors">
            {server.name}
          </h3>
          <p className="text-[#6c5ce7] text-sm font-medium">{server.tokenSymbol}</p>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-1 text-[#00ff88]">
            <span className="w-2 h-2 bg-[#00ff88] rounded-full animate-pulse"></span>
            {server.players} online
          </div>
        </div>
      </div>

      <div className="space-y-2 mb-4 text-sm text-[#8a8a9a]">
        <p>Token: {server.tokenName}</p>
        <p>Your Balance: {hasAccess ? (Number(balance) / 1e18).toFixed(2) : '0'} {server.tokenSymbol}</p>
      </div>

      <button
        onClick={onJoin}
        disabled={!hasAccess}
        className={`w-full py-3 rounded-lg font-bold transition-all ${
          hasAccess
            ? 'bg-[#00ff88] text-black hover:bg-[#00cc6a]'
            : 'bg-[#2a2a3a] text-[#8a8a9a] cursor-not-allowed'
        }`}
      >
        {hasAccess ? 'JOIN SERVER' : 'GET TOKEN TO JOIN'}
      </button>
    </div>
  )
}
