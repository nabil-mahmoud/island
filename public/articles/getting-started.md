# Getting Started with 3D

Welcome to the Knowledge Archipelago! This is your first step into a larger world.

## React Three Fiber

React Three Fiber is a React renderer for three.js. It allows you to build 3D scenes using reusable components.

Here is some sample code:

```javascript
import { Canvas } from '@react-three/fiber'

export default function App() {
  return (
    <Canvas>
      <mesh>
        <boxGeometry />
        <meshStandardMaterial color="hotpink" />
      </mesh>
    </Canvas>
  )
}
```

Enjoy your journey!
