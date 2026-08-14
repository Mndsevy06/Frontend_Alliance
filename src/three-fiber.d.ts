/**
 * Augmente React.JSX.IntrinsicElements avec les éléments Three.js.
 *
 * Avec « "jsx": "react-jsx" » (React 18+), TypeScript utilise
 * React.JSX.IntrinsicElements, pas le namespace JSX global.
 * @react-three/fiber v8 augmente le JSX global, ce qui ne fonctionne
 * pas avec la nouvelle JSX transform. On corrige ici.
 */
import type { ThreeElements } from '@react-three/fiber';

declare module 'react' {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {}
  }
}
