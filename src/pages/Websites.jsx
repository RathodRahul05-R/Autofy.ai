import { useState, useRef, useEffect, forwardRef } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ExternalLink, ArrowRight, Sparkles, Star, Plus, Rocket, MessageSquare, Layers, Building2, Newspaper } from 'lucide-react'

const MAX_PROJECT_VIDEO_SECONDS = 20

const projects = [
  {
    id: 1,
    title: 'Missamma — Luxury Saree House',
    category: 'E-Commerce',
    description: 'Traditional silk & bridal saree e-commerce platform featuring interactive lookbooks, curated collections, and seamless online shopping.',
    metrics: 'Bridal & Silk Store',
    video: '/website demo vidoe/missamma.mp4',
    previewTime: 4.5,
    url: 'https://missamma-saree-website.vercel.app/',
  },
  {
    id: 2,
    title: 'BKP Homes — Furniture Studio',
    category: 'E-Commerce',
    description: 'Handcrafted sofas and chairs showcase featuring interactive anatomy breakdowns, workshop storytelling, and custom furniture catalogs.',
    metrics: 'Handcrafted Furniture',
    video: '/website demo vidoe/bkp homies.mp4',
    previewTime: 3.5,
    url: 'https://bkp-homes-furniture-eight.vercel.app/',
  },
  {
    id: 3,
    title: 'Kirpa Properties — Dubai Real Estate',
    category: 'Websites',
    description: 'Curated luxury waterfront and skyline property advisory platform with milestone tracking, project insights, and 3D tour experiences.',
    metrics: 'Dubai Real Estate',
    video: '/website demo vidoe/kirpa.mp4',
    previewTime: 3.0,
    url: 'https://kirpa-properties-beryl.vercel.app/',
  },
  {
    id: 4,
    title: 'Fasttracks — Car Modification Studio',
    category: 'Websites',
    description: 'High-octane dark automotive studio website with scroll-driven car reveals, exploded spec views, and instant WhatsApp booking.',
    metrics: 'Automotive Studio',
    video: '/website demo vidoe/car.mp4',
    previewTime: 0.5,
    url: 'https://fasttrack-car-website.vercel.app/',
  },
  {
    id: 5,
    title: 'GR STYLES — Modern Streetwear',
    category: 'E-Commerce',
    description: 'A premium fashion e-commerce platform featuring modern Korean streetwear, category filters, and conversion-optimized product pages.',
    metrics: '+180% Sales Growth',
    video: '/website demo vidoe/gr style .mp4',
    previewTime: 0.5,
    url: 'https://grrstyles-main.vercel.app/',
  },
  {
    id: 6,
    title: 'Explore the World — Travel Agency',
    category: 'Websites',
    description: 'Personalized travel discovery portal built with interactive destination showcases, tailored itineraries, and smooth trip inquiries.',
    metrics: 'Travel Portal',
    video: '/website demo vidoe/travel.mp4',
    previewTime: 1.0,
    url: 'https://travel-agency-main-rouge.vercel.app/',
  },
  {
    id: 7,
    title: 'Velocity — Bicycle Showroom',
    category: 'Websites',
    description: 'Interactive performance bicycle showroom featuring mountain, road, and electric bikes with specs comparisons and dealer locator.',
    metrics: 'Interactive Showcase',
    video: '/website demo vidoe/by cycle .mp4',
    previewTime: 2.0,
    url: 'https://bicycle-showroom.vercel.app/',
  },
  {
    id: 8,
    title: 'Cooper Hospital & Medical Center',
    category: 'SaaS Platforms',
    description: 'Comprehensive healthcare platform with specialist directory, health insights, and instant online doctor appointment scheduling.',
    metrics: 'Healthcare Portal',
    video: '/website demo vidoe/cooper .mp4',
    previewTime: 1.0,
    url: 'https://cooper-hospital-h1e7.vercel.app/',
  },
  {
    id: 9,
    title: 'Swarnika Jewellers — Gold & Diamond',
    category: 'E-Commerce',
    description: 'Timeless gold and diamond jewellery atelier displaying handcrafted bridal collections, certified catalogs, and boutique styling.',
    metrics: 'Luxury Gold & Diamond',
    video: '/website demo vidoe/swanika jewellery.mp4',
    previewTime: 1.0,
    url: 'https://swarnika-jewellery.vercel.app/',
  },
  {
    id: 10,
    title: 'Rayudu Gari — Military Hotel',
    category: 'Websites',
    description: 'Interactive spinning thali showcase, pre-order table builder, and authentic Andhra dining experience built for fast reservations.',
    metrics: 'Interactive Dining',
    video: '/website demo vidoe/rayudi biryani .mp4',
    previewTime: 3.5,
    url: 'https://rayudu-gari-website.vercel.app/',
  },
  {
    id: 11,
    title: 'THE HERITAGE TABLE — Royal QR Menu',
    category: 'Websites',
    description: 'Royal Indian QR Menu and dining portal bringing heritage recipes to life with digital ordering and contactless tableside service.',
    metrics: 'Royal Dining QR Menu',
    video: '/website demo vidoe/resturant.mp4',
    previewTime: 1.5,
    url: 'https://flavours1.netlify.app/',
  },
  {
    id: 12,
    title: 'Infranex Technologies',
    category: 'SaaS Platforms',
    description: 'Enterprise IT & technology platform delivering automated cloud solutions, software development, and scalable system architecture services.',
    metrics: 'Enterprise IT',
    video: '/service video clips/saas product.mp4',
    previewTime: 0.6,
    url: 'https://www.infranextech.in/',
  },
  {
    id: 13,
    title: 'CGS Entertainments — Talent & Events Platform',
    category: 'Websites',
    description: 'Competition and talent showcase platform spanning dance, modeling, acting, singing, and photography with live event discovery.',
    metrics: '150+ Events Platform',
    video: '/website demo vidoe/cgs .mp4',
    previewTime: 1.0,
  },
  {
    id: 14,
    title: 'Maheshraj Jewellery — Luxury Pearl Store',
    category: 'E-Commerce',
    description: 'Refined pearl jewellery storefront showcasing curated collections of necklaces, earrings, rings, bracelets, and bridal heirlooms.',
    metrics: 'Luxury Pearl Atelier',
    video: '/website demo vidoe/mahesh pearls.mp4',
    previewTime: 1.0,
  },
  {
    id: 15,
    title: 'Venus Projects — Turnkey Interiors & Real Estate',
    category: 'Websites',
    description: 'Corporate interiors, civil construction, and infrastructure advisory website highlighting turnkey spaces delivered for enterprise clients.',
    metrics: 'Turnkey Interiors',
    video: '/website demo vidoe/venus realstate.mp4',
    previewTime: 1.0,
  },
]

const categories = ['All', 'Websites', 'SaaS Platforms', 'E-Commerce']

const automations = [
  {
    icon: MessageSquare,
    title: 'WhatsApp Chatbot',
    tag: '24/7 Support',
    desc: 'Auto-replies to leads, shares brochures, and books client calls directly inside WhatsApp.',
    accentBg: 'bg-emerald-50 border-emerald-200/80 text-emerald-600',
    pill: 'bg-emerald-50 text-emerald-700 border-emerald-200/70',
    hoverBorder: 'hover:border-emerald-300',
  },
  {
    icon: Layers,
    title: 'Instagram Carousel Auto Poster',
    tag: 'Auto Social',
    desc: 'Designs branded multi-slide carousels and publishes them automatically on schedule.',
    accentBg: 'bg-pink-50 border-pink-200/80 text-pink-600',
    pill: 'bg-pink-50 text-pink-700 border-pink-200/70',
    hoverBorder: 'hover:border-pink-300',
  },
  {
    icon: Building2,
    title: 'Real Estate Price Estimation Bot',
    tag: 'Smart Valuation',
    desc: 'Calculates instant property estimates from area, sq.ft, amenities, and live market data.',
    accentBg: 'bg-indigo-50 border-indigo-200/80 text-indigo-600',
    pill: 'bg-indigo-50 text-indigo-700 border-indigo-200/70',
    hoverBorder: 'hover:border-indigo-300',
  },
  {
    icon: Newspaper,
    title: 'Daily AI Update News',
    tag: 'Daily Digest',
    desc: 'Curates top AI breakthroughs every morning and sends crisp summaries to your team.',
    accentBg: 'bg-teal-50 border-teal-200/80 text-teal-600',
    pill: 'bg-teal-50 text-teal-700 border-teal-200/70',
    hoverBorder: 'hover:border-teal-300',
  },
]

const ProjectVideoCard = forwardRef(function ProjectVideoCard({ project, idx }, ref) {
  const videoRef = useRef(null)
  const cardRef = useRef(null)
  const isVisibleRef = useRef(true)

  const setRefs = (node) => {
    cardRef.current = node
    if (typeof ref === 'function') ref(node)
    else if (ref) ref.current = node
  }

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
      { threshold: 0.05, rootMargin: '150px 0px' }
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
    <motion.div
      ref={setRefs}
      layout
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
      whileHover={{ y: -8, transition: { type: 'spring', stiffness: 320, damping: 24 } }}
      className="group relative bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-[0_22px_50px_rgba(13,148,136,0.16)] hover:border-teal-300 transition-all duration-300 flex flex-col"
    >
      {/* Top Accent Gradient Line on Hover */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-400 via-indigo-500 to-teal-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20" />

      {/* Auto-Playing Video Preview Banner */}
      <div className="relative h-56 overflow-hidden bg-slate-900">
        <video
          ref={videoRef}
          src={encodeURI(project.video)}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onCanPlay={() => {
            if (isVisibleRef.current) safePlay()
          }}
          onTimeUpdate={handleTimeUpdate}
          className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />

        <span className="absolute top-4 left-4 z-10 bg-white/95 backdrop-blur-md border border-slate-200 text-slate-800 text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm">
          {project.category}
        </span>

        <span className="absolute top-4 right-4 z-10 bg-slate-900/90 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1">
          <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
          {project.metrics}
        </span>
      </div>

      {/* Card Content */}
      <div className="p-7 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-display font-bold text-xl text-slate-900 mb-2.5 group-hover:text-teal-600 transition-colors">
            {project.title}
          </h3>
          <p className="text-slate-500 text-sm leading-relaxed mb-6 font-light">
            {project.description}
          </p>
        </div>

        <div>
          <div className="flex items-center justify-between gap-3 pt-2">
            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-50 border border-teal-200 text-teal-700 text-xs font-bold hover:bg-teal-600 hover:text-white hover:border-teal-600 shadow-2xs transition-all duration-300 group/btn"
              >
                <span>View Website</span>
                <ExternalLink className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
              </a>
            ) : (
              <Link
                to="/contact"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-50 border border-teal-200 text-teal-700 text-xs font-bold hover:bg-teal-600 hover:text-white hover:border-teal-600 shadow-2xs transition-all duration-300 group/btn"
              >
                <span>Request Demo</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
              </Link>
            )}

            <Link
              to="/contact"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors group/link"
            >
              <span>Build Similar</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  )
})

const YourBrandCard = forwardRef(function YourBrandCard(_props, ref) {
  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35 }}
      whileHover={{ y: -8, transition: { type: 'spring', stiffness: 320, damping: 24 } }}
      className="group relative rounded-3xl overflow-hidden border-2 border-dashed border-teal-300/80 bg-gradient-to-br from-teal-50/70 via-white to-indigo-50/70 shadow-sm hover:shadow-[0_22px_50px_rgba(13,148,136,0.16)] hover:border-teal-500 transition-all duration-300 flex flex-col justify-between p-6"
    >
      {/* Top Empty Brand Placeholder Box */}
      <div className="relative h-48 rounded-2xl border border-dashed border-slate-300/90 bg-white/85 backdrop-blur-sm flex flex-col items-center justify-center text-center p-5 mb-5 overflow-hidden">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-semibold mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Open Slot
        </span>
        <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-teal-200 text-teal-600 flex items-center justify-center mb-3 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-xs">
          <Plus className="w-6 h-6" />
        </div>
        <span className="font-display font-bold text-lg text-slate-900">
          Your Brand Here
        </span>
      </div>

      {/* Card Copy & Direct Contact Action */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-display font-bold text-xl text-slate-900 mb-2 group-hover:text-teal-700 transition-colors">
            Claim This Spot Next
          </h3>
          <p className="text-slate-500 text-sm leading-relaxed mb-6 font-light">
            Our build slots fill fast — move quickly and let us launch your custom website, SaaS, or AI platform.
          </p>
        </div>

        <div className="pt-2">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 hover:bg-teal-600 text-white text-xs font-bold shadow-sm hover:shadow-md transition-all duration-300 group/cta"
          >
            <Rocket className="w-3.5 h-3.5 transition-transform duration-300 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5" />
            <span>Start a Project</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/cta:translate-x-1" />
          </Link>
        </div>
      </div>
    </motion.div>
  )
})

export default function Websites() {
  const [activeTab, setActiveTab] = useState('All')
  const [showAll, setShowAll] = useState(false)

  const filteredProjects =
    activeTab === 'All' ? projects : projects.filter((p) => p.category === activeTab)

  const displayedProjects = showAll ? filteredProjects : filteredProjects.slice(0, 6)
  const hasMore = filteredProjects.length > 6

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} className="relative">
      {/* Hero Section */}
      <section className="relative pt-28 sm:pt-36 pb-14 sm:pb-20 overflow-hidden bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 bg-teal-50 border border-teal-200 text-teal-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-6">
              <Sparkles className="w-3.5 h-3.5 text-teal-500 animate-pulse" />
              Our Portfolio & Case Studies
            </span>
            <h1 className="font-display font-bold text-slate-900 leading-tight mb-6" style={{ fontSize: 'clamp(30px, 5vw, 64px)' }}>
              Websites & Software <span className="gradient-text">We've Built</span>
            </h1>
            <p className="text-slate-600 text-base md:text-lg leading-relaxed max-w-2xl mx-auto font-normal mb-10">
              Explore our showcase of custom web applications, SaaS platforms, and digital platforms engineered for <span className="text-mark">speed, conversion, and scale</span>.
            </p>
          </motion.div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2.5 max-w-3xl mx-auto mb-14">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveTab(cat)
                  setShowAll(false)
                }}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeTab === cat
                    ? 'bg-slate-900 text-white shadow-md scale-105'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-400 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* 3-Column Projects Grid (6 initially + Your Brand Here) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 text-left">
            {displayedProjects.map((project, idx) => (
              <ProjectVideoCard key={`${activeTab}-${project.id}`} project={project} idx={idx} />
            ))}
            <YourBrandCard key="your-brand-here" />
          </div>

          {/* More Websites Toggle Button */}
          {hasMore && (
            <div className="mt-12 text-center">
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-slate-900 hover:bg-teal-600 text-white font-semibold text-sm shadow-md hover:shadow-xl hover:scale-[1.03] active:scale-[0.98] transition-all duration-300"
              >
                <span>{showAll ? 'Show Less' : 'More Websites'}</span>
                <ArrowRight className={`w-4 h-4 transition-transform duration-300 ${showAll ? '-rotate-90' : ''}`} />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Small AI Automations & Bots Showcase */}
      <section className="py-16 sm:py-20 bg-white/70 border-t border-slate-100 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <span className="inline-flex items-center gap-1.5 text-teal-600 font-semibold text-xs tracking-wider uppercase mb-2.5">
              <Sparkles className="w-3.5 h-3.5" />
              Mini Automations & Bots
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 leading-tight">
              Smart Automations <span className="gradient-text">We Build</span>
            </h2>
            <p className="text-slate-600 mt-3 text-sm sm:text-base font-normal">
              Lightweight bots and daily workflows running quietly in the background to <span className="text-mark">save hours every week</span>.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {automations.map((bot, idx) => {
              const Icon = bot.icon
              return (
                <motion.div
                  key={bot.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  whileHover={{ y: -6, transition: { type: 'spring', stiffness: 320, damping: 24 } }}
                  className={`group bg-white rounded-2xl border border-slate-200/80 ${bot.hoverBorder} p-5 shadow-2xs hover:shadow-[0_16px_36px_rgba(13,148,136,0.12)] transition-all duration-300 flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 ${bot.accentBg}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className={`inline-flex items-center gap-1.5 text-[10px] font-semibold px-2.5 py-1 rounded-full border ${bot.pill}`}>
                        <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                        {bot.tag}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-base text-slate-900 mb-1.5 group-hover:text-teal-700 transition-colors leading-snug">
                      {bot.title}
                    </h3>
                    <p className="text-slate-500 text-xs leading-relaxed font-light mb-4">
                      {bot.desc}
                    </p>
                  </div>

                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-teal-600 hover:text-teal-700 transition-colors group/link pt-2 border-t border-slate-100"
                  >
                    <span>Get This Automation</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" />
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)', backgroundSize: '32px 32px' }} />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <span className="text-teal-400 font-semibold text-xs tracking-wider uppercase mb-3 block">Custom Built For You</span>
          <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">
            Need a Premium Website or Custom SaaS Platform?
          </h2>
          <p className="text-slate-400 text-base mb-8 max-w-2xl mx-auto font-light">
            We build modern digital platforms tailored to your business goals. Book a free consultation call to discuss your scope.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-slate-900 font-semibold text-base hover:bg-slate-100 shadow-lg hover:scale-105 transition-all"
          >
            <span>Start Your Project</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </motion.div>
  )
}
