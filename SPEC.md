# VoxelCraft - Web3 Minecraft-Style Game

## Project Overview

**Project Name:** VoxelCraft  
**Type:** Web3 Gaming Platform / Voxel Game  
**Core Functionality:** A Minecraft-style voxel game where players can create and join servers, each gated by its own ERC-20 token on Base blockchain  
**Target Users:** Web3 gamers, crypto enthusiasts, Minecraft fans

---

## UI/UX Specification

### Layout Structure

**Main Sections:**
1. **Landing/Home Page** - Server browser, wallet connection
2. **Server Creation Modal** - Token deployment and server setup
3. **Game View** - Full-screen voxel game canvas

**Responsive Breakpoints:**
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

### Visual Design

**Color Palette:**
- Background Dark: `#0a0a0f`
- Background Card: `#12121a`
- Primary Accent: `#00ff88` (Neon Green)
- Secondary Accent: `#6c5ce7` (Purple)
- Text Primary: `#ffffff`
- Text Secondary: `#8a8a9a`
- Border: `#2a2a3a`
- Error: `#ff4757`
- Success: `#00ff88`

**Typography:**
- Font Family: `"JetBrains Mono", "Fira Code", monospace`
- Headings: Bold, 2rem - 3rem
- Body: Regular, 1rem
- Small: 0.875rem

**Spacing System:**
- Base unit: 8px
- Card padding: 24px
- Section gaps: 48px
- Element gaps: 16px

**Visual Effects:**
- Glowing borders on focus/hover (`box-shadow: 0 0 20px rgba(0, 255, 136, 0.3)`)
- Gradient backgrounds for cards
- Smooth transitions (0.3s ease)
- Scanline overlay effect on game canvas

### Components

**1. WalletConnect Button**
- States: Disconnected, Connecting, Connected
- Shows truncated address when connected
- Dropdown for disconnect option

**2. Server Card**
- Server name, token symbol, player count
- Join button (disabled if no token balance)
- Hover: Glow effect, slight scale

**3. Create Server Modal**
- Server name input
- Token name input
- Token symbol input
- Token supply input
- "Deploy Token" button
- Transaction pending state

**4. Game HUD**
- Crosshair in center
- Hotbar at bottom (blocks selector)
- Debug info (optional)
- ESC to pause menu

**5. Block Palette**
- Grass, Dirt, Stone, Wood, Leaves, Sand
- Visual preview of each block type

---

## Functionality Specification

### Core Features

**1. Wallet Connection**
- Support WalletConnect v2
- Support MetaMask and other EVM wallets
- Detect Base network, prompt switch if needed
- Persist connection state

**2. Server Browser**
- List available servers (stored in localStorage for demo)
- Display server info: name, token address, token symbol, required balance
- Filter by owned tokens
- Real-time player count display

**3. Server Creation**
- User creates a new server
- Deploys new ERC-20 token on Base (Sepolia for test)
- Token parameters: name, symbol, supply (fixed 1000000)
- Server owner receives all tokens
- Server stored in localStorage

**4. Token-Gated Access**
- Check token balance on server join
- Require minimum 1 token to join
- Display "Get Token" button if balance insufficient

**5. Voxel Game Engine**
- 3D voxel world (Three.js)
- Procedural terrain generation (simple)
- First-person camera controls
- Block placement/breaking
- Collision detection
- Player movement (WASD + jump)
- Inventory system with hotbar

### User Interactions

**Game Controls:**
- W/A/S/D: Move
- Space: Jump
- Mouse: Look around
- Left Click: Break block
- Right Click: Place block
- 1-6: Select block from hotbar
- ESC: Pause menu

**Server Flow:**
1. Connect wallet
2. Browse servers or create new
3. If joining: Check token balance → Enter game
4. If creating: Deploy token → Enter game

### Data Handling

**localStorage:**
- `servers`: Array of server objects
- `{ address: string, name: string, tokenName: string, tokenSymbol: string, tokenAddress: string, owner: string }`

**Smart Contract:**
- ERC-20 Token Factory (pre-deployed for demo)
- Each server = unique token contract

### Edge Cases

- Wallet not installed → Show install prompt
- Wrong network → Prompt switch to Base
- No tokens to join server → Show get tokens guidance
- Transaction fails → Show error, allow retry
- WebGL not supported → Show fallback message

---

## Technical Stack

- **Framework:** Next.js 16
- **Web3:** wagmi + viem
- **3D Engine:** Three.js + React Three Fiber
- **Styling:** Tailwind CSS 4
- **Wallet:** WalletConnect v2
- **Network:** Base Sepolia (testnet)

---

## Acceptance Criteria

1. ✅ Wallet connects via WalletConnect and MetaMask
2. ✅ User can create a server, deploying ERC-20 token
3. ✅ Server appears in browser with token info
4. ✅ Only token holders can join a server
5. ✅ Game renders 3D voxel world
6. ✅ Player can move, jump, break/place blocks
7. ✅ Block selection via hotbar works
8. ✅ Responsive on desktop and mobile
9. ✅ No critical console errors
10. ✅ Build passes without errors
