'use client'

import dynamic from 'next/dynamic'
import { ReactNode, useSyncExternalStore } from 'react'

const Web3Provider = dynamic(() => import('@/context/Web3Provider'), {
  ssr: false,
  loading: () => <LoadingScreen />,
})

function LoadingScreen() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-[#00ff88] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-[#00ff88]">Loading...</p>
      </div>
    </div>
  )
}

function useHydrated() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  )
}

export default function ClientProviders({ children }: { children: ReactNode }) {
  const hydrated = useHydrated()

  if (!hydrated) {
    return <LoadingScreen />
  }

  return (
    <Web3Provider>
      {children}
    </Web3Provider>
  )
}
