import '@web3modal/wagmi'

declare module '@react-three/fiber' {
  interface ThreeElements {
    instancedMesh: any
    boxGeometry: any
    meshStandardMaterial: any
    ambientLight: any
    directionalLight: any
    sky: any
    pointerLockControls: any
  }
}

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'w3m-button': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement> & {
        balance?: 'show' | 'hide'
        label?: string
        loadingLabel?: string
      }, HTMLElement>
    }
  }
}
