import { useState, useRef, useEffect } from 'react'
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ArrowRight, ArrowUpRight, Globe, Zap, Code2, Sparkles, ChevronLeft, ChevronRight,
  Database, Cpu, ClipboardList, Lightbulb, Hammer, Rocket,
  CheckCheck, Star, Quote, TrendingUp, Shield, Users, Award,
  MessageSquare, Check, Plus
} from 'lucide-react'
import HeroVisual from '../components/HeroVisual'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
}
const stagger = { visible: { transition: { staggerChildren: 0.1 } } }

// ─── 1. HERO ─────────────────────────────────────────────────────────────────
const heroDialogues = [
  {
    lines: ['Your Business Deserves', 'A Website That'],
    highlight: 'Brings You Clients.',
  },
  {
    lines: ['Stop Doing Boring', 'Daily Tasks — Let'],
    highlight: 'AI Automate It.',
  },
  {
    lines: ["Don't Just Rely On", 'Social Media — Own'],
    highlight: 'Your Own Website.',
  },
  {
    lines: ['Reply to Every Lead', 'And Book Calls'],
    highlight: 'While You Sleep.',
  },
  {
    lines: ['Smart Websites &', 'AI Automation That'],
    highlight: 'Grow Your Business.',
  },
]

function Hero() {
  const [dialogueIndex, setDialogueIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setDialogueIndex((prev) => (prev + 1) % heroDialogues.length)
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  const currentDialogue = heroDialogues[dialogueIndex]

  return (
    <section className="relative min-h-[auto] lg:min-h-screen flex items-center pt-24 sm:pt-28 pb-14 sm:pb-20 overflow-hidden bg-transparent">
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-[340px] sm:w-[600px] h-[340px] sm:h-[600px] rounded-full bg-gradient-to-br from-teal-50 to-indigo-50 blur-[120px] opacity-80" />
        <div className="absolute bottom-0 left-0 w-[260px] sm:w-[400px] h-[260px] sm:h-[400px] rounded-full bg-gradient-to-tr from-indigo-50 to-teal-50 blur-[100px] opacity-60" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[52%_48%] gap-10 sm:gap-12 lg:gap-14 items-center">
          <motion.div variants={stagger} initial="hidden" animate="visible" className="text-center lg:text-left">
            <motion.div variants={fadeUp} className="mb-5 sm:mb-6 inline-flex">
              <span className="inline-flex items-center gap-2 bg-teal-50 border border-teal-200 text-teal-700 text-[11px] sm:text-xs font-semibold px-3.5 sm:px-4 py-1.5 rounded-full">
                <Sparkles className="w-3.5 h-3.5 text-teal-500 animate-pulse shrink-0" />
                Website Development & AI Automation
              </span>
            </motion.div>
            <motion.div
              variants={fadeUp}
              className="mb-5 sm:mb-6 min-h-[125px] sm:min-h-[175px] lg:min-h-[210px] flex items-center justify-center lg:justify-start"
            >
              <AnimatePresence mode="wait">
                <motion.h1
                  key={dialogueIndex}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                  className="font-display font-extrabold text-[#130f26] leading-[1.12] tracking-tight"
                  style={{ fontSize: 'clamp(28px, 4.6vw, 58px)' }}
                >
                  {currentDialogue.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                  <span className="relative inline-block text-[#732bf5] pb-2">
                    {currentDialogue.highlight}
                    <svg
                      viewBox="0 0 300 18"
                      fill="none"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="absolute left-0 -bottom-0.5 w-full h-3 sm:h-3.5 pointer-events-none overflow-visible"
                    >
                      <motion.path
                        d="M 2 7 Q 150 0 298 6"
                        stroke="#732bf5"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.55, delay: 0.15, ease: 'easeOut' }}
                      />
                      <motion.path
                        d="M 14 14 Q 150 8 282 13"
                        stroke="#facc15"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.5, delay: 0.28, ease: 'easeOut' }}
                      />
                    </svg>
                  </span>
                </motion.h1>
              </AnimatePresence>
            </motion.div>
            <motion.p variants={fadeUp} className="text-slate-700 text-sm sm:text-base md:text-lg leading-relaxed mb-7 sm:mb-8 max-w-xl mx-auto lg:mx-0 font-normal">
              We build premium websites, AI automations, and scalable software that help ambitious businesses <span className="text-mark">grow faster</span>.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 mt-2">
              <Link
                to="/contact"
                className="w-full sm:w-auto group relative inline-flex items-center justify-center gap-3 px-7 sm:px-8 py-3.5 rounded-full font-semibold text-sm sm:text-base text-white tracking-wide transition-all duration-300 bg-slate-900 hover:bg-slate-800 shadow-[0_8px_25px_rgba(15,23,42,0.18)] hover:shadow-[0_12px_32px_rgba(15,23,42,0.28)] hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-slate-300 group-hover:text-white transition-transform duration-300 group-hover:translate-x-1.5" />
              </Link>
              <Link
                to="/websites"
                className="w-full sm:w-auto group inline-flex items-center justify-center gap-2.5 px-7 sm:px-8 py-3.5 rounded-full font-semibold text-sm sm:text-base text-slate-900 tracking-wide bg-white border-2 border-slate-200 hover:border-slate-800 hover:bg-slate-50 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>See Our Work</span>
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-slate-400 group-hover:text-slate-900 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>
            <motion.div
              variants={fadeUp}
              className="mt-7 sm:mt-8 pt-2 lg:pl-14 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 sm:gap-4"
            >
              <div className="flex items-center -space-x-2 p-1.5">
                {[
                  {
                    src: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=160&auto=format&fit=crop&q=80',
                    alt: 'Priya Sharma',
                  },
                  {
                    src: 'https://images.unsplash.com/photo-1600486913747-55e5470d6f40?w=160&auto=format&fit=crop&q=80',
                    alt: 'Kiran Reddy',
                  },
                  {
                    src: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=160&auto=format&fit=crop&q=80',
                    alt: 'Arjun Mehta',
                  },
                  {
                    src: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=160&auto=format&fit=crop&q=80',
                    alt: 'Sneha Patel',
                  },
                ].map((profile) => (
                  <div
                    key={profile.alt}
                    className="relative z-0 hover:z-30 rounded-full transition-all duration-300 hover:scale-115 cursor-pointer"
                  >
                    <img
                      className="block h-11 w-11 sm:h-12 sm:w-12 rounded-full ring-2 ring-white hover:ring-3 hover:ring-[#732bf5] hover:ring-offset-2 hover:shadow-[0_0_20px_rgba(115,43,245,0.45)] object-cover transition-all duration-300"
                      src={profile.src}
                      alt={profile.alt}
                    />
                  </div>
                ))}
                <div
                  title="30+ Happy Businesses"
                  className="relative z-10 hover:z-30 rounded-full transition-all duration-300 hover:scale-115 cursor-pointer"
                >
                  <div className="h-11 w-11 sm:h-12 sm:w-12 rounded-full ring-2 ring-white hover:ring-3 hover:ring-[#732bf5] hover:ring-offset-2 bg-gradient-to-br from-[#732bf5] to-indigo-600 text-white font-display font-bold text-xs sm:text-sm flex items-center justify-center shadow-md hover:shadow-[0_0_20px_rgba(115,43,245,0.5)] transition-all duration-300 select-none">
                    <span>30</span>
                    <Plus className="w-3.5 h-3.5 stroke-[3] -ml-0.5" />
                  </div>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 font-medium text-center sm:text-left">
                <strong className="font-semibold text-slate-900">Trusted by 30+ Businesses</strong> for web dev & AI.
              </p>
            </motion.div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 50, scale: 0.95 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }} className="w-full relative z-10">
            <div className="relative rounded-[22px] sm:rounded-[28px] border border-slate-200/60 bg-white p-2 sm:p-3 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
              <HeroVisual />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}



// ─── 3. SERVICES SNAPSHOT ────────────────────────────────────────────────────
const MAX_SERVICE_VIDEO_SECONDS = 10

const serviceCards = [
  {
    title: 'Web Development',
    problemDesc: 'Slow or outdated websites make potential customers leave before they even call.',
    solutionDesc: 'Fast, modern websites built to impress visitors and turn traffic into paying clients.',
    video: '/service video clips/website video.mp4',
    previewTime: 2.0,
    hoverBorder: 'hover:border-emerald-300/80',
  },
  {
    title: 'AI Automation',
    problemDesc: "Repetitive manual follow-ups and data entry waste hours of your team's day.",
    solutionDesc: 'Smart AI workflows that handle leads, replies, and daily tasks automatically 24/7.',
    video: '/service video clips/ai automation.mp4',
    previewTime: 1.2,
    hoverBorder: 'hover:border-emerald-300/80',
  },
  {
    title: 'SaaS Products',
    problemDesc: 'Off-the-shelf software rarely fits your workflow and slows down your launch.',
    solutionDesc: 'Custom, ready-to-scale SaaS platforms with auth, billing, and cloud speed built in.',
    video: '/service video clips/saas product.mp4',
    previewTime: 0.6,
    hoverBorder: 'hover:border-emerald-300/80',
  },
  {
    title: 'Analytics & Dashboards',
    problemDesc: 'Scattered spreadsheets hide key numbers and turn business decisions into guesswork.',
    solutionDesc: 'Live, crystal-clear dashboards turning your business data into instant insights.',
    video: '/service video clips/dashboard.mp4',
    previewTime: 2.5,
    hoverBorder: 'hover:border-emerald-300/80',
  },
  {
    title: 'Brand & Design',
    problemDesc: 'Inconsistent visuals and generic branding make your business easy to forget.',
    solutionDesc: 'Cohesive logos, UI, and brand identity crafted to make your business stand out.',
    video: '/service video clips/brand.mp4',
    previewTime: 0.3,
    hoverBorder: 'hover:border-emerald-300/80',
  },
  {
    title: 'Growth Strategy',
    problemDesc: "Great products stay invisible when search engines and customers can't find you.",
    solutionDesc: 'Targeted SEO, funnels, and digital growth systems built to win ideal customers.',
    video: '/service video clips/growth.mp4',
    previewTime: 1.2,
    hoverBorder: 'hover:border-emerald-300/80',
  },
]

function ServiceVideoCard({ service, idx, isClicked, onCardClick }) {
  const cardRef = useRef(null)
  const videoRef = useRef(null)
  const [isHovered, setIsHovered] = useState(false)
  const [isScrollActive, setIsScrollActive] = useState(false)

  useEffect(() => {
    let rafId = null
    const checkScrollFocus = () => {
      rafId = null
      const el = cardRef.current
      if (!el) return
      if (window.innerWidth >= 1024) {
        setIsScrollActive(false)
        return
      }
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 800
      const inFocusZone = rect.top <= vh * 0.46 && rect.bottom >= vh * 0.22
      setIsScrollActive(inFocusZone)
    }

    const onScrollOrResize = () => {
      if (rafId !== null) return
      rafId = requestAnimationFrame(checkScrollFocus)
    }

    checkScrollFocus()
    window.addEventListener('scroll', onScrollOrResize, { passive: true })
    window.addEventListener('resize', onScrollOrResize, { passive: true })
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScrollOrResize)
      window.removeEventListener('resize', onScrollOrResize)
    }
  }, [])

  const isActive = isHovered || isClicked || isScrollActive

  const startPlayback = () => {
    const video = videoRef.current
    if (!video) return
    video.currentTime = 0
    const playPromise = video.play()
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {})
    }
  }

  const stopPlayback = () => {
    const video = videoRef.current
    if (!video) return
    video.pause()
    const safePreview = Math.min(
      service.previewTime,
      video.duration && Number.isFinite(video.duration) ? Math.max(0, video.duration - 0.2) : service.previewTime,
      MAX_SERVICE_VIDEO_SECONDS - 0.5
    )
    video.currentTime = safePreview
  }

  useEffect(() => {
    if (isActive) {
      startPlayback()
    } else {
      stopPlayback()
    }
  }, [isActive])

  const handleLoadedMetadata = () => {
    const video = videoRef.current
    if (!video || isActive) return
    const safePreview = Math.min(
      service.previewTime,
      video.duration && Number.isFinite(video.duration) ? Math.max(0, video.duration - 0.2) : service.previewTime,
      MAX_SERVICE_VIDEO_SECONDS - 0.5
    )
    video.currentTime = safePreview
  }

  const handleTimeUpdate = () => {
    const video = videoRef.current
    if (!video || !isActive) return
    if (video.currentTime >= MAX_SERVICE_VIDEO_SECONDS) {
      video.currentTime = 0
    }
  }

  const handleEnded = () => {
    if (isActive) {
      startPlayback()
    }
  }

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: idx * 0.07 }}
      whileHover={{ y: -6, transition: { type: 'spring', stiffness: 320, damping: 24 } }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false)
        if (isClicked) onCardClick(null)
      }}
      onClick={() => {
        if (isHovered) {
          startPlayback()
        } else {
          onCardClick(isClicked ? null : service.title)
        }
      }}
      className={`group cursor-pointer bg-white border border-slate-200/80 ${service.hoverBorder} rounded-[28px] p-5 shadow-[0_2px_20px_rgba(15,23,42,0.04)] hover:shadow-[0_20px_48px_rgba(15,23,42,0.08)] transition-all duration-300 relative overflow-hidden flex flex-col justify-between`}
    >
      <div>
        {/* Clean Grayscale-to-Color Video Box */}
        <div className="relative rounded-2xl overflow-hidden bg-[#f3f4f6] border border-slate-200/60 aspect-[16/10] mb-5">
          <video
            ref={videoRef}
            src={encodeURI(service.video)}
            muted
            playsInline
            preload="metadata"
            onLoadedMetadata={handleLoadedMetadata}
            onTimeUpdate={handleTimeUpdate}
            onEnded={handleEnded}
            className={`w-full h-full object-cover transition-all duration-500 ease-out ${
              isActive
                ? 'grayscale-0 scale-[1.03] opacity-100'
                : 'grayscale scale-100 opacity-90'
            }`}
          />
        </div>

        {/* Problem -> Solution Pill */}
        <div className="mb-3 min-h-[26px] flex items-center">
          <AnimatePresence mode="wait">
            <motion.span
              key={isActive ? 'solution' : 'problem'}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className={`inline-block text-[11px] font-semibold px-3 py-1 rounded-full transition-colors duration-300 ${
                isActive
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-rose-50 text-rose-600'
              }`}
            >
              {isActive ? 'Solution' : 'Problem'}
            </motion.span>
          </AnimatePresence>
        </div>

        <h3 className="font-display font-bold text-xl text-slate-900 mb-2">
          {service.title}
        </h3>

        {/* Problem -> Solution Description */}
        <div className="min-h-[44px] mb-4">
          <AnimatePresence mode="wait">
            <motion.p
              key={isActive ? 'solution-desc' : 'problem-desc'}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="text-slate-500 text-sm leading-relaxed font-normal"
            >
              {isActive ? service.solutionDesc : service.problemDesc}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      <div className="pt-3 border-t border-slate-100 flex items-center">
        <Link
          to="/services"
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-600 hover:text-teal-700 transition-colors group/link"
        >
          <span>Learn More</span>
          <ChevronRight className="w-3.5 h-3.5 group-hover/link:translate-x-1.5 transition-transform duration-300" />
        </Link>
      </div>
    </motion.div>
  )
}

function ServicesSnapshot() {
  const [clickedTitle, setClickedTitle] = useState(null)

  return (
    <section className="py-16 sm:py-24 lg:py-28 bg-transparent border-t border-slate-100 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-teal-50/50 blur-[100px] pointer-events-none -z-10" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl mx-auto text-center mb-12 sm:mb-16">
          <span className="text-teal-700 font-bold text-xs tracking-wider uppercase mb-3 block">What We Offer</span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-slate-950 leading-tight">
            Services Built to <span className="gradient-text">Scale Your Business</span>
          </h2>
          <p className="text-slate-700 mt-4 text-sm sm:text-base leading-relaxed font-normal">
            From design to deployment — tap or hover any service below to <span className="text-mark">watch it in action</span>.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {serviceCards.map((s, idx) => (
            <ServiceVideoCard
              key={s.title}
              service={s}
              idx={idx}
              isClicked={clickedTitle === s.title}
              onCardClick={setClickedTitle}
            />
          ))}
        </div>
        <div className="text-center mt-12">
          <Link to="/services" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border-2 border-slate-200 text-slate-700 font-semibold text-sm hover:border-teal-300 hover:text-teal-700 transition-all duration-300">
            View All Services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}

// ─── 4. HOW IT WORKS ─────────────────────────────────────────────────────────
const steps = [
  {
    number: '1',
    icon: ClipboardList,
    title: 'Plan',
    desc: 'Align on goals, scope, and your project roadmap.',
    side: 'right',
    dotX: 180,
    dotY: 110,
    circleX: 265,
    scrollThreshold: 0.06,
  },
  {
    number: '2',
    icon: Lightbulb,
    title: 'Design',
    desc: 'Craft modern UI and map smart AI workflows.',
    side: 'left',
    dotX: 540,
    dotY: 375,
    circleX: 455,
    scrollThreshold: 0.26,
  },
  {
    number: '3',
    icon: Hammer,
    title: 'Build',
    desc: 'Ship fast sprints with live weekly previews.',
    side: 'right',
    dotX: 140,
    dotY: 625,
    circleX: 225,
    scrollThreshold: 0.46,
  },
  {
    number: '4',
    icon: CheckCheck,
    title: 'Verify',
    desc: 'Test speed, security, and cross-device quality.',
    side: 'left',
    dotX: 540,
    dotY: 875,
    circleX: 455,
    scrollThreshold: 0.66,
  },
  {
    number: '5',
    icon: Rocket,
    title: 'Launch',
    desc: 'Deploy smoothly with ongoing support and growth.',
    side: 'right',
    dotX: 140,
    dotY: 1125,
    circleX: 225,
    scrollThreshold: 0.84,
  },
]

const ROAD_PATH =
  'M 180 0 L 180 195 A 55 55 0 0 0 235 250 L 415 250 A 125 125 0 0 1 540 375 A 125 125 0 0 1 415 500 L 265 500 A 125 125 0 0 0 140 625 A 125 125 0 0 0 265 750 L 415 750 A 125 125 0 0 1 540 875 A 125 125 0 0 1 415 1000 L 265 1000 A 125 125 0 0 0 140 1125 A 125 125 0 0 0 265 1250 L 345 1250 A 50 50 0 0 1 395 1300 L 395 1340'

function HowItWorks() {
  const containerRef = useRef(null)
  const roadPathRef = useRef(null)
  const beaconOuterRef = useRef(null)
  const beaconInnerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 85%', 'end 85%'],
  })

  const roadProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 24,
    restDelta: 0.001,
  })

  const [reachedStep, setReachedStep] = useState(1)

  useEffect(() => {
    const updateBeacon = (v) => {
      const path = roadPathRef.current
      if (!path || typeof path.getTotalLength !== 'function') return
      try {
        const len = path.getTotalLength()
        if (!len) return
        const pt = path.getPointAtLength(Math.max(0, Math.min(1, v)) * len)
        beaconOuterRef.current?.setAttribute('cx', String(pt.x))
        beaconOuterRef.current?.setAttribute('cy', String(pt.y))
        beaconInnerRef.current?.setAttribute('cx', String(pt.x))
        beaconInnerRef.current?.setAttribute('cy', String(pt.y))
      } catch {
        // Ignore if SVG is hidden on mobile breakpoints
      }
    }

    updateBeacon(roadProgress.get())
    return roadProgress.on('change', (v) => {
      let current = 1
      steps.forEach((s, idx) => {
        if (v >= s.scrollThreshold) current = idx + 1
      })
      setReachedStep(current)
      updateBeacon(v)
    })
  }, [roadProgress])

  return (
    <section
      ref={containerRef}
      className="py-16 sm:py-24 bg-white/90 border-t border-slate-100 relative overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[33%_67%] gap-10 lg:gap-6 items-start">
          {/* Left Column: Sticky Editorial Header + CTA Pill */}
          <div className="lg:sticky lg:top-28 flex flex-col justify-between lg:min-h-[540px] pt-2">
            <div>
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35 }}
                className="inline-block text-slate-400 font-medium text-xs sm:text-sm tracking-wide mb-4 sm:mb-6"
              >
                #ourprocess
              </motion.span>

              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="font-display font-extrabold text-[#111633] leading-[1.06] tracking-tight mb-5"
                style={{ fontSize: 'clamp(34px, 4.1vw, 54px)' }}
              >
                <motion.span
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.08 }}
                  className="block text-[#2b3ff2]"
                >
                  5 Steps
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.16 }}
                  className="block"
                >
                  to Bring Your
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.24 }}
                  className="block"
                >
                  Vision to Life
                </motion.span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.28 }}
                className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-sm font-normal"
              >
                A simple roadmap to help you <span className="text-mark">plan, build, and launch faster</span> every day with{' '}
                <span className="text-[#2b3ff2] font-semibold">Autofy.ai</span>.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.32 }}
              className="mt-8 lg:mt-14"
            >
              <Link
                to="/contact"
                className="group inline-flex items-center gap-3.5 bg-[#f1f3ff] hover:bg-[#e6eaff] border border-[#dce1ff] rounded-2xl px-4 py-3 pr-6 transition-all duration-300 shadow-2xs hover:shadow-md"
              >
                <span className="w-9 h-9 rounded-full bg-[#2b3ff2] text-white flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:translate-x-0.5">
                  <ArrowRight className="w-4 h-4" />
                </span>
                <span className="text-left">
                  <span className="block text-xs sm:text-sm font-semibold text-[#111633] leading-snug">
                    One clear system.
                  </span>
                  <span className="block text-xs sm:text-sm font-medium text-slate-600 leading-snug">
                    Start your journey today.
                  </span>
                </span>
              </Link>
            </motion.div>
          </div>

          {/* Right Column (Desktop): Exact Winding Road Path with Alternating Small Boxes */}
          <div className="hidden lg:block relative">
            <div className="relative w-full max-w-[680px] mx-auto aspect-[680/1340]">
              {/* Realistic Winding Asphalt Road SVG */}
              <svg
                viewBox="0 0 680 1340"
                fill="none"
                className="absolute inset-0 w-full h-full pointer-events-none select-none drop-shadow-[0_14px_24px_rgba(17,22,51,0.1)]"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="asphalt-surface" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#181e30" />
                    <stop offset="50%" stopColor="#232a42" />
                    <stop offset="100%" stopColor="#161b2c" />
                  </linearGradient>
                  <mask id="road-dash-mask">
                    <motion.path
                      d={ROAD_PATH}
                      stroke="#ffffff"
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{ pathLength: roadProgress }}
                    />
                  </mask>
                </defs>

                {/* Faint Guide Shoulder */}
                <path
                  d={ROAD_PATH}
                  stroke="#eef1f7"
                  strokeWidth="46"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Outer Concrete Curb / Shoulder */}
                <motion.path
                  d={ROAD_PATH}
                  stroke="#d9dfeb"
                  strokeWidth="46"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ pathLength: roadProgress }}
                />

                {/* Dark Asphalt Road Body */}
                <motion.path
                  d={ROAD_PATH}
                  stroke="url(#asphalt-surface)"
                  strokeWidth="34"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ pathLength: roadProgress }}
                />

                {/* Crisp White Dashed Center Lane Markings */}
                <path
                  d={ROAD_PATH}
                  stroke="#ffffff"
                  strokeWidth="2.6"
                  strokeDasharray="12 10"
                  strokeLinecap="round"
                  mask="url(#road-dash-mask)"
                />

                {/* Invisible Path Reference for Smooth SVG Beacon Positioning */}
                <path ref={roadPathRef} d={ROAD_PATH} fill="none" stroke="none" />

                {/* Moving Beacon Dot Along the Road */}
                <circle
                  ref={beaconOuterRef}
                  cx="180"
                  cy="0"
                  r="7.5"
                  fill="#2b3ff2"
                  opacity="0.28"
                />
                <circle
                  ref={beaconInnerRef}
                  cx="180"
                  cy="0"
                  r="3.8"
                  fill="#ffffff"
                  stroke="#2b3ff2"
                  strokeWidth="2"
                />

                {/* Connector Stems & Center Road Dots */}
                {steps.map((step, idx) => {
                  const isActive = idx + 1 <= reachedStep
                  return (
                    <g key={step.number}>
                      <motion.line
                        x1={step.dotX}
                        y1={step.dotY}
                        x2={step.circleX}
                        y2={step.dotY}
                        stroke="#2b3ff2"
                        strokeWidth="2.2"
                        initial={{ pathLength: 0, opacity: 0.4 }}
                        whileInView={{ pathLength: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.08 + idx * 0.08 }}
                      />
                      <circle
                        cx={step.dotX}
                        cy={step.dotY}
                        r={isActive ? 5.5 : 4.2}
                        fill="#2b3ff2"
                        className="transition-all duration-300"
                      />
                    </g>
                  )
                })}
              </svg>

              {/* Numbered Blue Circles & Compact Side Boxes (1 = Right, 2 = Left, 3 = Right, 4 = Left, 5 = Right) */}
              {steps.map((step, idx) => {
                const Icon = step.icon
                const isActive = idx + 1 <= reachedStep
                const circleLeft = `${(step.circleX / 680) * 100}%`
                const stepTop = `${(step.dotY / 1340) * 100}%`

                return (
                  <div key={step.number} className="group">
                    {/* Royal-Blue Number Badge */}
                    <motion.div
                      initial={{ scale: 0.7, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: 'spring', stiffness: 300, damping: 22, delay: idx * 0.08 }}
                      style={{ left: circleLeft, top: stepTop }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#2b3ff2] text-white font-display font-bold text-base flex items-center justify-center ring-4 ring-white transition-all duration-300 group-hover:scale-110 ${
                        isActive
                          ? 'shadow-[0_8px_22px_rgba(43,63,242,0.36)]'
                          : 'shadow-[0_4px_12px_rgba(43,63,242,0.2)]'
                      }`}
                    >
                      {step.number}
                    </motion.div>

                    {/* Small Box on Right or Left Side (Strictly Outside Road) */}
                    <motion.div
                      initial={{
                        opacity: 0,
                        x: step.side === 'right' ? 14 : -14,
                      }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-20px' }}
                      transition={{ duration: 0.4, delay: 0.08 + idx * 0.07, ease: 'easeOut' }}
                      style={{
                        top: stepTop,
                        ...(step.side === 'right'
                          ? { left: `${((step.circleX + 34) / 680) * 100}%` }
                          : { right: `${((680 - (step.circleX - 34)) / 680) * 100}%` }),
                      }}
                      className="absolute -translate-y-1/2 z-10 w-[230px]"
                    >
                      <div className="bg-white/95 backdrop-blur-sm rounded-2xl border border-slate-200/80 p-3.5 shadow-[0_6px_22px_rgba(17,22,51,0.04)] group-hover:border-[#2b3ff2]/35 group-hover:shadow-[0_12px_28px_rgba(43,63,242,0.09)] transition-all duration-300 group-hover:-translate-y-0.5">
                        <div className="flex items-center gap-2.5 mb-1.5">
                          <div className="w-8 h-8 rounded-lg bg-[#f1f3fe] group-hover:bg-[#e5e9ff] flex items-center justify-center shrink-0 transition-colors duration-300">
                            <Icon className="w-4 h-4 text-[#2b3ff2]" />
                          </div>
                          <h3 className="font-display font-bold text-base text-[#111633] group-hover:text-[#2b3ff2] transition-colors duration-300">
                            {step.title}
                          </h3>
                        </div>
                        <p className="text-slate-500 text-xs leading-relaxed">
                          {step.desc}
                        </p>
                      </div>
                    </motion.div>
                  </div>
                )
              })}

              {/* Bottom Right Hashtag */}
              <span className="absolute bottom-2 right-2 text-xs font-medium text-slate-400">
                #buildsmarter
              </span>
            </div>
          </div>

          {/* Mobile & Tablet Vertical Asphalt Road Layout */}
          <div className="lg:hidden relative pl-14 space-y-5 pt-2">
            {/* Vertical Road Strip */}
            <div className="absolute left-1.5 top-2 bottom-2 w-9 rounded-full bg-[#d9dfeb] p-1 flex justify-center shadow-sm">
              <div className="w-full h-full rounded-full bg-[#1c2235] relative flex justify-center overflow-hidden">
                <div className="w-0.5 h-full border-l-2 border-dashed border-white/90" />
              </div>
            </div>

            {steps.map((step, idx) => {
              const Icon = step.icon
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="relative flex items-start"
                >
                  {/* Blue Road Dot + Stem + Badge */}
                  <div className="absolute -left-[36px] top-5 flex items-center">
                    <span className="w-2 h-2 rounded-full bg-[#2b3ff2]" />
                    <span className="w-2.5 h-0.5 bg-[#2b3ff2]" />
                    <span className="w-7 h-7 rounded-full bg-[#2b3ff2] text-white font-display font-bold text-xs flex items-center justify-center ring-2 ring-white shadow-sm">
                      {step.number}
                    </span>
                  </div>

                  <div className="ml-4 bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs w-full">
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <div className="w-8 h-8 rounded-lg bg-[#f1f3fe] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-[#2b3ff2]" />
                      </div>
                      <h3 className="font-display font-bold text-base text-[#111633]">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── 5. WHY CHOOSE AUTOFY ────────────────────────────────────────────────────
const outcomes = [
  {
    title: 'EXPERIENCED',
    desc: 'We bring proven web engineering and AI automation expertise to build systems that drive real business results.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=700&auto=format&fit=crop&q=80',
    alt: 'Team reviewing digital strategy dashboard',
    align: 'left',
  },
  {
    title: 'INNOVATIVE',
    desc: 'We stay ahead of modern tech, using Next.js, AI agents, and smart workflows to boost speed and conversions.',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&auto=format&fit=crop&q=80',
    alt: 'Engineers collaborating on modern software',
    align: 'right',
  },
  {
    title: 'TRANSPARENT',
    desc: 'We provide clear milestones, live weekly demos, and honest communication — no hidden fees, no guesswork.',
    image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=700&auto=format&fit=crop&q=80',
    alt: 'Top view of laptops and transparent project planning',
    align: 'left',
  },
  {
    title: 'RELIABLE',
    desc: 'From launch day to ongoing support, we deliver on time, every time — with clean code you can count on.',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=700&auto=format&fit=crop&q=80',
    alt: 'Developer coding on laptop for reliable delivery',
    align: 'right',
  },
]

const LOOP_ARROW_PATH =
  'M 20 4 C 18 32, 42 52, 66 44 C 84 38, 84 18, 68 20 C 54 22, 56 44, 82 54 C 108 64, 140 64, 168 62'

function DottedLoopArrow({ direction = 'ltr', id }) {
  const isRtl = direction === 'rtl'
  return (
    <div
      className={`my-2 sm:my-3 flex ${
        isRtl ? 'justify-end pr-6 sm:pr-14 md:pr-[16%]' : 'justify-start pl-6 sm:pl-14 md:pl-[16%]'
      }`}
    >
      <svg
        viewBox="0 0 180 76"
        fill="none"
        className="w-28 sm:w-40 md:w-44 h-auto overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <mask id={`loop-arrow-mask-${id}`}>
            <motion.path
              d={LOOP_ARROW_PATH}
              stroke="#ffffff"
              strokeWidth="8"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.85, ease: 'easeInOut' }}
            />
          </mask>
        </defs>

        <g transform={isRtl ? 'translate(180, 0) scale(-1, 1)' : undefined}>
          <path
            d={LOOP_ARROW_PATH}
            stroke="#334155"
            strokeWidth="1.8"
            strokeDasharray="4.5 4.5"
            strokeLinecap="round"
            mask={`url(#loop-arrow-mask-${id})`}
          />
          <motion.path
            d="M 160 56 L 170 62 L 160 68"
            stroke="#334155"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ opacity: 0, scale: 0.7 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.25, delay: 0.72 }}
          />
        </g>
      </svg>
    </div>
  )
}

function WhyChooseAutofy() {
  return (
    <section className="py-24 sm:py-28 bg-transparent relative border-t border-slate-100 overflow-hidden">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl mx-auto text-center mb-14 sm:mb-16">
          <span className="text-sky-600 font-semibold text-xs tracking-wider uppercase mb-3 block">
            Why Partner With Us
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-slate-900 leading-tight">
            Engineered for <span className="gradient-text">Real Growth</span>
          </h2>
          <p className="text-slate-600 mt-4 text-sm sm:text-base max-w-xl mx-auto leading-relaxed font-normal">
            We bypass cookie-cutter templates and deliver dependable digital systems <span className="text-mark">built to scale</span>.
          </p>
        </div>

        <div>
          {outcomes.map((item, idx) => {
            const isRight = item.align === 'right'
            const arrowDirection = isRight ? 'rtl' : 'ltr'
            return (
              <div key={item.title}>
                <motion.div
                  initial={{ opacity: 0, x: isRight ? 36 : -36, y: 12 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.55, ease: 'easeOut' }}
                  whileHover={{ y: -6, scale: 1.015, transition: { type: 'spring', stiffness: 300, damping: 22 } }}
                  className={`group w-full md:w-[80%] lg:w-[74%] ${
                    isRight ? 'ml-auto' : 'mr-auto'
                  } bg-white rounded-[32px] sm:rounded-[44px] border border-slate-200/75 hover:border-sky-300/80 shadow-[0_14px_38px_rgba(15,23,42,0.08)] hover:shadow-[0_24px_54px_rgba(14,165,233,0.16)] transition-all duration-300 overflow-hidden`}
                >
                  <div className="flex flex-col-reverse sm:flex-row items-stretch">
                    {/* Left Text Content */}
                    <div className="flex-1 p-6 sm:p-8 sm:pr-6 flex flex-col justify-center">
                      <h3 className="font-display font-black text-xl sm:text-2xl tracking-tight text-[#1589d8] group-hover:text-[#0284c7] uppercase mb-2.5 transition-colors duration-300">
                        {item.title}
                      </h3>
                      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-normal">
                        {item.desc}
                      </p>
                    </div>

                    {/* Right Pill Image Panel */}
                    <div className="sm:w-[44%] p-2.5 sm:p-3 shrink-0">
                      <div className="relative h-44 sm:h-full min-h-[155px] rounded-[24px] sm:rounded-[34px] overflow-hidden bg-slate-100">
                        <img
                          src={item.image}
                          alt={item.alt}
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/20 via-transparent to-transparent opacity-70 group-hover:opacity-30 transition-opacity duration-500 pointer-events-none" />
                      </div>
                    </div>
                  </div>
                </motion.div>

                {idx < outcomes.length - 1 && (
                  <DottedLoopArrow direction={arrowDirection} id={idx} />
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// ─── 6. BUILT BY US. LOVED BY CLIENTS. (4 FEATURED PROJECTS MARQUEE) ─────────
const MAX_PROJECT_VIDEO_SECONDS = 20

const featuredProjects = [
  {
    title: 'Missamma',
    subtitle: 'Saree E-Commerce Store',
    category: 'E-Commerce',
    url: 'https://missamma-saree-website.vercel.app/',
    video: '/website demo vidoe/missamma.mp4',
    fallbackBg: 'from-[#3b0a18] via-[#6e1b2d] to-[#c9963b]',
  },
  {
    title: 'BKP Homes',
    subtitle: 'Handcrafted Furniture Studio',
    category: 'Furniture',
    url: 'https://bkp-homes-furniture-eight.vercel.app/#home',
    video: '/website demo vidoe/bkp homies.mp4',
    fallbackBg: 'from-[#5f786f] via-[#8ea398] to-[#c98b5b]',
  },
  {
    title: 'Kirpa Properties',
    subtitle: 'Dubai Real Estate Advisory',
    category: 'Real Estate',
    url: 'https://kirpa-properties-beryl.vercel.app/',
    video: '/website demo vidoe/kirpa.mp4',
    fallbackBg: 'from-[#1c4b75] via-[#4a8bb8] to-[#98c6e0]',
  },
  {
    title: 'Fasttracks',
    subtitle: 'Car Modification Studio',
    category: 'Automotive',
    url: 'https://fasttrack-car-website.vercel.app/',
    video: '/website demo vidoe/car.mp4',
    fallbackBg: 'from-[#0c0d10] via-[#1d1216] to-[#991b1b]',
  },
]

function FeaturedProjectCard({ project, copyIndex = 0, onCardClick }) {
  const videoRef = useRef(null)
  const cardRef = useRef(null)
  const isVisibleRef = useRef(true)

  const videoUrl =
    copyIndex === 0
      ? encodeURI(project.video)
      : `${encodeURI(project.video)}?copy=${copyIndex}`

  const safePlay = () => {
    const video = videoRef.current
    if (!video) return
    const p = video.play()
    if (p && typeof p.catch === 'function') p.catch(() => {})
  }

  useEffect(() => {
    const cardEl = cardRef.current
    const video = videoRef.current
    if (!cardEl || !video) return

    safePlay()

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting
        if (entry.isIntersecting) {
          safePlay()
        } else {
          video.pause()
        }
      },
      { threshold: 0.05, rootMargin: '150px 260px' }
    )

    observer.observe(cardEl)
    return () => observer.disconnect()
  }, [])

  const handleTimeUpdate = () => {
    const video = videoRef.current
    if (!video) return
    if (video.currentTime >= MAX_PROJECT_VIDEO_SECONDS) {
      video.currentTime = 0
      safePlay()
    }
  }

  return (
    <div
      ref={cardRef}
      onClick={onCardClick}
      className="group relative w-[275px] sm:w-[370px] lg:w-[420px] shrink-0 rounded-3xl bg-white/95 backdrop-blur-xl border border-slate-200/80 hover:border-teal-300 shadow-[0_6px_28px_rgba(15,23,42,0.05)] hover:shadow-[0_20px_48px_rgba(13,148,136,0.14)] hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col cursor-pointer"
    >
      {/* Top Accent Gradient Line on Hover */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-400 via-indigo-500 to-teal-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20" />

      {/* Top Header: Website Name at Top + Category Pill */}
      <div className="px-6 pt-4 pb-3 bg-white border-b border-slate-100 flex items-center justify-between gap-3">
        <span className="font-display font-bold text-base text-slate-900 truncate">
          {project.title}
        </span>
        <span className="px-3 py-1 rounded-full bg-teal-50 border border-teal-200/80 text-teal-700 text-[11px] font-semibold shrink-0">
          {project.category}
        </span>
      </div>

      {/* Center Auto-Playing Video Window (Capped at 20s) */}
      <div className={`relative w-full aspect-[16/10] overflow-hidden bg-gradient-to-br ${project.fallbackBg}`}>
        <video
          ref={videoRef}
          src={videoUrl}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onCanPlay={() => {
            if (isVisibleRef.current) safePlay()
          }}
          onTimeUpdate={handleTimeUpdate}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      {/* Bottom Autofy Card Bar with Title & Direct Vercel Link */}
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
        className="px-6 py-4 bg-white border-t border-slate-100 flex items-center justify-between gap-3 group/link"
      >
        <div>
          <h3 className="font-display font-bold text-lg text-slate-900 group-hover/link:text-teal-600 transition-colors leading-snug">
            {project.title}
          </h3>
          <p className="text-xs text-slate-500 font-light">
            {project.subtitle}
          </p>
        </div>

        <span className="w-10 h-10 rounded-full bg-teal-50 border border-teal-200 text-teal-700 group-hover/link:bg-teal-600 group-hover/link:text-white group-hover/link:border-teal-600 shadow-2xs flex items-center justify-center shrink-0 transition-all duration-300 group-hover/link:scale-105">
          <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
        </span>
      </a>
    </div>
  )
}

function CompanyHighlights() {
  const scrollerRef = useRef(null)
  const scrollPosRef = useRef(0)
  const isHoveredRef = useRef(false)
  const isTouchingRef = useRef(false)
  const isDraggingRef = useRef(false)
  const isCoastingRef = useRef(false)
  const didDragRef = useRef(false)
  const dragStartXRef = useRef(0)
  const dragStartScrollRef = useRef(0)
  const lastDragXRef = useRef(0)
  const velocityRef = useRef(0)
  const resumeTimerRef = useRef(null)
  const coastRafRef = useRef(null)
  const [isDraggingState, setIsDraggingState] = useState(false)
  const [isPausedByClick, setIsPausedByClick] = useState(false)
  const isPausedRef = useRef(false)

  useEffect(() => {
    isPausedRef.current = isPausedByClick
  }, [isPausedByClick])

  const marqueeSlides = [0, 1, 2].flatMap((copyIndex) =>
    featuredProjects.map((project) => ({ project, copyIndex }))
  )

  const scheduleAutoResume = (delay = 1500) => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current)
    isCoastingRef.current = true
    resumeTimerRef.current = setTimeout(() => {
      isCoastingRef.current = false
    }, delay)
  }

  const wrapScrollPosition = () => {
    const el = scrollerRef.current
    if (!el) return 0
    const oneSetWidth = el.scrollWidth / 3
    if (oneSetWidth <= 0) return 0
    if (el.scrollLeft <= 2) {
      el.scrollLeft += oneSetWidth
      scrollPosRef.current = el.scrollLeft
    } else if (el.scrollLeft >= oneSetWidth * 2 - 2) {
      el.scrollLeft -= oneSetWidth
      scrollPosRef.current = el.scrollLeft
    }
    return oneSetWidth
  }

  // Initialize starting position in the middle copy & run smooth Left-to-Right auto-scroll
  useEffect(() => {
    const el = scrollerRef.current
    if (!el) return

    const initScroll = () => {
      const oneSetWidth = el.scrollWidth / 3
      if (oneSetWidth > 0 && el.scrollLeft === 0) {
        el.scrollLeft = oneSetWidth
        scrollPosRef.current = oneSetWidth
      }
    }
    initScroll()

    let rafId
    const tick = () => {
      const node = scrollerRef.current
      if (node) {
        const oneSetWidth = node.scrollWidth / 3
        if (
          oneSetWidth > 0 &&
          !isHoveredRef.current &&
          !isTouchingRef.current &&
          !isDraggingRef.current &&
          !isCoastingRef.current &&
          !isPausedRef.current
        ) {
          // Left-to-right visual flow means cards shift rightwards (scrollLeft decreases)
          scrollPosRef.current -= 0.75
          if (scrollPosRef.current <= 2) {
            scrollPosRef.current += oneSetWidth
          } else if (scrollPosRef.current >= oneSetWidth * 2 - 2) {
            scrollPosRef.current -= oneSetWidth
          }
          node.scrollLeft = scrollPosRef.current
        } else {
          scrollPosRef.current = node.scrollLeft
        }
      }
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(rafId)
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current)
      if (coastRafRef.current) cancelAnimationFrame(coastRafRef.current)
    }
  }, [])

  const handleScroll = () => {
    const el = scrollerRef.current
    if (!el) return
    wrapScrollPosition()
    scrollPosRef.current = el.scrollLeft
    // Keep auto-scroll paused while user's touch/trackpad momentum is still gliding
    if (isTouchingRef.current || isDraggingRef.current || isCoastingRef.current) {
      if (!isTouchingRef.current && !isDraggingRef.current) {
        scheduleAutoResume(1300)
      }
    }
  }

  const handleTouchStart = () => {
    if (coastRafRef.current) cancelAnimationFrame(coastRafRef.current)
    isTouchingRef.current = true
    isCoastingRef.current = true
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current)
  }

  const handleTouchEnd = () => {
    isTouchingRef.current = false
    scheduleAutoResume(1500)
  }

  const handleMouseDown = (e) => {
    if (e.target.closest('a, button')) return
    const el = scrollerRef.current
    if (!el) return
    if (coastRafRef.current) cancelAnimationFrame(coastRafRef.current)
    isDraggingRef.current = true
    didDragRef.current = false
    setIsDraggingState(true)
    dragStartXRef.current = e.clientX
    lastDragXRef.current = e.clientX
    dragStartScrollRef.current = el.scrollLeft
    velocityRef.current = 0
  }

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDraggingRef.current) return
      const el = scrollerRef.current
      if (!el) return
      const dxTotal = e.clientX - dragStartXRef.current
      if (Math.abs(dxTotal) > 6) didDragRef.current = true
      const delta = e.clientX - lastDragXRef.current
      lastDragXRef.current = e.clientX
      velocityRef.current = delta
      el.scrollLeft = dragStartScrollRef.current - dxTotal
      wrapScrollPosition()
      scrollPosRef.current = el.scrollLeft
    }

    const handleMouseUp = () => {
      if (!isDraggingRef.current) return
      isDraggingRef.current = false
      setIsDraggingState(false)

      // Smooth inertial momentum after mouse release
      let v = velocityRef.current
      const runInertia = () => {
        const el = scrollerRef.current
        if (!el || Math.abs(v) < 0.35 || isTouchingRef.current || isDraggingRef.current) {
          scheduleAutoResume(1200)
          return
        }
        el.scrollLeft -= v
        wrapScrollPosition()
        scrollPosRef.current = el.scrollLeft
        v *= 0.93
        coastRafRef.current = requestAnimationFrame(runInertia)
      }

      if (Math.abs(v) > 1.2) {
        isCoastingRef.current = true
        coastRafRef.current = requestAnimationFrame(runInertia)
      } else {
        scheduleAutoResume(1200)
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [])

  const nudgeScroll = (direction) => {
    const el = scrollerRef.current
    if (!el) return
    scheduleAutoResume(1800)
    const step = window.innerWidth < 640 ? 290 : 410
    el.scrollBy({ left: direction * step, behavior: 'smooth' })
  }

  return (
    <section className="py-16 sm:py-24 bg-transparent border-t border-slate-100 relative overflow-hidden">
      {/* Subtle Autofy Ambient Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-teal-50/70 blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-indigo-50/60 blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading Matching Autofy Theme */}
        <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-14">
          <span className="text-teal-700 font-bold text-xs tracking-wider uppercase mb-3 block">
            Featured Client Work
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-slate-950 leading-tight"
          >
            Built by Us. <span className="gradient-text">Loved by Clients.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="text-slate-700 mt-4 text-sm sm:text-base max-w-xl mx-auto leading-relaxed font-normal"
          >
            A few of the brands we <span className="text-mark">design, build, and automate</span> for.
          </motion.p>
        </div>
      </div>

      {/* Interactive Left-to-Right Auto-Scrolling + Two-Way Momentum Swipe/Drag Track */}
      <div
        className="relative w-full z-10"
        onMouseEnter={() => {
          isHoveredRef.current = true
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false
          setIsPausedByClick(false)
        }}
      >
        {/* Subtle Edge Fade Masks */}
        <div className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-white/90 to-transparent z-20" />
        <div className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-white/90 to-transparent z-20" />

        <div
          ref={scrollerRef}
          onScroll={handleScroll}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onMouseDown={handleMouseDown}
          className={`flex items-stretch overflow-x-auto scrollbar-none py-4 px-4 sm:px-6 select-none ${
            isDraggingState ? 'cursor-grabbing' : 'cursor-grab'
          }`}
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          {marqueeSlides.map(({ project, copyIndex }, idx) => (
            <div key={`${project.title}-${copyIndex}-${idx}`} className="pr-4 sm:pr-7 shrink-0">
              <FeaturedProjectCard
                project={project}
                copyIndex={copyIndex}
                onCardClick={() => {
                  if (didDragRef.current) return
                  setIsPausedByClick((prev) => !prev)
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Attractive Directional Controls + CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 sm:mt-8 flex flex-col items-center gap-6 relative z-10">
        <div className="inline-flex items-center gap-2.5 px-2.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-xs">
          <button
            type="button"
            onClick={() => nudgeScroll(-1)}
            aria-label="Scroll Projects Left"
            className="w-8 h-8 rounded-full bg-slate-50 hover:bg-teal-600 text-slate-700 hover:text-white border border-slate-200/70 hover:border-teal-600 flex items-center justify-center transition-all duration-200 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-[11px] sm:text-xs font-medium text-slate-500 px-1.5 whitespace-nowrap">
            Swipe or drag left ↔ right
          </span>
          <button
            type="button"
            onClick={() => nudgeScroll(1)}
            aria-label="Scroll Projects Right"
            className="w-8 h-8 rounded-full bg-slate-50 hover:bg-teal-600 text-slate-700 hover:text-white border border-slate-200/70 hover:border-teal-600 flex items-center justify-center transition-all duration-200 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <Link
          to="/websites"
          className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm shadow-[0_8px_25px_rgba(15,23,42,0.16)] hover:shadow-[0_12px_30px_rgba(15,23,42,0.24)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
        >
          <span>See All Your Project</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  )
}

// ─── 7. TESTIMONIALS ─────────────────────────────────────────────────────────
// ─── 7. TESTIMONIALS (CONSTELLATION DESIGN) ────────────────────────────────────
// ─── 7. TESTIMONIALS (CONSTELLATION DESIGN) ────────────────────────────────────
const clientStories = [
  {
    id: 1,
    name: 'Tahsin Ahmed',
    role: 'FINTECH • CEO',
    quote: 'The AI automation workflow they engineered cut our manual processing time by 70%. Exceptional team and zero friction.',
    avatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=300&auto=format&fit=crop&q=80',
    top: '6%',
    left: '38%',
  },
  {
    id: 2,
    name: 'Arjun Mehta',
    role: 'AI STARTUP • FOUNDER',
    quote: 'Autofy built an LLM pipeline that handles 10,000+ daily customer queries automatically. Game changer for our operations.',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&auto=format&fit=crop&q=80',
    top: '6%',
    left: '58%',
  },
  {
    id: 3,
    name: 'Kiran Reddy',
    role: 'SAAS • CTO',
    quote: 'From architecture to deployment in 3 weeks. The code quality is outstanding and communication was 100% transparent throughout.',
    avatar: 'https://images.unsplash.com/photo-1600486913747-55e5470d6f40?w=300&auto=format&fit=crop&q=80',
    top: '20%',
    left: '74%',
  },
  {
    id: 4,
    name: 'Priya Sharma',
    role: 'BRANDING • DIRECTOR',
    quote: 'Sleek, responsive, and blazing fast. Our bounce rate dropped instantly post-launch. Highly recommended web agency!',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
    top: '52%',
    left: '88%',
  },
  {
    id: 5,
    name: 'Sneha Patel',
    role: 'HEALTHCARE • VP GROWTH',
    quote: 'Flawless execution. The team deployed security auditing, rate limiting, and custom analytics dashboards seamlessly.',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&auto=format&fit=crop&q=80',
    top: '78%',
    left: '60%',
  },
  {
    id: 6,
    name: 'Sabbir Rahman',
    role: 'E-COMMERCE • FOUNDER',
    quote: 'Our conversion rate jumped 40% after they redesigned and rebuilt our platform. They genuinely understand what drives revenue.',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300&auto=format&fit=crop&q=80',
    top: '84%',
    left: '42%',
  },
  {
    id: 7,
    name: 'Ananya Gupta',
    role: 'CREATIVE • LEAD DESIGNER',
    quote: 'The design language and motion aesthetics transformed our brand identity completely. World class craftsmanship!',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
    top: '52%',
    left: '12%',
  },
  {
    id: 8,
    name: 'Rohan Joshi',
    role: 'PRODUCT • LEAD ENGINEER',
    quote: 'Superb Next.js architecture and clean codebases. They feel like a natural extension of our in-house engineering team.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
    top: '18%',
    left: '22%',
  }
]

function Testimonials() {
  const [activeId, setActiveId] = useState(6)
  const activeStory = clientStories.find(s => s.id === activeId) || clientStories[0]

  return (
    <section className="pt-16 pb-12 sm:pt-28 sm:pb-16 bg-white relative overflow-hidden border-t border-slate-100">
      {/* Background Soft Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] sm:w-[700px] h-[360px] sm:h-[700px] rounded-full bg-gradient-to-br from-teal-50/60 via-indigo-50/40 to-lime-50/30 blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-bold text-3xl sm:text-5xl text-slate-900 leading-tight mb-3 sm:mb-4"
          >
            Testimonials
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-600 text-sm sm:text-base font-normal max-w-xl mx-auto leading-relaxed"
          >
            <span className="text-mark">Real journeys, real words</span> — hover or tap a partner in the constellation to read their story.
          </motion.p>
        </div>

        {/* Wide Ellipse Constellation Stage (Desktop) & Clean Stack (Mobile/Tablet) */}
        <div className="relative min-h-0 md:min-h-[560px] w-full max-w-[1240px] mx-auto flex items-center justify-center overflow-visible">
          
          {/* Soft Ambient Glow */}
          <div className="hidden md:block w-[450px] h-[450px] rounded-full bg-lime-300/10 blur-3xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

          {/* Central Glowing Icon Node (Desktop Constellation Only) */}
          <div className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none">
            <div className="w-18 h-18 rounded-full bg-white/90 backdrop-blur-md shadow-xl border border-slate-100 flex items-center justify-center">
              <div className="w-11 h-11 rounded-full bg-[#84cc16] text-slate-950 flex items-center justify-center shadow-[0_0_20px_rgba(132,204,22,0.5)] animate-pulse">
                <MessageSquare className="w-5 h-5 fill-slate-950 text-slate-950" />
              </div>
            </div>
          </div>

          {/* Desktop Floating Constellation Profiles */}
          <div className="hidden md:block absolute inset-0 pointer-events-none">
            {clientStories.map((s) => {
              const isActive = s.id === activeId
              const topVal = parseInt(s.top)
              const leftVal = parseInt(s.left)

              let placementClass = ''
              let arrowClass = ''

              if (topVal > 65) {
                // Bottom avatars -> card appears ABOVE avatar
                placementClass = 'bottom-full mb-4 left-1/2 -translate-x-1/2'
                arrowClass = 'absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-t-8 border-t-white drop-shadow-sm'
              } else if (topVal < 35) {
                // Top avatars -> card appears BELOW avatar
                placementClass = 'top-full mt-4 left-1/2 -translate-x-1/2'
                arrowClass = 'absolute -top-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-b-8 border-b-white drop-shadow-sm'
              } else if (leftVal > 50) {
                // Right avatars -> card appears to the LEFT of avatar
                placementClass = 'right-full mr-4 top-1/2 -translate-y-1/2'
                arrowClass = 'absolute top-1/2 -translate-y-1/2 -right-2 w-0 h-0 border-t-8 border-t-transparent border-b-8 border-b-transparent border-l-8 border-l-white drop-shadow-sm'
              } else {
                // Left avatars -> card appears to the RIGHT of avatar
                placementClass = 'left-full ml-4 top-1/2 -translate-y-1/2'
                arrowClass = 'absolute top-1/2 -translate-y-1/2 -left-2 w-0 h-0 border-t-8 border-t-transparent border-b-8 border-b-transparent border-r-8 border-r-white drop-shadow-sm'
              }

              return (
                <motion.div
                  key={s.id}
                  style={{ top: s.top, left: s.left }}
                  animate={{
                    y: [0, -14, 0, 12, 0],
                    x: [0, 8, -6, 0]
                  }}
                  transition={{
                    duration: 4.5 + (s.id % 4) * 0.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: s.id * 0.3
                  }}
                  className={`absolute pointer-events-auto -translate-x-1/2 -translate-y-1/2 group ${
                    isActive ? 'z-50' : 'z-20'
                  }`}
                >
                  <button
                    onClick={() => setActiveId(s.id)}
                    onMouseEnter={() => setActiveId(s.id)}
                    className={`relative rounded-full transition-all duration-300 ${
                      isActive
                        ? 'ring-4 ring-[#84cc16] ring-offset-2 scale-110 shadow-[0_0_30px_rgba(132,204,22,0.6)] z-50'
                        : 'hover:scale-110 hover:ring-2 hover:ring-[#84cc16]/50 opacity-90 hover:opacity-100 shadow-md'
                    }`}
                  >
                    <img
                      src={s.avatar}
                      alt={s.name}
                      className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-white shadow-lg"
                    />
                  </button>

                  {/* Active Speech Bubble Card (Matching Image 2 Reference) */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: -10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: -10 }}
                        transition={{ duration: 0.25 }}
                        className={`absolute z-50 w-72 sm:w-80 bg-white rounded-3xl p-6 shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-slate-100 ${placementClass}`}
                      >
                        <Quote className="w-5 h-5 text-[#84cc16] fill-[#84cc16] mb-2" />
                        <h4 className="font-display font-bold text-slate-900 text-lg leading-tight mb-1">
                          {s.name}
                        </h4>
                        <div className="text-[10px] font-mono font-bold text-[#84cc16] tracking-wider uppercase mb-3">
                          {s.role}
                        </div>
                        <p className="text-slate-600 text-xs sm:text-sm font-light italic leading-relaxed">
                          "{s.quote}"
                        </p>

                        {/* Speech Bubble Pointer Arrow */}
                        <div className={arrowClass} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )
            })}
          </div>

          {/* Mobile & Small Tablet Display: Clean Active Card + Horizontal Selector */}
          <div className="md:hidden w-full max-w-lg mx-auto relative z-20 flex flex-col items-center gap-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStory.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="w-full bg-white rounded-3xl p-6 shadow-xl border border-slate-100 text-left"
              >
                <Quote className="w-5 h-5 text-teal-500 fill-teal-500 mb-2" />
                <h4 className="font-display font-bold text-slate-900 text-lg mb-1">
                  {activeStory.name}
                </h4>
                <div className="text-[10px] font-mono font-bold text-teal-600 tracking-wider uppercase mb-3">
                  {activeStory.role}
                </div>
                <p className="text-slate-600 text-xs font-light italic leading-relaxed">
                  "{activeStory.quote}"
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-center flex-wrap gap-3">
              {clientStories.map(s => (
                <button
                  key={s.id}
                  onClick={() => setActiveId(s.id)}
                  className={`rounded-full transition-all duration-300 ${
                    s.id === activeId ? 'ring-4 ring-teal-400 scale-110' : 'opacity-60'
                  }`}
                >
                  <img src={s.avatar} alt={s.name} className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm" />
                </button>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}

// ─── 8. FAQ ──────────────────────────────────────────────────────────────────
const faqs = [
  {
    q: 'How fast can you build my website?',
    a: 'Most business websites launch in 5–7 days, while custom SaaS apps and AI systems deploy in 2–4 weeks.',
  },
  {
    q: 'Do you build custom AI automations too?',
    a: 'Yes! We connect your website, WhatsApp, CRM, and email so leads and daily tasks run automatically 24/7.',
  },
  {
    q: 'How does your pricing work?',
    a: 'We offer transparent, fixed project pricing with zero hidden fees — you know the exact cost and timeline upfront.',
  },
  {
    q: 'Do you provide support after launch?',
    a: 'Always. Every project includes 30 days of complimentary launch support, plus optional ongoing care and updates.',
  },
  {
    q: 'Do you work with international clients?',
    a: 'Yes! We partner with startups and businesses across India, the US, Europe, and worldwide with seamless updates.',
  },
]

function FAQ() {
  const [openIndices, setOpenIndices] = useState([0, 1])

  const toggleFaq = (idx) => {
    setOpenIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    )
  }

  return (
    <section className="py-16 sm:py-24 bg-transparent relative">
      <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-14">
          <span className="text-teal-600 font-semibold text-xs tracking-wider uppercase mb-3 block">
            Got Questions?
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
        </div>

        <div className="space-y-5 sm:space-y-6">
          {faqs.map((faq, idx) => {
            const isOpen = openIndices.includes(idx)
            const isQuestionLeft = idx % 2 === 0

            return (
              <motion.div
                key={faq.q}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="space-y-3"
              >
                {/* Question Row (Even = Left, Odd = Right) */}
                <div
                  className={`flex items-center ${
                    isQuestionLeft ? 'justify-start' : 'justify-end'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    className={`group flex items-center gap-2.5 sm:gap-3 max-w-[90%] sm:max-w-[78%] text-left focus:outline-none ${
                      isQuestionLeft ? 'flex-row-reverse' : 'flex-row'
                    }`}
                  >
                    {/* Circular Toggle Button (+ / —) */}
                    <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#111318] group-hover:bg-slate-800 text-white flex items-center justify-center shrink-0 text-sm font-medium shadow-sm transition-transform duration-300 group-hover:scale-105">
                      {isOpen ? '—' : '+'}
                    </span>

                    {/* Dark Chat Question Bubble */}
                    <span
                      className={`px-5 sm:px-6 py-3 sm:py-3.5 bg-[#111318] group-hover:bg-[#1b1f27] text-white font-medium text-sm sm:text-base shadow-[0_10px_26px_rgba(15,23,42,0.12)] transition-all duration-300 ${
                        isQuestionLeft
                          ? 'rounded-[24px] rounded-bl-md'
                          : 'rounded-[24px] rounded-br-md'
                      }`}
                    >
                      {faq.q}
                    </span>
                  </button>
                </div>

                {/* Answer Row (Opposite Side Zigzag: Even = Right, Odd = Left) */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.98 }}
                      transition={{ duration: 0.24, ease: 'easeOut' }}
                      className={`flex ${
                        isQuestionLeft ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      <div
                        className={`max-w-[92%] sm:max-w-[72%] bg-white border border-slate-200/75 px-5 sm:px-6 py-4 sm:py-5 shadow-[0_8px_28px_rgba(15,23,42,0.05)] text-slate-600 text-sm sm:text-[15px] leading-relaxed ${
                          isQuestionLeft
                            ? 'rounded-[24px] rounded-tr-md'
                            : 'rounded-[24px] rounded-tl-md'
                        }`}
                      >
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// ─── 9. CONTACT CTA ─────────────────────────────────────────────────────────
const serviceTickerItems = [
  "Blockchain Technology",
  "Cloud & DevOps",
  "UI/UX",
  "Logo Designing",
  "Code Architecture",
  "Rapid Prototyping and MVPs",
  "Digital Marketing & SEO",
  "Brand Strategy",
  "Visual Identity",
  "AI Automations",
  "Full-Stack Web Dev",
]

function ContactCTA() {
  const marqueeItems = [...serviceTickerItems, ...serviceTickerItems, ...serviceTickerItems]

  return (
    <section className="py-10 sm:py-20 px-3 sm:px-6 md:px-8 lg:px-10 bg-[#f4f4f6] relative overflow-hidden">
      <div className="max-w-[1360px] mx-auto">
        {/* Floating Dark Card Container with Expanded Width */}
        <div className="bg-[#111113] rounded-[28px] sm:rounded-[40px] md:rounded-[48px] pt-10 sm:pt-20 pb-8 sm:pb-14 px-4 sm:px-10 md:px-14 text-center shadow-2xl relative overflow-hidden border border-slate-200/20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-display font-medium text-xl sm:text-4xl md:text-5xl lg:text-6xl text-white tracking-tight leading-tight mb-6 sm:mb-8"
          >
            You've reached the end — now let's start something new!
          </motion.h2>

          {/* Animated Let's Connect Button */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-8 sm:mb-12 flex justify-center"
          >
            <motion.div
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-block rounded-full p-[2px] bg-gradient-to-r from-teal-400 via-indigo-500 via-purple-500 to-teal-400 shadow-[0_0_20px_rgba(45,212,191,0.35)]"
            >
              <Link
                to="/contact"
                className="inline-flex items-center gap-2.5 px-6 py-3 sm:px-9 sm:py-4 rounded-full bg-white text-slate-950 font-extrabold text-sm sm:text-base hover:bg-slate-50 transition-all duration-300 shadow-xl hover:scale-105 active:scale-95"
              >
                <Sparkles className="w-4 h-4 text-teal-600 fill-teal-600 animate-pulse" />
                <span>Let's Connect</span>
              </Link>
            </motion.div>
          </motion.div>

          {/* Inner Ticker Box with Full Width Span */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full bg-[#1a1a1e] border border-neutral-800/90 rounded-2xl sm:rounded-3xl pt-6 pb-8 sm:pt-8 sm:pb-10 px-2 sm:px-8 relative overflow-hidden shadow-xl"
          >
            <p className="text-neutral-300 font-medium text-xs sm:text-base mb-4 sm:mb-6 text-center tracking-wide">
              Trust us we are good at this :)
            </p>

            {/* Marquee Ticker Wrapper */}
            <div className="relative w-full overflow-hidden flex items-center py-2">
              {/* Left and Right Fade Gradients */}
              <div className="absolute top-0 bottom-0 left-0 w-12 sm:w-36 bg-gradient-to-r from-[#1a1a1e] to-transparent z-10 pointer-events-none" />
              <div className="absolute top-0 bottom-0 right-0 w-12 sm:w-36 bg-gradient-to-l from-[#1a1a1e] to-transparent z-10 pointer-events-none" />

              {/* Compact Center Spotlight Badge: Autofy... */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none flex items-center justify-center">
                {/* Left open curved bracket line ] */}
                <svg className="w-3 sm:w-4 h-10 sm:h-14 text-white opacity-95 fill-none -mr-1 shrink-0" viewBox="0 0 20 60">
                  <path d="M 4 4 C 16 18, 16 42, 4 56" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
                
                {/* Center Dark Badge */}
                <div className="px-3.5 sm:px-7 py-1.5 sm:py-3 rounded-lg bg-[#242429]/95 border border-neutral-700/90 text-white font-semibold text-xs sm:text-base shadow-[0_0_30px_rgba(0,0,0,0.85)] backdrop-blur-md whitespace-nowrap mx-0.5 sm:mx-1 flex items-center gap-1.5 sm:gap-2.5">
                  <span className="w-1.5 sm:w-2 h-1.5 sm:h-2 bg-teal-400 rotate-45 shrink-0 shadow-[0_0_8px_#2dd4bf]" />
                  <span className="tracking-wide">Autofy...</span>
                </div>

                {/* Right open curved bracket line [ */}
                <svg className="w-3 sm:w-4 h-10 sm:h-14 text-white opacity-95 fill-none -ml-1 shrink-0" viewBox="0 0 20 60">
                  <path d="M 16 4 C 4 18, 4 42, 16 56" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </div>

              {/* Dense Left-to-Right Scrolling Ticker with compact spacing */}
              <motion.div
                animate={{ x: ['-50%', '0%'] }}
                transition={{
                  repeat: Infinity,
                  ease: 'linear',
                  duration: 25,
                }}
                className="flex items-center gap-2.5 sm:gap-4 w-max"
              >
                {marqueeItems.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border border-neutral-800/90 bg-neutral-900/80 text-neutral-300 text-[11px] sm:text-sm font-medium whitespace-nowrap shrink-0 hover:border-neutral-700 hover:text-white transition-all shadow-sm"
                  >
                    <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full border border-neutral-600 flex items-center justify-center shrink-0">
                      <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-neutral-400" />
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ─── MAIN EXPORT ─────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} className="relative bg-transparent">
      <Hero />
      <ServicesSnapshot />
      <CompanyHighlights />
      <HowItWorks />
      <WhyChooseAutofy />
      <Testimonials />
      <FAQ />
      <ContactCTA />
    </motion.div>
  )
}
