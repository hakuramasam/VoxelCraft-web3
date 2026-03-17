/// <reference types="@react-three/fiber" />
'use client'

import { Canvas, useFrame, useThree, ThreeElements } from '@react-three/fiber'
import { PointerLockControls, Sky } from '@react-three/drei'
import { useState, useRef, useEffect, useMemo, Suspense } from 'react'
import * as THREE from 'three'
import { Server } from '@/lib/store'

type ThreeJSX = ThreeElements

declare global {
  namespace JSX {
    interface IntrinsicElements extends ThreeJSX {}
  }
}

interface GameViewProps {
  server: Server
  onLeave: () => void
}

const BLOCK_TYPES = {
  AIR: 0,
  GRASS: 1,
  DIRT: 2,
  STONE: 3,
  WOOD: 4,
  LEAVES: 5,
  SAND: 6,
}

const BLOCK_COLORS: Record<number, string> = {
  [BLOCK_TYPES.GRASS]: '#4a9c2d',
  [BLOCK_TYPES.DIRT]: '#8b5a2b',
  [BLOCK_TYPES.STONE]: '#808080',
  [BLOCK_TYPES.WOOD]: '#8b4513',
  [BLOCK_TYPES.LEAVES]: '#228b22',
  [BLOCK_TYPES.SAND]: '#f4a460',
}

const BLOCK_SIZE = 1

function generateTerrain(): Map<string, number> {
  const terrain = new Map<string, number>()
  
  for (let x = -10; x <= 10; x++) {
    for (let z = -10; z <= 10; z++) {
      const height = Math.floor(Math.sin(x * 0.3) * 2 + Math.cos(z * 0.3) * 2) + 2
      for (let y = 0; y <= height; y++) {
        const key = `${x},${y},${z}`
        if (y === height) {
          terrain.set(key, BLOCK_TYPES.GRASS)
        } else if (y > height - 3) {
          terrain.set(key, BLOCK_TYPES.DIRT)
        } else {
          terrain.set(key, BLOCK_TYPES.STONE)
        }
      }
    }
  }
  
  return terrain
}

function VoxelWorld({ blocks }: { blocks: Map<string, number> }) {
  const meshRef = useRef<THREE.InstancedMesh>(null)
  
  const instances = useMemo(() => {
    const newInstances: { position: THREE.Vector3; type: number }[] = []
    
    blocks.forEach((type, key) => {
      if (type === BLOCK_TYPES.AIR) return
      const [x, y, z] = key.split(',').map(Number)
      newInstances.push({
        position: new THREE.Vector3(x * BLOCK_SIZE, y * BLOCK_SIZE, z * BLOCK_SIZE),
        type,
      })
    })
    
    return newInstances
  }, [blocks])

  useFrame(() => {
    if (!meshRef.current) return
    
    const matrix = new THREE.Matrix4()
    const color = new THREE.Color()
    
    instances.forEach((instance: { position: THREE.Vector3; type: number }, i: number) => {
      matrix.setPosition(instance.position)
      meshRef.current!.setMatrixAt(i, matrix)
      color.set(BLOCK_COLORS[instance.type])
      meshRef.current!.setColorAt(i, color)
    })
    
    meshRef.current.instanceMatrix.needsUpdate = true
    if (meshRef.current.instanceColor) {
      meshRef.current.instanceColor.needsUpdate = true
    }
  })

  const InstancedMesh = 'instancedMesh' as any
  const BoxGeometry = 'boxGeometry' as any
  const MeshStandardMaterial = 'meshStandardMaterial' as any

  return (
    <InstancedMesh 
      ref={meshRef} 
      args={[undefined, undefined, instances.length]}
      castShadow 
      receiveShadow
    >
      <BoxGeometry args={[BLOCK_SIZE * 0.99, BLOCK_SIZE * 0.99, BLOCK_SIZE * 0.99]} />
      <MeshStandardMaterial />
    </InstancedMesh>
  )
}

function Player() {
  const { camera } = useThree()
  const velocity = useRef(new THREE.Vector3())
  const direction = useRef(new THREE.Vector3())
  const [isLocked, setIsLocked] = useState(false)
  
  const moveState = useRef({
    forward: false,
    backward: false,
    left: false,
    right: false,
    jump: false,
  })

  useEffect(() => {
    camera.position.set(0, 5, 0)

    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.code) {
        case 'KeyW': moveState.current.forward = true; break
        case 'KeyS': moveState.current.backward = true; break
        case 'KeyA': moveState.current.left = true; break
        case 'KeyD': moveState.current.right = true; break
        case 'Space': moveState.current.jump = true; break
      }
    }

    const handleKeyUp = (e: KeyboardEvent) => {
      switch (e.code) {
        case 'KeyW': moveState.current.forward = false; break
        case 'KeyS': moveState.current.backward = false; break
        case 'KeyA': moveState.current.left = false; break
        case 'KeyD': moveState.current.right = false; break
        case 'Space': moveState.current.jump = false; break
      }
    }

    const handleLockChange = () => {
      setIsLocked(document.pointerLockElement !== null)
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('keyup', handleKeyUp)
    document.addEventListener('pointerlockchange', handleLockChange)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('keyup', handleKeyUp)
      document.removeEventListener('pointerlockchange', handleLockChange)
    }
  }, [camera])

  useFrame((_, delta) => {
    if (!isLocked) return

    const speed = 8
    const jumpForce = 8
    const gravity = 20

    direction.current.z = Number(moveState.current.forward) - Number(moveState.current.backward)
    direction.current.x = Number(moveState.current.right) - Number(moveState.current.left)
    direction.current.normalize()

    const forward = new THREE.Vector3()
    camera.getWorldDirection(forward)
    forward.y = 0
    forward.normalize()

    const right = new THREE.Vector3()
    right.crossVectors(forward, new THREE.Vector3(0, 1, 0))

    velocity.current.x = 0
    velocity.current.z = 0

    if (moveState.current.forward || moveState.current.backward) {
      velocity.current.add(forward.multiplyScalar(direction.current.z * speed * delta))
    }
    if (moveState.current.left || moveState.current.right) {
      velocity.current.add(right.multiplyScalar(direction.current.x * speed * delta))
    }

    velocity.current.y -= gravity * delta

    if (moveState.current.jump && camera.position.y <= 5.1) {
      velocity.current.y = jumpForce
    }

    // eslint-disable-next-line
    camera.position.x += velocity.current.x
    // eslint-disable-next-line
    camera.position.y += velocity.current.y * delta
    // eslint-disable-next-line
    camera.position.z += velocity.current.z

    if (camera.position.y < 2) {
      camera.position.y = 5
      velocity.current.y = 0
    }
  })

  return null
}

function Scene({ blocks, setBlocks }: { blocks: Map<string, number>; setBlocks: React.Dispatch<React.SetStateAction<Map<string, number>>> }) {
  const { camera, raycaster, scene } = useThree()
  const [selectedBlock, setSelectedBlock] = useState(BLOCK_TYPES.GRASS)

  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault()
    }

    const handleClick = (e: MouseEvent) => {
      if (e.button === 0) {
        raycaster.setFromCamera(new THREE.Vector2(0, 0), camera)
        const intersects = raycaster.intersectObjects(scene.children, true)
        
        for (const intersect of intersects) {
          if (intersect.object.type === 'InstancedMesh') {
            const point = intersect.point.add(intersect.face!.normal.clone().multiplyScalar(-0.5))
            const x = Math.floor(point.x)
            const y = Math.floor(point.y)
            const z = Math.floor(point.z)
            const key = `${x},${y},${z}`
            
            if (blocks.has(key)) {
              const newBlocks = new Map(blocks)
              newBlocks.delete(key)
              setBlocks(newBlocks)
              break
            }
          }
        }
      } else if (e.button === 2) {
        raycaster.setFromCamera(new THREE.Vector2(0, 0), camera)
        const intersects = raycaster.intersectObjects(scene.children, true)
        
        for (const intersect of intersects) {
          if (intersect.object.type === 'InstancedMesh') {
            const point = intersect.point.add(intersect.face!.normal.clone().multiplyScalar(0.5))
            const x = Math.floor(point.x)
            const y = Math.floor(point.y)
            const z = Math.floor(point.z)
            const key = `${x},${y},${z}`
            
            if (!blocks.has(key)) {
              const newBlocks = new Map(blocks)
              newBlocks.set(key, selectedBlock)
              setBlocks(newBlocks)
              break
            }
          }
        }
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      const num = parseInt(e.key)
      if (num >= 1 && num <= 6) {
        const blockTypes = [BLOCK_TYPES.GRASS, BLOCK_TYPES.DIRT, BLOCK_TYPES.STONE, BLOCK_TYPES.WOOD, BLOCK_TYPES.LEAVES, BLOCK_TYPES.SAND]
        setSelectedBlock(blockTypes[num - 1])
      }
    }

    document.addEventListener('mousedown', handleClick)
    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('contextmenu', handleContextMenu)

    return () => {
      document.removeEventListener('mousedown', handleClick)
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('contextmenu', handleContextMenu)
    }
  }, [camera, raycaster, scene, blocks, selectedBlock, setBlocks])

  const SkyEl = 'sky' as any
  const AmbientLight = 'ambientLight' as any
  const DirectionalLight = 'directionalLight' as any

  return (
    <>
      <SkyEl sunPosition={[100, 20, 100]} />
      <AmbientLight intensity={0.5} />
      <DirectionalLight position={[10, 10, 5]} intensity={1} castShadow />
      <VoxelWorld blocks={blocks} />
      <Player />
    </>
  )
}

function LoadingScreen() {
  return (
    <div className="absolute inset-0 bg-black flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-[#00ff88] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-[#00ff88]">Loading World...</p>
      </div>
    </div>
  )
}

export default function GameView({ server, onLeave }: GameViewProps) {
  const [blocks, setBlocks] = useState<Map<string, number>>(() => generateTerrain())
  const [showPauseMenu, setShowPauseMenu] = useState(false)
  const [selectedBlock, setSelectedBlock] = useState(BLOCK_TYPES.GRASS)

  const blockTypes = [
    { type: BLOCK_TYPES.GRASS, color: BLOCK_COLORS[BLOCK_TYPES.GRASS], name: 'Grass' },
    { type: BLOCK_TYPES.DIRT, color: BLOCK_COLORS[BLOCK_TYPES.DIRT], name: 'Dirt' },
    { type: BLOCK_TYPES.STONE, color: BLOCK_COLORS[BLOCK_TYPES.STONE], name: 'Stone' },
    { type: BLOCK_TYPES.WOOD, color: BLOCK_COLORS[BLOCK_TYPES.WOOD], name: 'Wood' },
    { type: BLOCK_TYPES.LEAVES, color: BLOCK_COLORS[BLOCK_TYPES.LEAVES], name: 'Leaves' },
    { type: BLOCK_TYPES.SAND, color: BLOCK_COLORS[BLOCK_TYPES.SAND], name: 'Sand' },
  ]

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowPauseMenu(prev => !prev)
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <div className="fixed inset-0 bg-black">
      <Suspense fallback={<LoadingScreen />}>
        <Canvas shadows camera={{ fov: 75 }}>
          <Scene blocks={blocks} setBlocks={setBlocks} />
          <PointerLockControls />
        </Canvas>
      </Suspense>

      <div className="absolute top-4 left-4 bg-black/50 backdrop-blur px-4 py-2 rounded-lg">
        <p className="text-white font-bold">{server.name}</p>
        <p className="text-[#00ff88] text-sm">{server.tokenSymbol}</p>
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <div className="w-4 h-4 border-2 border-white/50 rounded-full"></div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {blockTypes.map((block, index) => (
          <button
            key={block.type}
            onClick={() => setSelectedBlock(block.type)}
            className={`w-12 h-12 border-2 transition-all ${
              selectedBlock === block.type 
                ? 'border-[#00ff88] glow' 
                : 'border-[#2a2a3a] hover:border-white'
            }`}
            style={{ backgroundColor: block.color }}
            title={block.name}
          />
        ))}
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/50 text-sm">
        Click to play • WASD to move • Space to jump • Left click: Break • Right click: Place
      </div>

      {showPauseMenu && (
        <div className="absolute inset-0 bg-black/80 flex items-center justify-center">
          <div className="card-bg border border-[#2a2a3a] rounded-xl p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Paused</h2>
            <p className="text-[#8a8a9a] mb-6">Press ESC to resume</p>
            <button
              onClick={onLeave}
              className="px-6 py-3 bg-[#ff4757] text-white font-bold rounded-lg hover:bg-[#ff3344]"
            >
              Leave Server
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
