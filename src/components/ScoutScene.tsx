import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Float, OrbitControls, RoundedBox } from '@react-three/drei'
import { useRef, useState } from 'react'
import * as THREE from 'three'

const bone = '#ded6c8'
const orange = '#ef5b2a'
const dark = '#242624'
const blue = '#135be8'

function Scout({ active, onActivate, reducedMotion }: { active: boolean; onActivate: () => void; reducedMotion: boolean }) {
  const rig = useRef<THREE.Group>(null)
  const head = useRef<THREE.Group>(null)
  const lens = useRef<THREE.Mesh>(null)
  const rightArm = useRef<THREE.Group>(null)

  useFrame((state, delta) => {
    if (!rig.current || !head.current || !lens.current) return
    const t = state.clock.elapsedTime
    rig.current.rotation.y = THREE.MathUtils.damp(rig.current.rotation.y, state.pointer.x * .22, 3, delta)
    head.current.rotation.y = THREE.MathUtils.damp(head.current.rotation.y, state.pointer.x * .38, 4, delta)
    head.current.rotation.x = THREE.MathUtils.damp(head.current.rotation.x, -state.pointer.y * .16, 4, delta)
    lens.current.scale.setScalar(reducedMotion ? 1 : 1 + Math.sin(t * 2.4) * .025)
    const lensMaterial = lens.current.material as THREE.MeshPhysicalMaterial
    lensMaterial.emissiveIntensity = THREE.MathUtils.damp(lensMaterial.emissiveIntensity, active ? 1.7 : .18, 7, delta)
    if (rightArm.current) {
      const resting = -.18
      const scanning = -1.15 + Math.sin(t * 9) * .13
      rightArm.current.rotation.z = THREE.MathUtils.damp(rightArm.current.rotation.z, active ? scanning : resting, 6, delta)
    }
  })

  return <Float speed={reducedMotion ? 0 : 1.25} rotationIntensity={reducedMotion ? 0 : .08} floatIntensity={reducedMotion ? 0 : .16}>
    <group
      ref={rig}
      position={[0, -.15, 0]}
      rotation={[0, -.18, 0]}
      onClick={(event) => { event.stopPropagation(); onActivate() }}
      onPointerOver={(event) => { event.stopPropagation(); document.body.style.cursor = 'pointer' }}
      onPointerOut={() => { document.body.style.cursor = '' }}
    >
      <group position={[0, -.7, 0]}>
        <RoundedBox args={[1.5, 1.18, .88]} radius={.22} smoothness={4}>
          <meshStandardMaterial color={bone} roughness={.7} metalness={.12} />
        </RoundedBox>
        <RoundedBox args={[1.04, .65, .94]} radius={.14} smoothness={4} position={[.12, .08, .02]}>
          <meshStandardMaterial color={orange} roughness={.55} metalness={.18} />
        </RoundedBox>
        <mesh position={[-.42, -.28, .48]}><boxGeometry args={[.3, .12, .03]} /><meshStandardMaterial color={dark} /></mesh>
        {[-1, 1].map((side) => <group ref={side === 1 ? rightArm : undefined} key={side} position={[side * .93, .1, 0]} rotation={[0, 0, side * -.18]}>
          <mesh><sphereGeometry args={[.23, 20, 20]} /><meshStandardMaterial color={dark} roughness={.6} /></mesh>
          <mesh position={[side * .08, -.52, 0]}><capsuleGeometry args={[.12, .62, 6, 12]} /><meshStandardMaterial color={bone} roughness={.7} /></mesh>
          <mesh position={[side * .12, -.96, .02]}><sphereGeometry args={[.17, 16, 16]} /><meshStandardMaterial color={orange} /></mesh>
        </group>)}
      </group>
      <mesh position={[0, .02, 0]}><cylinderGeometry args={[.25, .31, .36, 24]} /><meshStandardMaterial color={dark} metalness={.5} roughness={.35} /></mesh>
      <group ref={head} position={[0, .6, 0]}>
        <RoundedBox args={[1.62, .92, 1.03]} radius={.22} smoothness={5}>
          <meshStandardMaterial color={bone} roughness={.6} metalness={.16} />
        </RoundedBox>
        <RoundedBox args={[.98, .63, .08]} radius={.15} smoothness={4} position={[.22, -.02, .54]}>
          <meshStandardMaterial color={dark} metalness={.6} roughness={.32} />
        </RoundedBox>
        <mesh ref={lens} position={[.22, -.02, .61]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[.25, .29, .16, 32]} />
          <meshPhysicalMaterial color={blue} roughness={.08} metalness={.3} clearcoat={1} emissive={blue} emissiveIntensity={.18} />
        </mesh>
        <mesh position={[-.67, .1, .52]}><boxGeometry args={[.08, .4, .07]} /><meshStandardMaterial color={orange} /></mesh>
      </group>
      {[-1, 1].map((side) => <group key={`leg-${side}`} position={[side * .45, -1.58, .02]}>
        <mesh><capsuleGeometry args={[.18, .52, 8, 16]} /><meshStandardMaterial color={dark} /></mesh>
        <RoundedBox args={[.72, .32, .95]} radius={.13} smoothness={4} position={[side * .05, -.54, .14]}>
          <meshStandardMaterial color={side === 1 ? orange : bone} roughness={.68} />
        </RoundedBox>
      </group>)}
    </group>
  </Float>
}

export function ScoutScene({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const [active, setActive] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  const activate = () => {
    setActive(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setActive(false), 1800)
  }

  return <div className={`scout-stage ${active ? 'is-scanning' : ''}`} aria-label="Interactive 3D model of Scout-01. Drag to rotate and click the robot to scan.">
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, .1, 6.2], fov: 38 }} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}>
      <ambientLight intensity={1.8} />
      <directionalLight position={[-3, 5, 5]} intensity={3.2} color="#fff4dc" />
      <directionalLight position={[4, 1, 2]} intensity={2.2} color={blue} />
      <Scout active={active} onActivate={activate} reducedMotion={reducedMotion} />
      <ContactShadows position={[0, -2.33, 0]} opacity={.32} scale={5} blur={2.6} far={4} />
      <OrbitControls makeDefault enablePan={false} enableZoom={false} minPolarAngle={Math.PI * .36} maxPolarAngle={Math.PI * .64} minAzimuthAngle={-Math.PI * .42} maxAzimuthAngle={Math.PI * .42} rotateSpeed={.65} />
    </Canvas>
    <div className="scan-line" aria-hidden="true" />
    <span className="target-corner tl" /><span className="target-corner tr" /><span className="target-corner bl" /><span className="target-corner br" />
    <button className="scan-trigger" type="button" onClick={activate}>{active ? 'SCANNING…' : 'CLICK TO SCAN'}</button>
    <div className="scout-readout"><span>SCOUT–01</span><strong>{active ? 'TARGET LOCK / ACQUIRED' : 'DRAG TO ROTATE / CLICK TO SCAN'}</strong></div>
  </div>
}
