import { useState, useEffect, useRef } from 'react'
import { motion, useInView, animate } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ArrowRight, Award, Users, Globe, Zap,
  Lightbulb, Shield, ShieldCheck, TrendingUp, Heart, Sparkles, Handshake,
  Star, Bot, IndianRupee, Scan, LayoutGrid,
  ChevronLeft, ChevronRight
} from 'lucide-react'
import { teamMembers } from '../data/teamMembers'

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }
const stagger = { visible: { transition: { staggerChildren: 0.12 } } }

function AnimatedCounter({ value }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })
  const [displayCount, setDisplayCount] = useState(0)

  const targetNumber = parseInt(value.replace(/[^0-9]/g, ''), 10) || 0
  const suffix = value.replace(/[0-9]/g, '')

  useEffect(() => {
    if (!isInView) return

    const controls = animate(0, targetNumber, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate(latest) {
        setDisplayCount(Math.floor(latest))
      },
    })

    return () => controls.stop()
  }, [isInView, targetNumber])

  return (
    <span ref={ref} className="inline-block tabular-nums">
      {displayCount}{suffix}
    </span>
  )
}



const advantages = [
  {
    icon: Lightbulb,
    title: 'Innovative Solutions',
    desc: 'Modern stacks, AI integrations, and creative engineering tailored to solve complex business challenges.',
    gradient: 'from-amber-400 via-orange-500 to-amber-600',
    iconBg: 'bg-gradient-to-br from-amber-400 to-orange-500 text-white',
    hoverBorder: 'hover:border-amber-300 hover:shadow-amber-500/15',
    tag: 'Cutting-Edge',
  },
  {
    icon: ShieldCheck,
    title: 'Long-term Partnership & Support',
    desc: '24/7 dedicated ongoing support, performance monitoring, continuous updates, and technical care post launch.',
    gradient: 'from-teal-400 via-emerald-500 to-indigo-500',
    iconBg: 'bg-gradient-to-br from-teal-400 to-emerald-500 text-white',
    hoverBorder: 'hover:border-teal-300 hover:shadow-teal-500/15',
    tag: '24/7 Dedicated',
  },
  {
    icon: TrendingUp,
    title: 'Results Driven',
    desc: 'Focused on high conversion rates, speed metrics, and measurable business growth for your bottom line.',
    gradient: 'from-pink-400 via-rose-500 to-purple-600',
    iconBg: 'bg-gradient-to-br from-pink-400 to-rose-500 text-white',
    hoverBorder: 'hover:border-pink-300 hover:shadow-pink-500/15',
    tag: 'Measurable ROI',
  },
  {
    icon: Users,
    title: 'Expert Team',
    desc: 'Passionate engineering leaders and UI designers dedicated to transforming ambitious ideas into flawless code.',
    gradient: 'from-blue-400 via-indigo-500 to-violet-600',
    iconBg: 'bg-gradient-to-br from-blue-400 to-indigo-500 text-white',
    hoverBorder: 'hover:border-indigo-300 hover:shadow-indigo-500/15',
    tag: 'Senior Talent',
  },
]

const heroProblemCards = [
  {
    icon: Globe,
    iconBg: 'bg-blue-50 text-blue-600 border border-blue-200/60',
    borderColor: 'border-slate-200/80 hover:border-blue-400/80',
    shadowGlow: 'hover:shadow-2xl hover:shadow-blue-500/15',
    gradient: 'from-blue-500 via-indigo-500 to-teal-400',
    gradientLight: 'from-blue-50/50 to-indigo-50/20',
    question: 'No online presence?',
    questionColor: 'text-blue-600',
    solution: 'We build stunning websites that convert visitors into paying customers.',
    cornerIcon: Scan,
  },
  {
    icon: Bot,
    iconBg: 'bg-teal-50 text-teal-600 border border-teal-200/60',
    borderColor: 'border-slate-200/80 hover:border-teal-400/80',
    shadowGlow: 'hover:shadow-2xl hover:shadow-teal-500/15',
    gradient: 'from-teal-400 via-emerald-400 to-indigo-500',
    gradientLight: 'from-teal-50/50 to-emerald-50/20',
    question: 'Wasting hours on repetitive tasks?',
    questionColor: 'text-teal-600',
    solution: 'Our AI automations handle leads, invoices, follow-ups, and content — so you don\'t have to.',
    cornerIcon: null,
  },
  {
    icon: IndianRupee,
    iconBg: 'bg-emerald-50 text-emerald-600 border border-emerald-200/60',
    borderColor: 'border-slate-200/80 hover:border-emerald-400/80',
    shadowGlow: 'hover:shadow-2xl hover:shadow-emerald-500/15',
    gradient: 'from-emerald-400 via-teal-500 to-indigo-500',
    gradientLight: 'from-emerald-50/50 to-teal-50/20',
    question: 'Spending too much on tech?',
    questionColor: 'text-emerald-600',
    solution: 'Get enterprise-quality tools at a fraction of the cost — built specifically for growing businesses.',
    cornerIcon: null,
  },
]

const heroStats = [
  { icon: Users, value: '30+', label: 'Happy Clients', color: 'text-indigo-600', bg: 'bg-indigo-50 border border-indigo-200/60', hoverBorder: 'hover:border-indigo-400/80 hover:ring-4 hover:ring-indigo-500/15 hover:shadow-indigo-500/10' },
  { icon: LayoutGrid, value: '20+', label: 'Websites Live', color: 'text-teal-600', bg: 'bg-teal-50 border border-teal-200/60', hoverBorder: 'hover:border-teal-400/80 hover:ring-4 hover:ring-teal-500/15 hover:shadow-teal-500/10' },
  { icon: Sparkles, value: '10+', label: 'Automations Running', color: 'text-violet-600', bg: 'bg-violet-50 border border-violet-200/60', hoverBorder: 'hover:border-violet-400/80 hover:ring-4 hover:ring-violet-500/15 hover:shadow-violet-500/10' },
  { icon: Star, value: '100%', label: 'Client Satisfaction', color: 'text-emerald-600', bg: 'bg-emerald-50 border border-emerald-200/60', hoverBorder: 'hover:border-emerald-400/80 hover:ring-4 hover:ring-emerald-500/15 hover:shadow-emerald-500/10' },
]

function AboutHero() {
  return (
    <section className="relative pt-32 sm:pt-36 pb-14 sm:pb-20 overflow-hidden bg-transparent">
      {/* Background Glow Effects */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-[320px] sm:w-[550px] h-[320px] sm:h-[550px] rounded-full bg-teal-50/70 blur-3xl animate-pulse" />
        <div className="absolute bottom-10 left-1/4 w-[280px] sm:w-[450px] h-[280px] sm:h-[450px] rounded-full bg-indigo-50/70 blur-3xl animate-pulse" style={{ animationDuration: '4s' }} />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Header Title & Subtitle */}
        <motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-block px-4 py-1.5 rounded-full bg-teal-50 border border-teal-200/80 text-teal-700 font-semibold text-xs tracking-wider uppercase mb-5 shadow-2xs">
            ABOUT AUTOFY.AI
          </span>
          
          <h1 className="font-display font-extrabold text-slate-900 leading-tight mb-5" style={{ fontSize: 'clamp(30px, 5.5vw, 62px)' }}>
            We Solve <span className="bg-gradient-to-r from-teal-500 via-indigo-500 to-purple-600 bg-clip-text text-transparent">Business Problems.</span>
          </h1>

          <p className="text-slate-600 text-base md:text-lg leading-relaxed max-w-3xl mx-auto font-normal mb-14">
            Whether you're a small business in India or a growing global brand — we build custom websites, AI automations, and digital tools that actually <span className="text-mark">bring you more customers and save you time</span>.
          </p>
        </motion.div>

        {/* 3 Problem-Solution Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 text-left mb-16">
          {heroProblemCards.map((card, idx) => {
            const Icon = card.icon
            const CornerIcon = card.cornerIcon
            return (
              <motion.div
                key={card.question}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.15 + idx * 0.1 }}
                whileHover={{ y: -10, scale: 1.025, transition: { duration: 0.25, ease: 'easeOut' } }}
                className={`group bg-white/95 backdrop-blur-xl border ${card.borderColor} ${card.shadowGlow} rounded-[24px] shadow-sm transition-all duration-300 relative flex flex-col justify-between overflow-hidden cursor-pointer`}
              >
                {/* Top Accent Gradient Line on Hover */}
                <div className={`h-1.5 w-full bg-gradient-to-r ${card.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                {/* Subtle Background Glow on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${card.gradientLight} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10`} />

                <div className="p-7">
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-12 h-12 rounded-2xl ${card.iconBg} flex items-center justify-center shadow-2xs group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-md transition-all duration-300`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    {CornerIcon ? (
                      <div className="p-2 rounded-xl bg-slate-50 text-slate-400 border border-slate-200/50 group-hover:text-blue-600 group-hover:bg-blue-50 group-hover:rotate-90 group-hover:scale-110 transition-all duration-500">
                        <CornerIcon className="w-5 h-5" />
                      </div>
                    ) : (
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-200 group-hover:bg-teal-400 group-hover:scale-150 transition-all duration-300" />
                    )}
                  </div>

                  <span className={`${card.questionColor} font-semibold text-sm block mb-2 tracking-tight group-hover:translate-x-1 transition-transform duration-300`}>
                    {card.question}
                  </span>

                  <h3 className="font-display font-bold text-slate-900 text-lg leading-snug group-hover:text-slate-950 transition-colors">
                    {card.solution}
                  </h3>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* 4 Stats Cards Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-5">
          {heroStats.map((s, idx) => {
            const Icon = s.icon
            return (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.35 + idx * 0.08 }}
                whileHover={{ y: -8, scale: 1.04, transition: { duration: 0.25, ease: 'easeOut' } }}
                className={`group bg-white/90 backdrop-blur-xl border border-slate-200/80 ${s.hoverBorder} rounded-[20px] sm:rounded-[22px] p-4 sm:p-6 text-center shadow-xs hover:shadow-xl transition-all duration-300 cursor-pointer`}
              >
                <div className={`w-12 h-12 rounded-2xl ${s.bg} flex items-center justify-center mx-auto mb-3 shadow-2xs group-hover:scale-115 group-hover:-translate-y-1 transition-all duration-300`}>
                  <Icon className={`w-5.5 h-5.5 ${s.color}`} />
                </div>
                <div className={`font-display font-extrabold text-3xl ${s.color} mb-1 tracking-tight group-hover:scale-108 transition-transform duration-300`}>
                  <AnimatedCounter value={s.value} />
                </div>
                <div className="text-slate-500 text-xs font-medium group-hover:text-slate-700 transition-colors">{s.label}</div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function WhyChooseUs() {
  return (
    <section className="py-24 bg-transparent relative overflow-hidden">
      {/* Background Glow Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-teal-50/40 via-indigo-50/40 to-violet-50/30 blur-3xl rounded-full pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full bg-teal-50 border border-teal-200/80 text-teal-700 font-semibold text-xs tracking-wider uppercase mb-3 shadow-2xs"
          >
            OUR ADVANTAGES
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display font-extrabold text-3xl md:text-5xl text-slate-900 leading-tight"
          >
            Why <span className="gradient-text">Choose Us</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-600 mt-3 text-base max-w-xl mx-auto font-normal"
          >
            Four core pillars that set us apart and make us your <span className="text-mark">dedicated long-term technology partner</span>.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {advantages.map((item, idx) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -10, scale: 1.025, transition: { duration: 0.25, ease: 'easeOut' } }}
                className={`group bg-white/95 backdrop-blur-xl border border-slate-200/80 ${item.hoverBorder} rounded-[24px] shadow-sm hover:shadow-2xl transition-all duration-300 relative flex flex-col justify-between overflow-hidden cursor-pointer`}
              >
                {/* Top Accent Gradient Line on Hover */}
                <div className={`h-1.5 w-full bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                <div className="p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className={`w-12 h-12 rounded-2xl ${item.iconBg} flex items-center justify-center shadow-md shadow-teal-500/10 group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-lg transition-all duration-300`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200/60 group-hover:bg-teal-50 group-hover:text-teal-700 group-hover:border-teal-200 transition-all">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-base text-slate-900 mb-2.5 group-hover:text-slate-950 transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-slate-500 text-xs leading-relaxed font-light">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function TeamSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const carouselRef = useRef(null)
  const [containerWidth, setContainerWidth] = useState(1120)

  const count = teamMembers.length

  useEffect(() => {
    const el = carouselRef.current
    if (!el) return
    const updateWidth = () => setContainerWidth(el.clientWidth || 1120)
    updateWidth()
    const observer = new ResizeObserver(updateWidth)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count)
    }, 3000)
    return () => clearInterval(timer)
  }, [isPaused, count])

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % count)
  }

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + count) % count)
  }

  const isMobile = containerWidth < 640
  const isTablet = containerWidth >= 640 && containerWidth < 980

  const centerW = isMobile
    ? Math.max(260, Math.min(360, containerWidth - 12))
    : isTablet
      ? Math.min(480, Math.round(containerWidth * 0.56))
      : Math.min(580, Math.round(containerWidth * 0.5))
  const centerH = isMobile ? 410 : isTablet ? 310 : 345

  const innerW = isMobile ? 0 : isTablet ? 132 : 168
  const innerH = isMobile ? 0 : isTablet ? 215 : 265
  const outerW = containerWidth >= 980 ? 102 : 0
  const outerH = containerWidth >= 980 ? 185 : 0

  const gap1 = isTablet ? 14 : 18
  const gap2 = 14
  const xInner = centerW / 2 + gap1 + innerW / 2
  const xOuter = centerW / 2 + gap1 + innerW + gap2 + outerW / 2

  return (
    <section className="pt-14 pb-16 sm:py-20 bg-transparent relative overflow-hidden">
      {/* Huge Decorative Background Watermark Text Floating Upward Above Header */}
      <div className="absolute top-3 sm:-top-2 md:-top-4 left-1/2 -translate-x-1/2 pointer-events-none select-none z-0 w-full text-center overflow-hidden px-2">
        <span className="font-display font-black whitespace-nowrap sm:text-8xl md:text-[140px] bg-gradient-to-b from-purple-700/60 via-purple-600/25 to-transparent bg-clip-text text-transparent tracking-[0.12em] sm:tracking-[0.18em] uppercase block leading-none" style={{ fontSize: 'clamp(36px, 11vw, 140px)' }}>
          OUR TEAM
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header — Autofy colors preserved */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full bg-teal-50 border border-teal-200/80 text-teal-700 font-semibold text-xs tracking-wider uppercase mb-3 shadow-2xs"
          >
            THE PEOPLE BEHIND AUTOFY.AI
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display font-extrabold text-3xl md:text-5xl text-slate-900 leading-tight"
          >
            Meet the <span className="gradient-text">Founders & Leaders</span>
          </motion.h2>
        </div>

        {/* Auto-Scrolling Stepped Team Showcase */}
        <div
          ref={carouselRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative w-full flex items-center justify-center overflow-visible"
          style={{ height: `${centerH + 24}px` }}
        >
          {teamMembers.map((member, idx) => {
            let offset = idx - activeIndex
            if (offset < -Math.floor(count / 2)) offset += count
            if (offset > Math.floor(count / 2)) offset -= count

            const isActive = offset === 0

            let x = 0
            let width = centerW
            let height = centerH
            let opacity = 1
            let zIndex = 30

            if (offset === -1 || offset === 1) {
              x = offset * xInner
              width = innerW || 120
              height = innerH || 200
              opacity = isMobile ? 0 : 0.92
              zIndex = 20
            } else if (offset === -2 || offset === 2) {
              x = offset < 0 ? -xOuter : xOuter
              width = outerW || 90
              height = outerH || 160
              opacity = outerW > 0 ? 0.78 : 0
              zIndex = 10
            } else if (!isActive) {
              x = offset < 0 ? -xOuter - 80 : xOuter + 80
              width = 80
              height = 140
              opacity = 0
              zIndex = 0
            }

            return (
              <motion.div
                key={member.name}
                onClick={() => setActiveIndex(idx)}
                initial={false}
                animate={{
                  x,
                  width,
                  height,
                  opacity,
                  zIndex,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 240,
                  damping: 26,
                  mass: 0.9,
                }}
                className={`group absolute rounded-3xl overflow-hidden bg-white ${
                  isActive
                    ? 'border border-slate-200/90 shadow-[0_24px_60px_rgba(15,23,42,0.14)] ring-1 ring-indigo-100/70 cursor-default'
                    : 'border-4 border-white shadow-[0_12px_30px_rgba(15,23,42,0.10)] ring-1 ring-slate-200/70 hover:ring-indigo-300 hover:shadow-[0_18px_38px_rgba(79,70,229,0.18)] cursor-pointer transition-shadow duration-300'
                }`}
                style={{
                  pointerEvents: opacity === 0 ? 'none' : 'auto',
                }}
              >
                {isActive ? (
                  <div className={`w-full h-full flex ${isMobile ? 'flex-col-reverse' : 'flex-row'}`}>
                    {/* Compact Left Info Column */}
                    <div
                      className={`${
                        isMobile ? 'w-full p-5 flex-1' : 'w-[48%] p-6 md:p-7 h-full'
                      } flex flex-col justify-between bg-white text-left`}
                    >
                      <div>
                        <h3 className="font-display font-bold text-xl md:text-[26px] text-slate-900 leading-tight mb-1">
                          {member.name}
                        </h3>
                        <p className="text-slate-500 italic text-xs md:text-sm font-medium leading-snug">
                          {member.role}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 pt-3">
                        <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-teal-50 text-teal-700 border border-teal-200/70 whitespace-nowrap">
                          Autofy AI
                        </span>
                        {member.skills?.[0] && (
                          <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-slate-50 text-slate-600 border border-slate-200/80 whitespace-nowrap">
                            {member.skills[0]}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Right Portrait Column */}
                    <div
                      className={`${
                        isMobile ? 'w-full h-52' : 'w-[52%] h-full'
                      } relative overflow-hidden bg-slate-100`}
                    >
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover"
                        style={{
                          objectPosition: member.objectPosition || 'center top',
                          transform: member.scale ? `scale(${member.scale})` : undefined,
                          transformOrigin: member.transformOrigin || 'center center',
                        }}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-full relative overflow-hidden bg-slate-100 rounded-2xl">
                    <div className="w-full h-full transition-transform duration-500 group-hover:scale-105">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover"
                        style={{
                          objectPosition: member.objectPosition || 'center top',
                          transform: member.scale ? `scale(${member.scale})` : undefined,
                          transformOrigin: member.transformOrigin || 'center center',
                        }}
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/35 via-transparent to-transparent opacity-60 group-hover:opacity-25 transition-opacity duration-300 pointer-events-none" />
                  </div>
                )}
              </motion.div>
            )
          })}
        </div>

        {/* Attractive Frosted Navigation Dock */}
        <div className="flex justify-center mt-5">
          <div className="inline-flex items-center gap-3 px-2.5 py-2 rounded-full bg-white/90 backdrop-blur-md border border-slate-200/90 shadow-[0_10px_30px_rgba(79,70,229,0.10)]">
            <button
              onClick={prevSlide}
              aria-label="Previous Team Member"
              className="w-9 h-9 rounded-full bg-gradient-to-br from-teal-50 to-indigo-50 border border-indigo-200/80 text-indigo-700 hover:from-teal-500 hover:to-indigo-600 hover:text-white hover:border-transparent hover:shadow-md hover:shadow-indigo-500/25 hover:scale-105 active:scale-95 flex items-center justify-center transition-all duration-250 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1.5 px-1">
              {teamMembers.map((member, idx) => (
                <button
                  key={member.name}
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View ${member.name}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeIndex
                      ? 'w-8 bg-gradient-to-r from-teal-500 via-indigo-500 to-purple-500 shadow-xs'
                      : 'w-2 bg-slate-200 hover:bg-indigo-300'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              aria-label="Next Team Member"
              className="w-9 h-9 rounded-full bg-gradient-to-br from-teal-50 to-indigo-50 border border-indigo-200/80 text-indigo-700 hover:from-teal-500 hover:to-indigo-600 hover:text-white hover:border-transparent hover:shadow-md hover:shadow-indigo-500/25 hover:scale-105 active:scale-95 flex items-center justify-center transition-all duration-250 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

function AboutCTA() {
  return (
    <section className="py-24 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)', backgroundSize: '32px 32px' }} />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] rounded-full bg-teal-600/20 blur-[80px] pointer-events-none" />
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <h2 className="font-display font-bold text-4xl text-white mb-4">Want to Work With Us?</h2>
          <p className="text-slate-400 text-base mb-8">We're selective about the projects we take on — because we're committed to doing them exceptionally well.</p>
          <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
            Start a Conversation <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default function About() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} className="relative overflow-x-clip">
      <AboutHero />
      <WhyChooseUs />
      <TeamSection />
    </motion.div>
  )
}
