import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, OrbitControls, RoundedBox } from '@react-three/drei'
import { useMemo, useRef, useState } from 'react'
import * as THREE from 'three'

const bone = '#d8d0c2'
const graphite = '#1d211f'
const orange = '#ef5b2a'
const cobalt = '#145be7'

const modules = [
  { name: 'INTERFACE', color: bone, accent: orange },
  { name: 'API', color: '#bfc5c1', accent: cobalt },
  { name: 'MODEL', color: orange, accent: graphite },
  { name: 'QUEUE', color: '#d8d0c2', accent: orange },
  { name: 'DATA', color: graphite, accent: cobalt },
  { name: 'OBSERVE', color: cobalt, accent: bone },
]

function Cartridge({ index, exploded }: { index: number; exploded: boolean }) {
  const group = useRef<THREE.Group>(null)
  const item = modules[index]
  const baseY = 1.45 - index * .58
  const baseX = index % 2 === 0 ? -.34 : .34

  useFrame((_, delta) => {
    if (!group.current) return
    const spread = exploded ? (index % 2 === 0 ? -.78 : .78) : baseX
    const depth = exploded ? (index - 2.5) * .24 : 0
    group.current.position.x = THREE.MathUtils.damp(group.current.position.x, spread, 5, delta)
    group.current.position.z = THREE.MathUtils.damp(group.current.position.z, depth, 5, delta)
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, exploded ? (index % 2 === 0 ? -.16 : .16) : 0, 5, delta)
  })

  return <group ref={group} position={[baseX, baseY, 0]}>
    <RoundedBox args={[2.35, .48, .58]} radius={.1} smoothness={5}>
      <meshStandardMaterial color={item.color} metalness={item.color === graphite ? .65 : .28} roughness={item.color === graphite ? .28 : .48} />
    </RoundedBox>
    <mesh position={[-.78, 0, .305]}><boxGeometry args={[.52, .12, .025]} /><meshStandardMaterial color={item.accent} emissive={item.accent} emissiveIntensity={.12} /></mesh>
    <mesh position={[.75, 0, .31]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[.07, .07, .035, 20]} /><meshStandardMaterial color={index === 4 ? orange : cobalt} emissive={index === 4 ? orange : cobalt} emissiveIntensity={.55} /></mesh>
    {[-1, 1].map(side => <mesh key={side} position={[side * 1.24, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[.12, .12, .16, 16]} /><meshStandardMaterial color={graphite} metalness={.75} roughness={.22} /></mesh>)}
  </group>
}

function SystemCore({ exploded, reducedMotion, onToggle }: { exploded: boolean; reducedMotion: boolean; onToggle: () => void }) {
  const rig = useRef<THREE.Group>(null)
  const ring = useRef<THREE.Mesh>(null)
  const pulse = useRef<THREE.Mesh>(null)
  const cables = useMemo(() => [
    new THREE.CatmullRomCurve3([new THREE.Vector3(-1.8, 1.6, -.3), new THREE.Vector3(-2.15, .5, -.15), new THREE.Vector3(-1.7, -1.55, .1)]),
    new THREE.CatmullRomCurve3([new THREE.Vector3(1.75, 1.5, -.25), new THREE.Vector3(2.12, .2, .05), new THREE.Vector3(1.7, -1.5, .2)]),
  ], [])

  useFrame((state, delta) => {
    if (!rig.current || !ring.current || !pulse.current) return
    if (!reducedMotion) ring.current.rotation.z += delta * .08
    rig.current.rotation.z = THREE.MathUtils.damp(rig.current.rotation.z, exploded ? -.025 : 0, 4, delta)
    const targetScale = exploded ? 1.18 : reducedMotion ? 1 : 1 + Math.sin(state.clock.elapsedTime * 1.6) * .025
    pulse.current.scale.setScalar(THREE.MathUtils.damp(pulse.current.scale.x, targetScale, 5, delta))
  })

  return <group
    ref={rig}
    onClick={(event) => { event.stopPropagation(); onToggle() }}
    onPointerOver={(event) => { event.stopPropagation(); document.body.style.cursor = 'pointer' }}
    onPointerOut={() => { document.body.style.cursor = '' }}
  >
    <mesh ref={ring} position={[0, 0, -.62]}><torusGeometry args={[2.18, .045, 10, 96]} /><meshStandardMaterial color={cobalt} metalness={.65} roughness={.25} /></mesh>
    <mesh position={[0, 0, -.64]}><torusGeometry args={[1.72, .018, 8, 96]} /><meshStandardMaterial color={orange} emissive={orange} emissiveIntensity={.35} /></mesh>
    <RoundedBox args={[.34, 4.05, .38]} radius={.12} smoothness={5} position={[0, 0, -.05]}>
      <meshStandardMaterial color={graphite} metalness={.72} roughness={.24} />
    </RoundedBox>
    {modules.map((_, index) => <Cartridge key={index} index={index} exploded={exploded} />)}
    <mesh ref={pulse} position={[0, .02, .62]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[.33, .38, .24, 40]} />
      <meshPhysicalMaterial color={orange} emissive={orange} emissiveIntensity={.6} metalness={.25} roughness={.18} clearcoat={1} />
    </mesh>
    {cables.map((curve, index) => <mesh key={index}><tubeGeometry args={[curve, 40, .025, 8, false]} /><meshStandardMaterial color={index ? cobalt : orange} emissive={index ? cobalt : orange} emissiveIntensity={.28} /></mesh>)}
    {[[-2.18, 0], [2.18, 0], [0, 2.18], [0, -2.18]].map(([x, y], index) => <mesh key={index} position={[x, y, -.58]}><sphereGeometry args={[.09, 18, 18]} /><meshStandardMaterial color={index % 2 ? orange : bone} metalness={.45} /></mesh>)}
  </group>
}

export function ScoutScene({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const [exploded, setExploded] = useState(false)
  return <div className={`scout-stage ${exploded ? 'is-scanning' : ''}`} aria-label="Interactive 3D system core. Drag to rotate and click to separate or assemble its layers.">
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, .05, 7.4], fov: 39 }} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}>
      <ambientLight intensity={1.6} />
      <hemisphereLight args={['#fff4df', '#2b302d', 2.1]} />
      <directionalLight position={[-4, 7, 6]} intensity={4.1} color="#fff0d0" />
      <directionalLight position={[5, 1, 4]} intensity={2.2} color={cobalt} />
      <SystemCore exploded={exploded} reducedMotion={reducedMotion} onToggle={() => setExploded(value => !value)} />
      <ContactShadows position={[0, -2.36, 0]} opacity={.35} scale={6} blur={2.4} far={5} />
      <OrbitControls makeDefault enablePan={false} enableZoom={false} minPolarAngle={Math.PI * .3} maxPolarAngle={Math.PI * .7} minAzimuthAngle={-Math.PI * .8} maxAzimuthAngle={Math.PI * .8} rotateSpeed={.7} target={[0, 0, 0]} />
    </Canvas>
    <div className="scan-line" aria-hidden="true" />
    <span className="target-corner tl" /><span className="target-corner tr" /><span className="target-corner bl" /><span className="target-corner br" />
    <button className="scan-trigger" type="button" onClick={() => setExploded(value => !value)}>{exploded ? 'ASSEMBLE CORE' : 'EXPLODE SYSTEM'}</button>
    <div className="scout-readout"><span>SYSTEM CORE / 01</span><strong>{exploded ? 'LAYERS / EXPOSED' : 'DRAG TO ROTATE / CLICK TO EXPLODE'}</strong></div>
  </div>
}
