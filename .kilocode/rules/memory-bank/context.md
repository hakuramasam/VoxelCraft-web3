# Active Context: VoxelCraft - Web3 Minecraft Game

## Current State

**Project Status**: ✅ Built and verified

VoxelCraft is a Minecraft-style voxel game with Web3 token-gated server access. Each server has its own ERC-20 token on Base blockchain, and players need to hold tokens to join servers.

## Recently Completed

- [x] Web3 wallet connection (WalletConnect, MetaMask)
- [x] Server browser with token filtering
- [x] Server creation with mock ERC-20 token deployment
- [x] 3D voxel game engine using Three.js/React Three Fiber
- [x] First-person controls (WASD, jump, look)
- [x] Block placement and breaking
- [x] Hotbar with 6 block types
- [x] Token-gated server access

## Current Structure

| File/Directory | Purpose | Status |
|----------------|---------|--------|
| `src/app/page.tsx` | Main page with server browser | ✅ |
| `src/app/layout.tsx` | Root layout with Web3 provider | ✅ |
| `src/components/GameView.tsx` | Voxel game engine | ✅ |
| `src/components/ServerBrowser.tsx` | Server list and filtering | ✅ |
| `src/components/CreateServerModal.tsx` | Server/token creation | ✅ |
| `src/components/WalletButton.tsx` | Wallet connection UI | ✅ |
| `src/hooks/useWeb3.ts` | Web3 hooks and server management | ✅ |
| `src/lib/store.ts` | Zustand game state | ✅ |
| `SPEC.md` | Project specification | ✅ |

## Tech Stack

- Next.js 16 + React 19
- wagmi + viem for Web3
- WalletConnect v2
- Three.js + React Three Fiber
- Tailwind CSS 4
- Zustand for state
- Base Sepolia (testnet)

## How It Works

1. **Connect Wallet**: Click "Connect Wallet" to authenticate
2. **Browse Servers**: See servers you have tokens for or all servers
3. **Create Server**: Deploy a new ERC-20 token and create a server
4. **Play**: Join a server and play the voxel game (WASD + mouse)

## Session History

| Date | Changes |
|------|---------|
| Initial | Built VoxelCraft web3 game with all features |
