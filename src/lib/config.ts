import { http, createConfig } from 'wagmi'
import { baseSepolia } from 'wagmi/chains'
import { walletConnect } from 'wagmi/connectors'

export const projectId = 'voxelcraft-demo'

export const config = createConfig({
  chains: [baseSepolia],
  transports: {
    [baseSepolia.id]: http(),
  },
  connectors: [
    walletConnect({
      projectId,
      showQrModal: true,
    }),
  ],
})
