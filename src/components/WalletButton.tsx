'use client'

import { useWeb3Modal } from '@web3modal/wagmi/react'
import { useAccount, useDisconnect } from 'wagmi'

export default function WalletButton() {
  const { open } = useWeb3Modal()
  const { address, isConnected } = useAccount()
  const { disconnect } = useDisconnect()

  if (isConnected && address) {
    const truncated = `${address.slice(0, 6)}...${address.slice(-4)}`
    return (
      <button
        onClick={() => disconnect()}
        className="px-4 py-2 bg-[#12121a] border border-[#00ff88] text-[#00ff88] rounded-lg hover:bg-[#00ff88] hover:text-black transition-all font-bold"
      >
        {truncated}
      </button>
    )
  }

  return (
    <button
      onClick={() => open()}
      className="px-6 py-3 bg-gradient-to-r from-[#00ff88] to-[#00cc6a] text-black font-bold rounded-lg glow hover:scale-105 transition-all"
    >
      Connect Wallet
    </button>
  )
}
