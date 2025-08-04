import { useEffect, useRef, useState } from 'react'

const BackgroundEffects = () => {
  const canvasRef = useRef(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animationId

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    // Mouse tracking
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)

    // Enhanced particle system with multiple types
    const particles = []
     const particleCount = 0

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.size = Math.random() * 4 + 1
        this.speedX = Math.random() * 2 - 1
        this.speedY = Math.random() * 2 - 1
        this.opacity = Math.random() * 0.8 + 0.2
        this.type = Math.floor(Math.random() * 4) // 0: diamond, 1: circle, 2: square, 3: triangle
        this.angle = Math.random() * Math.PI * 2
        this.rotationSpeed = (Math.random() - 0.5) * 0.03
        this.pulseSpeed = Math.random() * 0.02 + 0.01
        this.pulsePhase = Math.random() * Math.PI * 2
        this.color = this.getRandomColor()
        this.originalColor = this.color
        this.targetColor = this.getRandomColor()
        this.colorTransition = 0
        this.colorSpeed = Math.random() * 0.01 + 0.005
      }

      getRandomColor() {
        const colors = [
          `rgba(59, 130, 246, ${this.opacity})`, // blue
          `rgba(20, 184, 166, ${this.opacity})`, // teal
          `rgba(6, 182, 212, ${this.opacity})`,  // cyan
          `rgba(139, 92, 246, ${this.opacity})`, // violet
          `rgba(236, 72, 153, ${this.opacity})`, // pink
        ]
        return colors[Math.floor(Math.random() * colors.length)]
      }

      update() {
        this.x += this.speedX
        this.y += this.speedY
        this.angle += this.rotationSpeed
        this.pulsePhase += this.pulseSpeed

        // Color transition
        this.colorTransition += this.colorSpeed
        if (this.colorTransition >= 1) {
          this.originalColor = this.targetColor
          this.targetColor = this.getRandomColor()
          this.colorTransition = 0
        }

        // Interpolate color
        const r1 = parseInt(this.originalColor.match(/\d+/g)[0])
        const g1 = parseInt(this.originalColor.match(/\d+/g)[1])
        const b1 = parseInt(this.originalColor.match(/\d+/g)[2])
        const a1 = parseFloat(this.originalColor.match(/[\d.]+\)$/)[0])

        const r2 = parseInt(this.targetColor.match(/\d+/g)[0])
        const g2 = parseInt(this.targetColor.match(/\d+/g)[1])
        const b2 = parseInt(this.targetColor.match(/\d+/g)[2])
        const a2 = parseFloat(this.targetColor.match(/[\d.]+\)$/)[0])

        const r = Math.round(r1 + (r2 - r1) * this.colorTransition)
        const g = Math.round(g1 + (g2 - g1) * this.colorTransition)
        const b = Math.round(b1 + (b2 - b1) * this.colorTransition)
        const a = a1 + (a2 - a1) * this.colorTransition

        this.color = `rgba(${r}, ${g}, ${b}, ${a})`

        // Mouse interaction
        const dx = mousePosition.x - this.x
        const dy = mousePosition.y - this.y
        const distance = Math.sqrt(dx * dx + dy * dy)
        
        if (distance < 150) {
          const force = (150 - distance) / 150
          this.x -= dx * force * 0.01
          this.y -= dy * force * 0.01
        }

        // Bounce off edges
        if (this.x > canvas.width || this.x < 0) this.speedX *= -1
        if (this.y > canvas.height || this.y < 0) this.speedY *= -1

        // Keep particles in bounds
        this.x = Math.max(0, Math.min(canvas.width, this.x))
        this.y = Math.max(0, Math.min(canvas.height, this.y))
      }

      draw() {
        ctx.save()
        ctx.translate(this.x, this.y)
        ctx.rotate(this.angle)
        
        const pulseSize = this.size * (1 + Math.sin(this.pulsePhase) * 0.3)
        
        ctx.fillStyle = this.color
        
        switch (this.type) {
          case 0: // Diamond
            ctx.beginPath()
            ctx.moveTo(0, -pulseSize)
            ctx.lineTo(pulseSize, 0)
            ctx.lineTo(0, pulseSize)
            ctx.lineTo(-pulseSize, 0)
            ctx.closePath()
            break
          case 1: // Circle
            ctx.beginPath()
            ctx.arc(0, 0, pulseSize, 0, Math.PI * 2)
            break
          case 2: // Square
            ctx.fillRect(-pulseSize, -pulseSize, pulseSize * 2, pulseSize * 2)
            break
          case 3: // Triangle
            ctx.beginPath()
            ctx.moveTo(0, -pulseSize)
            ctx.lineTo(pulseSize * 0.866, pulseSize * 0.5)
            ctx.lineTo(-pulseSize * 0.866, pulseSize * 0.5)
            ctx.closePath()
            break
        }
        
        ctx.fill()
        ctx.restore()
      }
    }

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle())
    }

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw particles
      particles.forEach(particle => {
        particle.update()
        particle.draw()
      })

      // Draw enhanced connections with mouse influence
      particles.forEach((particle, index) => {
        for (let j = index + 1; j < particles.length; j++) {
          const dx = particle.x - particles[j].x
          const dy = particle.y - particles[j].y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 150) {
            // Mouse influence on connections
            const mouseDx = mousePosition.x - (particle.x + particles[j].x) / 2
            const mouseDy = mousePosition.y - (particle.y + particles[j].y) / 2
            const mouseDistance = Math.sqrt(mouseDx * mouseDx + mouseDy * mouseDy)
            const mouseInfluence = Math.max(0, (200 - mouseDistance) / 200)
            
            const opacity = (0.2 + mouseInfluence * 0.3) * (1 - distance / 150)
            const lineWidth = 1 + mouseInfluence * 2
            
            ctx.strokeStyle = `rgba(59, 130, 246, ${opacity})`
            ctx.lineWidth = lineWidth
            ctx.beginPath()
            ctx.moveTo(particle.x, particle.y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      })

      // Draw mouse trail effect
      if (mousePosition.x > 0 && mousePosition.y > 0) {
        ctx.save()
        ctx.globalCompositeOperation = 'screen'
        ctx.fillStyle = 'rgba(59, 130, 246, 0.1)'
        ctx.beginPath()
        ctx.arc(mousePosition.x, mousePosition.y, 50, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }

      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resizeCanvas)
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [mousePosition])

  return (
    <>
      {/* Animated Canvas Background */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-0"
        style={{ opacity: 0.5 }}
      />

      {/* Enhanced Gradient Orbs with more variety */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Large floating orbs with morphing */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse animate-morph"></div>
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl animate-pulse animation-delay-2000 animate-morph"></div>
        <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl animate-pulse animation-delay-4000 animate-morph"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-violet-500/10 rounded-full blur-3xl animate-pulse animation-delay-1000 animate-morph"></div>
        <div className="absolute bottom-1/3 right-1/3 w-56 h-56 bg-pink-500/10 rounded-full blur-3xl animate-pulse animation-delay-3000 animate-morph"></div>
        
        {/* Smaller accent orbs with wave animation */}
        <div className="absolute top-1/2 left-1/6 w-32 h-32 bg-blue-400/20 rounded-full blur-2xl animate-wave"></div>
        <div className="absolute bottom-1/3 right-1/6 w-24 h-24 bg-teal-400/20 rounded-full blur-2xl animate-wave animation-delay-2000"></div>
        <div className="absolute top-1/6 right-1/3 w-20 h-20 bg-cyan-400/20 rounded-full blur-2xl animate-wave animation-delay-4000"></div>
        <div className="absolute top-1/4 right-1/2 w-28 h-28 bg-violet-400/20 rounded-full blur-2xl animate-wave animation-delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/6 w-16 h-16 bg-pink-400/20 rounded-full blur-2xl animate-wave animation-delay-3000"></div>
      </div>

      {/* Enhanced Animated Grid with more patterns */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-blue-900/5 to-transparent animate-pulse"></div>
        <div 
          className="absolute inset-0 opacity-20 animate-pulse"
          style={{
            backgroundImage: `
              linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}
        ></div>
        <div 
          className="absolute inset-0 opacity-10 animate-pulse animation-delay-2000"
          style={{
            backgroundImage: `
              linear-gradient(rgba(20, 184, 166, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(20, 184, 166, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '30px 30px'
          }}
        ></div>
      </div>



      {/* Enhanced Glow Effects with more colors */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl animate-pulse-glow glow-blue"></div>
        <div className="absolute bottom-1/4 right-1/4 w-56 h-56 bg-teal-500/5 rounded-full blur-3xl animate-pulse-glow animation-delay-2000 glow-teal"></div>
        <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-cyan-500/5 rounded-full blur-3xl animate-pulse-glow animation-delay-4000 glow-cyan"></div>
        <div className="absolute top-1/3 right-1/3 w-52 h-52 bg-violet-500/5 rounded-full blur-3xl animate-pulse-glow animation-delay-1000 glow-violet"></div>
        <div className="absolute bottom-1/3 left-1/3 w-44 h-44 bg-pink-500/5 rounded-full blur-3xl animate-pulse-glow animation-delay-3000 glow-pink"></div>
      </div>

      {/* Geometric Shapes with more variety */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Rotating triangles */}
        <div className="absolute top-1/4 right-1/6 w-16 h-16 border border-blue-400/20 rotate-45 animate-spin-slow"></div>
        <div className="absolute bottom-1/4 left-1/6 w-12 h-12 border border-teal-400/20 rotate-12 animate-spin-slow animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/6 w-14 h-14 border border-cyan-400/20 rotate-30 animate-spin-slow animation-delay-4000"></div>
        
        {/* Floating squares */}
        <div className="absolute top-1/3 left-1/4 w-8 h-8 border border-cyan-400/20 animate-float"></div>
        <div className="absolute bottom-1/3 right-1/4 w-6 h-6 border border-blue-400/20 animate-float animation-delay-2000"></div>
        <div className="absolute top-1/4 right-1/4 w-10 h-10 border border-violet-400/20 animate-float animation-delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/4 w-7 h-7 border border-pink-400/20 animate-float animation-delay-3000"></div>
        
        {/* Hexagons */}
        <div className="absolute top-1/2 right-1/3 w-12 h-12 border border-teal-400/20 animate-float animation-delay-1500">
          <div className="w-full h-full transform rotate-60 border border-teal-400/20"></div>
        </div>
      </div>

      {/* Animated Lines */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-400/30 to-transparent animate-pulse"></div>
        <div className="absolute bottom-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-teal-400/30 to-transparent animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent animate-pulse animation-delay-4000"></div>
      </div>

      {/* Noise Texture Overlay */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-noise opacity-5"></div>

      {/* Radial Gradient Overlays */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-pattern"></div>

      {/* Mouse follower effect */}
      <div 
        className="fixed pointer-events-none z-10 w-4 h-4 bg-blue-400/30 rounded-full blur-sm animate-pulse"
        style={{
          left: mousePosition.x - 8,
          top: mousePosition.y - 8,
          transform: 'translate(-50%, -50%)'
        }}
      ></div>

      {/* Enhanced Ripple Effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/3 left-1/4 w-32 h-32 border-2 border-blue-400/20 rounded-full animate-ripple"></div>
        <div className="absolute bottom-1/3 right-1/4 w-24 h-24 border-2 border-teal-400/20 rounded-full animate-ripple animation-delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-28 h-28 border-2 border-cyan-400/20 rounded-full animate-ripple animation-delay-2000"></div>
      </div>

      {/* Floating Rotating Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/6 right-1/6 w-16 h-16 border border-violet-400/30 animate-float-rotate"></div>
        <div className="absolute bottom-1/6 left-1/6 w-12 h-12 border border-pink-400/30 animate-float-rotate animation-delay-2000"></div>
        <div className="absolute top-1/4 left-1/6 w-14 h-14 border border-blue-400/30 animate-float-rotate animation-delay-4000"></div>
      </div>

      {/* Color Shifting Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/2 right-1/6 w-20 h-20 bg-gradient-to-br from-blue-400/20 to-teal-400/20 rounded-full blur-xl animate-color-shift"></div>
        <div className="absolute bottom-1/2 left-1/6 w-16 h-16 bg-gradient-to-br from-violet-400/20 to-pink-400/20 rounded-full blur-xl animate-color-shift animation-delay-2000"></div>
      </div>

      {/* Breathing Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/3 right-1/3 w-24 h-24 border-2 border-cyan-400/20 rounded-full animate-breathe"></div>
        <div className="absolute bottom-1/3 left-1/3 w-20 h-20 border-2 border-teal-400/20 rounded-full animate-breathe animation-delay-2000"></div>
      </div>

      {/* Sliding Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-0 w-32 h-px bg-gradient-to-r from-blue-400/30 to-transparent animate-slide-in-out"></div>
        <div className="absolute bottom-1/4 right-0 w-32 h-px bg-gradient-to-l from-teal-400/30 to-transparent animate-slide-in-out animation-delay-2000"></div>
      </div>

      

             {/* Dynamic Light Rays */}
       <div className="fixed inset-0 pointer-events-none z-0">
         <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-blue-400/20 to-transparent animate-pulse"></div>
         <div className="absolute top-0 right-1/3 w-px h-full bg-gradient-to-b from-transparent via-teal-400/20 to-transparent animate-pulse animation-delay-2000"></div>
         <div className="absolute top-0 left-2/3 w-px h-full bg-gradient-to-b from-transparent via-cyan-400/20 to-transparent animate-pulse animation-delay-4000"></div>
       </div>

       {/* Programming Content Floating Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Frontend Technologies */}
        <div className="absolute top-20 left-10 text-blue-400/20 text-xs font-mono animate-float shimmer">
          &lt;html&gt;
        </div>
        <div className="absolute top-32 left-20 text-teal-400/20 text-xs font-mono animate-float animation-delay-2000 shimmer">
          &lt;/html&gt;
        </div>
        <div className="absolute top-40 right-20 text-cyan-400/20 text-xs font-mono animate-float animation-delay-4000 shimmer">
          .css { }
        </div>
        <div className="absolute top-60 left-1/4 text-violet-400/20 text-xs font-mono animate-float animation-delay-1000 shimmer">
          const app = {}
        </div>
        <div className="absolute top-80 right-1/4 text-pink-400/20 text-xs font-mono animate-float animation-delay-3000 shimmer">
          export default
        </div>
        
        {/* React & Frontend */}
        <div className="absolute top-24 left-1/3 text-blue-400/20 text-xs font-mono animate-float animation-delay-1500 shimmer">
          useState()
        </div>
        <div className="absolute top-36 right-1/3 text-teal-400/20 text-xs font-mono animate-float animation-delay-2500 shimmer">
          useEffect()
        </div>
        <div className="absolute top-48 left-2/3 text-cyan-400/20 text-xs font-mono animate-float animation-delay-3500 shimmer">
          &lt;Component /&gt;
        </div>
        
        {/* Backend Technologies */}
        <div className="absolute bottom-24 left-1/4 text-violet-400/20 text-xs font-mono animate-float animation-delay-1000 shimmer">
          app.get()
        </div>
        <div className="absolute bottom-36 right-1/4 text-pink-400/20 text-xs font-mono animate-float animation-delay-2000 shimmer">
          mongoose
        </div>
        <div className="absolute bottom-48 left-1/2 text-blue-400/20 text-xs font-mono animate-float animation-delay-3000 shimmer">
          express()
        </div>
        
        {/* Database & APIs */}
        <div className="absolute top-1/2 left-1/6 text-teal-400/20 text-xs font-mono animate-float animation-delay-4000 shimmer">
          MongoDB
        </div>
        <div className="absolute top-1/2 right-1/6 text-cyan-400/20 text-xs font-mono animate-float animation-delay-5000 shimmer">
          API
        </div>
        <div className="absolute bottom-1/2 left-1/3 text-violet-400/20 text-xs font-mono animate-float animation-delay-1500 shimmer">
          REST
        </div>
        
        {/* UI/UX Elements */}
        <div className="absolute top-1/3 right-1/4 text-pink-400/20 text-xs font-mono animate-float animation-delay-2500 shimmer">
          UI/UX
        </div>
        <div className="absolute bottom-1/3 right-1/3 text-blue-400/20 text-xs font-mono animate-float animation-delay-3500 shimmer">
          Responsive
        </div>
        
        {/* Tech symbols with sparkle effect */}
        <div className="absolute bottom-20 left-20 text-blue-400/20 text-2xl animate-float animate-sparkle">
          ⚛️
        </div>
        <div className="absolute bottom-32 right-32 text-teal-400/20 text-xl animate-float animation-delay-2000 animate-sparkle">
          💻
        </div>
        <div className="absolute top-1/2 right-10 text-cyan-400/20 text-lg animate-float animation-delay-4000 animate-sparkle">
          🚀
        </div>
        <div className="absolute top-1/3 left-1/3 text-violet-400/20 text-xl animate-float animation-delay-1000 animate-sparkle">
          ⚡
        </div>
        <div className="absolute bottom-1/3 left-1/2 text-pink-400/20 text-lg animate-float animation-delay-3000 animate-sparkle">
          🔥
        </div>
        
        {/* Additional Tech Icons */}
        <div className="absolute top-1/4 left-1/6 text-green-400/20 text-lg animate-float animation-delay-1000 animate-sparkle">
          🟢
        </div>
        <div className="absolute bottom-1/4 right-1/6 text-yellow-400/20 text-lg animate-float animation-delay-2000 animate-sparkle">
          🟡
        </div>
        <div className="absolute top-1/6 right-1/6 text-red-400/20 text-lg animate-float animation-delay-3000 animate-sparkle">
          🔴
        </div>
        <div className="absolute bottom-1/6 left-1/6 text-purple-400/20 text-lg animate-float animation-delay-4000 animate-sparkle">
          🟣
        </div>
        
        {/* Technology Stack Elements */}
        <div className="absolute top-1/4 right-1/4 text-blue-400/20 text-xs font-mono animate-float animation-delay-1500 shimmer">
          Node.js
        </div>
        <div className="absolute bottom-1/4 left-1/4 text-teal-400/20 text-xs font-mono animate-float animation-delay-2500 shimmer">
          Express.js
        </div>
        <div className="absolute top-1/3 left-1/4 text-cyan-400/20 text-xs font-mono animate-float animation-delay-3500 shimmer">
          JavaScript
        </div>
        <div className="absolute bottom-1/3 right-1/4 text-violet-400/20 text-xs font-mono animate-float animation-delay-4500 shimmer">
          TypeScript
        </div>
        
        {/* Database & Tools */}
        <div className="absolute top-2/3 left-1/3 text-pink-400/20 text-xs font-mono animate-float animation-delay-1000 shimmer">
          PostgreSQL
        </div>
        <div className="absolute bottom-2/3 right-1/3 text-blue-400/20 text-xs font-mono animate-float animation-delay-2000 shimmer">
          Git
        </div>
        <div className="absolute top-3/4 left-1/2 text-teal-400/20 text-xs font-mono animate-float animation-delay-3000 shimmer">
          Docker
        </div>
        <div className="absolute bottom-3/4 right-1/2 text-cyan-400/20 text-xs font-mono animate-float animation-delay-4000 shimmer">
          AWS
        </div>

         {/* More Programming Elements */}
         <div className="absolute top-1/6 left-1/3 text-blue-400/20 text-xs font-mono animate-float animation-delay-1000 shimmer">
           function()
      </div>
         <div className="absolute top-1/6 right-1/3 text-teal-400/20 text-xs font-mono animate-float animation-delay-2000 shimmer">
           async/await
      </div>
         <div className="absolute bottom-1/6 left-1/3 text-cyan-400/20 text-xs font-mono animate-float animation-delay-3000 shimmer">
           npm install
        </div>
         <div className="absolute bottom-1/6 right-1/3 text-violet-400/20 text-xs font-mono animate-float animation-delay-4000 shimmer">
           git push
      </div>

         {/* Framework Icons */}
         <div className="absolute top-1/4 left-1/2 text-blue-400/20 text-lg animate-float animation-delay-1500 animate-sparkle">
           ⚛️
         </div>
         <div className="absolute bottom-1/4 left-1/2 text-teal-400/20 text-lg animate-float animation-delay-2500 animate-sparkle">
           ⚡
      </div>
         <div className="absolute top-1/2 left-1/4 text-cyan-400/20 text-lg animate-float animation-delay-3500 animate-sparkle">
           🔧
      </div>
         <div className="absolute bottom-1/2 right-1/4 text-violet-400/20 text-lg animate-float animation-delay-4500 animate-sparkle">
           🛠️
      </div>

         {/* Code Syntax */}
         <div className="absolute top-1/3 left-1/6 text-pink-400/20 text-xs font-mono animate-float animation-delay-1000 shimmer">
           if (condition)
      </div>
         <div className="absolute bottom-1/3 left-1/6 text-blue-400/20 text-xs font-mono animate-float animation-delay-2000 shimmer">
           for (let i = 0)
      </div>
         <div className="absolute top-2/3 right-1/6 text-teal-400/20 text-xs font-mono animate-float animation-delay-3000 shimmer">
           try { } catch
      </div>
         <div className="absolute bottom-2/3 right-1/6 text-cyan-400/20 text-xs font-mono animate-float animation-delay-4000 shimmer">
           return data
      </div>
      </div>
    </>
  )
}

export default BackgroundEffects 