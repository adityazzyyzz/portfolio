import { Canvas, useFrame } from '@react-three/fiber'
import { Float, OrbitControls, Sparkles, Stars } from '@react-three/drei'
import { Suspense, useRef } from 'react'
import type { Group, Mesh } from 'three'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Asterisk,
  Github,
  Globe2,
  Linkedin,
  MoveUpRight,
  Sparkles as SparklesIcon,
} from 'lucide-react'

const planets = [
  { name: 'MERCURY', color: '#b5a28d', size: 0.1, orbit: 1.24, speed: 0.42 },
  { name: 'VENUS', color: '#dd9460', size: 0.16, orbit: 1.68, speed: 0.3 },
  { name: 'EARTH', color: '#6685d9', size: 0.2, orbit: 2.15, speed: 0.23 },
  { name: 'MARS', color: '#d66c4e', size: 0.14, orbit: 2.64, speed: 0.18 },
  { name: 'JUPITER', color: '#d7b58f', size: 0.32, orbit: 3.25, speed: 0.12 },
  { name: 'SATURN', color: '#d9c18e', size: 0.26, orbit: 3.95, speed: 0.095 },
]

function Sun() {
  const core = useRef<Mesh>(null)

  useFrame((_, delta) => {
    if (core.current) core.current.rotation.y += delta * 0.12
  })

  return (
    <group>
      <mesh>
        <sphereGeometry args={[0.83, 48, 48]} />
        <meshBasicMaterial color="#ffb24c" />
      </mesh>
      <mesh scale={1.18}>
        <sphereGeometry args={[0.83, 48, 48]} />
        <meshBasicMaterial color="#ffae4a" transparent opacity={0.075} />
      </mesh>
      <mesh ref={core} rotation={[0.5, 0, 0]}>
        <sphereGeometry args={[0.835, 48, 48]} />
        <meshStandardMaterial
          color="#ffb347"
          emissive="#ff6a21"
          emissiveIntensity={2.2}
          roughness={0.72}
        />
      </mesh>
      <pointLight color="#ffac59" intensity={30} distance={13} decay={2} />
      <pointLight color="#fb6532" intensity={8} distance={7} decay={2} />
    </group>
  )
}

function Planet({
  color,
  size,
  orbit,
  speed,
  name,
}: (typeof planets)[number]) {
  const group = useRef<Group>(null)

  useFrame(({ clock }) => {
    if (group.current) group.current.rotation.y = clock.elapsedTime * speed
  })

  return (
    <group ref={group} rotation={[0, orbit * 1.6, 0]}>
      <mesh position={[orbit, 0, 0]}>
        <sphereGeometry args={[size, 28, 28]} />
        <meshStandardMaterial
          color={color}
          roughness={0.84}
          metalness={0.08}
          emissive={color}
          emissiveIntensity={0.07}
        />
      </mesh>
      {name === 'SATURN' && (
        <mesh position={[orbit, 0, 0]} rotation={[1.42, 0, -0.12]}>
          <ringGeometry args={[size * 1.35, size * 2.1, 64]} />
          <meshBasicMaterial color="#d9c18e" transparent opacity={0.68} side={2} />
        </mesh>
      )}
    </group>
  )
}

function SolarSystem() {
  return (
    <>
      <color attach="background" args={['#08090c']} />
      <fog attach="fog" args={['#08090c', 10, 25]} />
      <ambientLight intensity={0.28} />
      <Stars radius={36} depth={22} count={1500} factor={2.2} saturation={0.25} fade speed={0.4} />
      <Sparkles count={90} scale={12} size={1.5} speed={0.16} opacity={0.48} color="#f0c99a" />
      <Float speed={0.8} rotationIntensity={0.04} floatIntensity={0.12}>
        <group rotation={[0.14, -0.24, 0.02]}>
          <Sun />
          {planets.map((planet) => (
            <group key={planet.name}>
              <mesh rotation={[Math.PI / 2.5, 0.15, 0]}>
                <torusGeometry args={[planet.orbit, 0.0035, 5, 180]} />
                <meshBasicMaterial color="#aea295" transparent opacity={0.18} />
              </mesh>
              <Planet {...planet} />
            </group>
          ))}
        </group>
      </Float>
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        rotateSpeed={0.32}
        minPolarAngle={Math.PI * 0.34}
        maxPolarAngle={Math.PI * 0.66}
        autoRotate
        autoRotateSpeed={0.18}
      />
    </>
  )
}

const projects = [
  {
    number: '01',
    name: 'Orbital',
    type: 'CREATIVE TECHNOLOGY',
    description: 'A new perspective on exploring the night sky.',
    year: '2025',
    className: 'project-orbital',
    mark: 'O',
  },
  {
    number: '02',
    name: 'Forma',
    type: 'DIGITAL COMMERCE',
    description: 'A softer kind of space for everyday objects.',
    year: '2024',
    className: 'project-forma',
    mark: 'f.',
  },
  {
    number: '03',
    name: 'Goodside',
    type: 'BRAND PLATFORM',
    description: 'Good ideas deserve a brighter place to live.',
    year: '2024',
    className: 'project-goodside',
    mark: 'goodside®',
  },
]

function App() {
  return (
    <main>
      <section className="hero" id="home">
        <div className="hero-scene" aria-label="Interactive 3D solar system">
          <Canvas
            camera={{ position: [0, 5.2, 11], fov: 40 }}
            dpr={[1, 1.6]}
            gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
          >
            <Suspense fallback={null}>
              <SolarSystem />
            </Suspense>
          </Canvas>
        </div>
        <header className="topbar">
          <a className="wordmark" href="#home" aria-label="Alex Morgan home">
            <span className="wordmark-icon"><Asterisk size={23} strokeWidth={2.3} /></span>
            <span>ALEX MORGAN<span className="wordmark-sub">INDEPENDENT CREATIVE DEVELOPER</span></span>
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            <a href="#work">WORK <span>03</span></a>
            <a href="#about">ABOUT</a>
            <a href="#contact">CONTACT</a>
          </nav>
          <a className="availability" href="mailto:hello@alexmorgan.design">
            <span className="status-dot" /> AVAILABLE FOR SELECT PROJECTS
          </a>
        </header>

        <div className="hero-meta">
          <span>INDEPENDENT CREATIVE DEVELOPER</span>
          <span>BASED ON EARTH · WORKING EVERYWHERE</span>
        </div>

        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> A LITTLE BIT OF MAGIC, A LOT OF INTENTION</p>
          <h1>Building digital<br />worlds with<br /><span>wonder.</span></h1>
          <p className="hero-description">
            I’m Alex — a creative developer turning thoughtful ideas into
            immersive, out-of-this-world experiences.
          </p>
          <a className="primary-link" href="#work">
            EXPLORE MY UNIVERSE <ArrowDownRight size={16} />
          </a>
        </div>

        <div className="planet-label label-earth"><span /> 03 — EARTH</div>
        <div className="planet-label label-saturn"><span /> 06 — SATURN</div>

        <div className="scroll-cue">
          <span className="scroll-line" />
          SCROLL TO EXPLORE
        </div>
        <div className="hero-index">SCROLL · DRAG · EXPLORE <span>↗</span></div>
        <div className="hero-bottom">
          <span>DESIGN-LED DEVELOPMENT<br />FOR A MORE INTERESTING INTERNET.</span>
          <a href="#about">A BIT ABOUT ME <ArrowDown size={14} /></a>
        </div>
      </section>

      <section className="intro section-wrap" id="about">
        <div className="section-kicker"><span>01</span> A QUICK INTRODUCTION</div>
        <div className="intro-content">
          <p className="intro-heading">
            The internet is a big place.<br />
            Let’s make something <span className="serif-italic">feel</span> like it.
          </p>
          <div className="intro-bottom">
            <p>
              I partner with ambitious people to dream up and build digital
              experiences with a little more soul. Part design thinker, part
              pixel-pusher, full-time curious human.
            </p>
            <a className="text-link" href="#contact">MORE ABOUT ME <MoveUpRight size={15} /></a>
          </div>
        </div>
        <div className="intro-orbit" aria-hidden="true"><div /><span /></div>
      </section>

      <section className="work section-wrap" id="work">
        <div className="section-heading">
          <div>
            <div className="section-kicker"><span>02</span> SELECTED TRANSMISSIONS</div>
            <h2>A few things<br />I’ve put <span className="serif-italic">out there.</span></h2>
          </div>
          <p>A small collection of collaborations<br />that made the universe a little better.</p>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <a className="project-card" href="#contact" key={project.number}>
              <div className={`project-art ${project.className}`}>
                <span className="project-index">({project.number})</span>
                <span className="project-art-mark">{project.mark}</span>
                <span className="project-open"><ArrowUpRight size={18} /></span>
                {project.name === 'Orbital' && <div className="orbital-planet" />}
                {project.name === 'Forma' && <div className="forma-object"><span /></div>}
                {project.name === 'Goodside' && <div className="goodside-sun" />}
              </div>
              <div className="project-details">
                <div><span className="project-type">{project.type}</span><h3>{project.name}</h3></div>
                <div className="project-info"><span>{project.description}</span><span>{project.year} <ArrowUpRight size={13} /></span></div>
              </div>
            </a>
          ))}
        </div>
        <a className="all-work-link" href="#contact">HAVE A PROJECT IN MIND? LET’S TALK <ArrowUpRight size={15} /></a>
      </section>

      <section className="services section-wrap">
        <div className="section-kicker"><span>03</span> WHAT I BRING TO THE TABLE</div>
        <div className="services-layout">
          <h2>Small team energy.<br /><span className="serif-italic">Big universe</span> thinking.</h2>
          <div className="service-list">
            <div><span>01</span><p>Creative development</p><span>THE THOUGHTFUL KIND</span></div>
            <div><span>02</span><p>Interactive experiences</p><span>THE FEEL-SOMETHING KIND</span></div>
            <div><span>03</span><p>Art direction & design</p><span>THE LOOK-TWICE KIND</span></div>
            <div><span>04</span><p>Three-dimensional worlds</p><span>THE STEP-INSIDE KIND</span></div>
          </div>
        </div>
        <div className="tools-note"><SparklesIcon size={15} /> A FEW OF MY FAVORITE TOOLS <span>REACT · THREE.JS · WEBGL · FIGMA · A VERY GOOD PLAYLIST</span></div>
      </section>

      <footer className="footer section-wrap" id="contact">
        <div className="footer-topline"><span>04 — THE NEXT CHAPTER</span><span>YOUR TURN, NOW.</span></div>
        <div className="footer-main">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" /> HAVE A GOOD ONE IN MIND?</p>
            <h2>Let’s make<br />some <span className="serif-italic">noise.</span></h2>
          </div>
          <a className="contact-orb" href="mailto:hello@alexmorgan.design" aria-label="Email Alex Morgan">
            <span>START A CONVERSATION</span><MoveUpRight size={18} />
          </a>
        </div>
        <a className="email-link" href="mailto:hello@alexmorgan.design">HELLO@ALEXMORGAN.DESIGN <ArrowUpRight size={14} /></a>
        <div className="footer-bottom">
          <a className="wordmark footer-brand" href="#home"><span className="wordmark-icon"><Asterisk size={20} /></span>ALEX MORGAN</a>
          <span>MADE SLOWLY, ON PLANET EARTH. © 2025</span>
          <div className="social-links">
            <a href="https://github.com" aria-label="GitHub"><Github size={16} /></a>
            <a href="https://linkedin.com" aria-label="LinkedIn"><Linkedin size={16} /></a>
            <a href="https://alexmorgan.design" aria-label="Website"><Globe2 size={16} /></a>
          </div>
        </div>
      </footer>
    </main>
  )
}

export default App
