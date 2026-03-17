/* eslint-disable react-hooks/set-state-in-effect */
import { useAccount, useWriteContract, useWaitForTransactionReceipt, useReadContract } from 'wagmi'
import { useState, useEffect } from 'react'
import { ERC20_ABI } from '@/lib/abi'
import { Server } from '@/lib/store'

export type { Server }

const FACTORY_ADDRESS = '0x0000000000000000000000000000000000000001'

export function useToken(tokenAddress: string | undefined) {
  const { data: balance } = useReadContract({
    address: tokenAddress as `0x${string}`,
    abi: ERC20_ABI,
    functionName: 'balanceOf',
    query: {
      enabled: !!tokenAddress,
    },
  })

  return { balance }
}

export function useServers() {
  const [servers, setServers] = useState<Server[]>([])
  const [isLoaded, setIsLoaded] = useState(false)
  const { address } = useAccount()

  useEffect(() => {
    if (typeof window === 'undefined') return
    
    const stored = localStorage.getItem('voxelcraft_servers')
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (stored) {
      setServers(JSON.parse(stored))
    } else {
      const defaultServers: Server[] = [
        {
          id: '1',
          address: '0x1234567890123456789012345678901234567890',
          name: 'Genesis World',
          tokenName: 'Genesis Token',
          tokenSymbol: 'GEN',
          tokenAddress: '0xabc1234567890abcdef1234567890abcdef1234',
          owner: '0xowner000000000000000000000000000000000000',
          players: 3,
          createdAt: Date.now() - 86400000,
        },
        {
          id: '2',
          address: '0x9876543210987654321098765432109876543210',
          name: 'Crypto Valley',
          tokenName: 'Valley Coin',
          tokenSymbol: 'VLY',
          tokenAddress: '0xdef4567890abcdef1234567890abcdef1234567',
          owner: '0xowner2222222222222222222222222222222222222',
          players: 7,
          createdAt: Date.now() - 172800000,
        },
      ]
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setServers(defaultServers)
      localStorage.setItem('voxelcraft_servers', JSON.stringify(defaultServers))
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsLoaded(true)
  }, [])

  const addServer = (server: Server) => {
    const newServers = [...servers, server]
    setServers(newServers)
    if (typeof window !== 'undefined') {
      localStorage.setItem('voxelcraft_servers', JSON.stringify(newServers))
    }
  }

  const updateServerPlayers = (serverId: string, delta: number) => {
    const newServers = servers.map(s => 
      s.id === serverId ? { ...s, players: Math.max(0, s.players + delta) } : s
    )
    setServers(newServers)
    if (typeof window !== 'undefined') {
      localStorage.setItem('voxelcraft_servers', JSON.stringify(newServers))
    }
  }

  return { servers, addServer, updateServerPlayers, isLoaded }
}

export function useCreateServer() {
  const { writeContractAsync } = useWriteContract()
  const [txHash, setTxHash] = useState<string | null>(null)
  const [isPending, setIsPending] = useState(false)

  const createToken = async (name: string, symbol: string, supply: string) => {
    setIsPending(true)
    try {
      const mockTokenAddress = `0x${Math.random().toString(16).slice(2)}${Math.random().toString(16).slice(2).padStart(38, '0')}`
      
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      setTxHash('0x' + Math.random().toString(16).slice(2).padEnd(64, '0'))
      
      return mockTokenAddress
    } catch (error) {
      console.error('Error creating token:', error)
      throw error
    } finally {
      setIsPending(false)
    }
  }

  return { createToken, txHash, isPending }
}

export function useTokenBalance(tokenAddress: string | undefined) {
  const { address } = useAccount()
  
  const { data, isLoading, refetch } = useReadContract({
    address: tokenAddress as `0x${string}`,
    abi: ERC20_ABI,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    query: {
      enabled: !!tokenAddress && !!address,
    },
  })

  return { balance: data, isLoading, refetch }
}
