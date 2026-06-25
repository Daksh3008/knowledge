'use client'

import { useRef, useEffect } from 'react'
import { Engine, Scene, ArcRotateCamera, HemisphericLight, Vector3, MeshBuilder, StandardMaterial, Color3 } from 'babylonjs'

export default function BabylonViewer({ sceneType }: { sceneType: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!canvasRef.current) return
    const engine = new Engine(canvasRef.current, true)
    const scene = new Scene(engine)
    scene.clearColor = new Color3(0.04, 0.04, 0.1)

    const camera = new ArcRotateCamera('camera', -Math.PI / 2, Math.PI / 3, 20, Vector3.Zero(), scene)
    camera.attachControl(canvasRef.current, true)

    const light = new HemisphericLight('light', new Vector3(1, 1, 0), scene)
    light.intensity = 0.7

    if (sceneType === 'neuron') {
      buildNeuron(scene)
    } else if (sceneType === 'transformer') {
      buildTransformer(scene)
    }

    engine.runRenderLoop(() => scene.render())
    const handleResize = () => engine.resize()
    window.addEventListener('resize', handleResize)
    return () => { engine.dispose(); window.removeEventListener('resize', handleResize) }
  }, [sceneType])

  return <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block' }} />
}

function buildNeuron(scene: Scene) {
  const soma = MeshBuilder.CreateSphere('soma', { diameter: 3 }, scene)
  const somaMat = new StandardMaterial('somaMat', scene)
  somaMat.diffuseColor = new Color3(0.9, 0.4, 0.1)
  somaMat.emissiveColor = new Color3(0.3, 0.1, 0.02)
  soma.material = somaMat

  const dendritePositions = [
    [5, 1, 0], [-4, 2, 0], [3, -3, 2], [-5, -1, -2], [0, 4, -3], [2, -4, 1]
  ]
  for (const pos of dendritePositions) {
    const dendrite = MeshBuilder.CreateCylinder('dendrite', { height: 2, diameter: 0.3 }, scene)
    dendrite.position = new Vector3(pos[0] * 0.6, pos[1] * 0.6, pos[2] * 0.6)
    dendrite.lookAt(new Vector3(pos[0], pos[1], pos[2]))
  }

  const axon = MeshBuilder.CreateCylinder('axon', { height: 8, diameter: 0.2 }, scene)
  axon.position = new Vector3(-4, 0, 0)
  axon.rotation.z = Math.PI / 2

  for (let i = -2; i <= 2; i++) {
    const terminal = MeshBuilder.CreateSphere('terminal', { diameter: 0.5 }, scene)
    terminal.position = new Vector3(-8, i * 0.8, 0)
  }
}

function buildTransformer(scene: Scene) {
  const block = MeshBuilder.CreateBox('encoder', { size: 4 }, scene)
  const blockMat = new StandardMaterial('blockMat', scene)
  blockMat.diffuseColor = new Color3(0.15, 0.4, 0.9)
  blockMat.wireframe = true
  block.material = blockMat

  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2
    const head = MeshBuilder.CreateSphere('head', { diameter: 0.6 }, scene)
    head.position = new Vector3(Math.cos(angle) * 1.5, Math.sin(angle) * 1.5, 0)
    const headMat = new StandardMaterial('headMat', scene)
    headMat.diffuseColor = new Color3(0.9, 0.6, 0.1)
    headMat.emissiveColor = new Color3(0.3, 0.2, 0.02)
    head.material = headMat
  }

  for (let i = -1; i <= 1; i += 2) {
    const arrow = MeshBuilder.CreateCylinder('arrow', { height: 2, diameter: 0.1 }, scene)
    arrow.position = new Vector3(i * 3.5, 0, 0)
    arrow.rotation.z = Math.PI / 2
  }
}
