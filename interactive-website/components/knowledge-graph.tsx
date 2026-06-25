'use client'

import { useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Text } from '@react-three/drei'
import * as THREE from 'three'
import { useRouter } from 'next/navigation'

interface Node {
  id: string
  title: string
  description: string
  topic: string
  path: string
}

interface Edge {
  source: string
  target: string
  label: string
}

interface GraphData {
  nodes: Node[]
  edges: Edge[]
}

function applyForceLayout(nodes: Node[], edges: Edge[], width: number, height: number) {
  const positions = new Map<string, THREE.Vector3>()
  const velocities = new Map<string, THREE.Vector3>()
  
  for (const n of nodes) {
    positions.set(n.id, new THREE.Vector3(
      (Math.random() - 0.5) * width,
      (Math.random() - 0.5) * height,
      (Math.random() - 0.5) * height * 0.5
    ))
    velocities.set(n.id, new THREE.Vector3())
  }

  const REPULSION = 8000
  const ATTRACTION = 0.005
  const DAMPING = 0.9
  const ITERATIONS = 80

  for (let iter = 0; iter < ITERATIONS; iter++) {
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = positions.get(nodes[i].id)!
        const b = positions.get(nodes[j].id)!
        const diff = new THREE.Vector3().copy(a).sub(b)
        const dist = Math.max(diff.length(), 10)
        const force = REPULSION / (dist * dist)
        diff.normalize().multiplyScalar(force)
        velocities.get(nodes[i].id)!.add(diff)
        velocities.get(nodes[j].id)!.sub(diff)
      }
    }

    for (const edge of edges) {
      const a = positions.get(edge.source)
      const b = positions.get(edge.target)
      if (!a || !b) continue
      const diff = new THREE.Vector3().copy(b).sub(a)
      const dist = diff.length()
      diff.normalize().multiplyScalar(dist * ATTRACTION)
      velocities.get(edge.source)!.add(diff)
      velocities.get(edge.target)!.sub(diff)
    }

    for (const n of nodes) {
      const v = velocities.get(n.id)!
      v.multiplyScalar(DAMPING)
      positions.get(n.id)!.add(v)
    }
  }

  return positions
}

const TOPIC_COLORS: Record<string, string> = {
  foundations: '#2563eb',
  'modern-architecture': '#059669',
  llms: '#d97706',
  frameworks: '#7c3aed',
  'agents-production': '#be185d',
  'cloud-mlops': '#0891b2',
  'system-design': '#ca8a04',
  'model-optimization': '#dc2626',
  'mechanistic-interpretability': '#6366f1',
  'safety-alignment': '#e11d48',
  capstone: '#84cc16',
}

function GraphNode({ node, pos, selected, onClick }: { node: Node; pos: THREE.Vector3; selected: boolean; onClick: () => void }) {
  const color = TOPIC_COLORS[node.topic] || '#64748b'
  return (
    <group position={pos} onClick={onClick}>
      <mesh>
        <sphereGeometry args={[selected ? 8 : 5, 16, 16]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={selected ? 0.5 : 0.2} />
      </mesh>
      <Text position={[0, 8, 0]} fontSize={3} color="white" anchorX="center" anchorY="bottom" maxWidth={40}>
        {node.title}
      </Text>
    </group>
  )
}

function GraphEdges({ edges, positions }: { edges: Edge[]; positions: Map<string, THREE.Vector3> }) {
  return (
    <>
      {edges.map((edge, i) => {
        const a = positions.get(edge.source)
        const b = positions.get(edge.target)
        if (!a || !b) return null
        return (
          <line key={i}>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                count={2}
                array={new Float32Array([a.x, a.y, a.z, b.x, b.y, b.z])}
                itemSize={3}
              />
            </bufferGeometry>
            <lineBasicMaterial color="#334155" opacity={0.3} transparent />
          </line>
        )
      })}
    </>
  )
}

export default function KnowledgeGraph({ data, initialTopic }: { data: GraphData; initialTopic?: string }) {
  const router = useRouter()
  const [selected, setSelected] = useState<string | null>(null)
  const [positions, setPositions] = useState<Map<string, THREE.Vector3>>(new Map())

  useEffect(() => {
    const w = typeof window !== 'undefined' ? window.innerWidth : 800
    const h = typeof window !== 'undefined' ? window.innerHeight : 600
    const spread = Math.min(w, h) * 0.25
    const newPos = applyForceLayout(data.nodes, data.edges, spread, spread)
    setPositions(newPos)
  }, [data])

  const filteredNodes = initialTopic ? data.nodes.filter(n => n.topic === initialTopic) : data.nodes
  const filteredIds = new Set(filteredNodes.map(n => n.id))
  const filteredEdges = data.edges.filter(e => filteredIds.has(e.source) && filteredIds.has(e.target))

  if (positions.size === 0) {
    return <div className="w-full h-full bg-[#0a0a1a]" />
  }

  return (
    <div className="canvas-container">
      <Canvas camera={{ position: [0, 0, 350], fov: 55 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[200, 200, 200]} intensity={0.8} />
        <pointLight position={[-200, -200, -200]} intensity={0.3} />
        <OrbitControls enableDamping dampingFactor={0.1} minDistance={50} maxDistance={1500} />
        
        <GraphEdges edges={filteredEdges} positions={positions} />
        {filteredNodes.map(node => {
          const pos = positions.get(node.id)
          if (!pos) return null
          return (
            <GraphNode
              key={node.id}
              node={node}
              pos={pos}
              selected={selected === node.id}
              onClick={() => {
                setSelected(node.id)
                router.push(node.path)
              }}
            />
          )
        })}
      </Canvas>

      {selected && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-slate-900/90 backdrop-blur border border-slate-700 rounded-lg p-4 max-w-md text-center z-50">
          {(() => {
            const node = data.nodes.find(n => n.id === selected)
            if (!node) return null
            return (
              <>
                <h3 className="text-white font-semibold text-lg">{node.title}</h3>
                <p className="text-slate-400 text-sm mt-1">{node.description || 'No description available'}</p>
                <a href={node.path} className="text-blue-400 text-sm mt-2 inline-block hover:underline">Open lesson →</a>
              </>
            )
          })()}
        </div>
      )}
    </div>
  )
}
