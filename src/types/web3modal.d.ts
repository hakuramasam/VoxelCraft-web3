import '@web3modal/wagmi'
import { ThreeElements } from '@react-three/fiber'

declare global {
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {
      'w3m-button': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement> & {
        balance?: 'show' | 'hide'
        label?: string
        loadingLabel?: string
      }, HTMLElement>
      'w3m-network-button': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>
      'w3m-connect-button': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>
      'w3m-account-button': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>
    }
  }
}
