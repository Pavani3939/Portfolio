import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

// Generate 3D spherical particle distribution (exact formula from reference)
function generateSpherePoints(count, radius) {
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const dist = radius * Math.cbrt(Math.random())
    const theta = Math.random() * 2 * Math.PI
    const phi = Math.acos(2 * Math.random() - 1)
    positions[i * 3] = dist * Math.sin(phi) * Math.cos(theta)
    positions[i * 3 + 1] = dist * Math.sin(phi) * Math.sin(theta)
    positions[i * 3 + 2] = dist * Math.cos(phi)
  }
  return positions
}

// Generate circular glow texture for realistic round sparkling dots
function createDotTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 64
  canvas.height = 64
  const ctx = canvas.getContext('2d')
  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)')
  grad.addColorStop(0.2, 'rgba(255, 255, 255, 0.9)')
  grad.addColorStop(0.5, 'rgba(230, 200, 255, 0.4)')
  grad.addColorStop(0.8, 'rgba(182, 0, 168, 0.15)')
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)')
  ctx.fillStyle = grad
  ctx.beginPath()
  ctx.arc(32, 32, 32, 0, Math.PI * 2)
  ctx.fill()
  return new THREE.CanvasTexture(canvas)
}

export default function HeroCanvas() {
  const mountRef = useRef(null)

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const width = container.clientWidth || window.innerWidth
    const height = container.clientHeight || window.innerHeight

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100)
    camera.position.set(0, 0, 1.35)

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    const dotTexture = createDotTexture()

    // 2. Cloud 1: Deep Purple Cloud (5000 points, radius 1.8)
    const geom1 = new THREE.BufferGeometry()
    geom1.setAttribute('position', new THREE.BufferAttribute(generateSpherePoints(5500, 1.8), 3))
    const mat1 = new THREE.PointsMaterial({
      color: new THREE.Color('#7621B0'),
      size: 0.012,
      map: dotTexture,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const points1 = new THREE.Points(geom1, mat1)
    const group1 = new THREE.Group()
    group1.rotation.z = Math.PI / 6
    group1.add(points1)
    scene.add(group1)

    // 3. Cloud 2: Radiant Magenta & Pink Cloud (2500 points, radius 2.2)
    const geom2 = new THREE.BufferGeometry()
    geom2.setAttribute('position', new THREE.BufferAttribute(generateSpherePoints(2800, 2.2), 3))
    const mat2 = new THREE.PointsMaterial({
      color: new THREE.Color('#B600A8'),
      size: 0.016,
      map: dotTexture,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const points2 = new THREE.Points(geom2, mat2)
    scene.add(points2)

    // 4. Cloud 3: Foreground Starlight Accent Dots (400 points, glowing white/cyan)
    const geom3 = new THREE.BufferGeometry()
    geom3.setAttribute('position', new THREE.BufferAttribute(generateSpherePoints(450, 1.2), 3))
    const mat3 = new THREE.PointsMaterial({
      color: new THREE.Color('#d7e2ea'),
      size: 0.018,
      map: dotTexture,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const points3 = new THREE.Points(geom3, mat3)
    scene.add(points3)

    // 5. Mouse Parallax
    let mouseX = 0
    let mouseY = 0
    let targetX = 0
    let targetY = 0

    const handleMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1
      mouseY = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('mousemove', handleMouseMove)

    // 6. Resize handling
    const handleResize = () => {
      if (!container || !renderer) return
      const w = container.clientWidth || window.innerWidth
      const h = container.clientHeight || window.innerHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    }
    window.addEventListener('resize', handleResize)

    // 7. Animation Loop
    let lastTime = performance.now()
    let animId

    const animate = (now) => {
      const delta = (now - lastTime) / 1000
      lastTime = now

      // Smooth mouse follow
      targetX += (mouseX * 0.15 - targetX) * 0.05
      targetY += (mouseY * 0.15 - targetY) * 0.05

      // Continuous flowing rotation exactly as in reference site
      group1.rotation.x -= delta / 12
      group1.rotation.y -= delta / 18

      points2.rotation.y += delta / 20
      points2.rotation.z += delta / 25

      points3.rotation.x += delta / 15
      points3.rotation.y += delta / 22

      // Apply parallax
      scene.rotation.y = targetX * 0.5
      scene.rotation.x = -targetY * 0.3

      renderer.render(scene, camera)
      animId = requestAnimationFrame(animate)
    }

    animId = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animId)
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
      renderer.dispose()
      geom1.dispose()
      mat1.dispose()
      geom2.dispose()
      mat2.dispose()
      geom3.dispose()
      mat3.dispose()
      dotTexture.dispose()
    }
  }, [])

  return (
    <div
      ref={mountRef}
      className="hero-canvas"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    />
  )
}
