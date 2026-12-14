import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowUpRight, Home, Briefcase, Globe, Info, Mail } from 'lucide-react'

const navLinks = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/services', label: 'Services', icon: Briefcase },
  { to: '/websites', label: 'Websites', icon: Globe },
  { to: '/about', label: 'About', icon: Info },
  { to: '/contact', label: 'Contact', icon: Mail },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setMenuOpen(false), [location])

  const activeIndex = Math.max(
    0,
    navLinks.findIndex((item) =>
      item.to === '/' ? location.pathname === '/' : location.pathname.startsWith(item.to)
    )
  )

  return (
    <>
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 pt-3 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pointer-events-none"
    >
      {/* Floating Rounded Navbar Container */}
      <div
        className={`pointer-events-auto transition-all duration-300 rounded-2xl sm:rounded-3xl px-4 sm:px-6 py-2.5 sm:py-3 border flex items-center justify-between ${
          scrolled
            ? 'bg-white/95 backdrop-blur-xl border-slate-200/80 shadow-[0_10px_35px_rgba(15,23,42,0.1)]'
            : 'bg-white/85 backdrop-blur-lg border-slate-200/60 shadow-[0_4px_20px_rgba(15,23,42,0.05)]'
        }`}
      >
        {/* Logo Section */}
        <Link to="/" className="flex items-center gap-2.5 sm:gap-3.5 group min-w-0">
          <img
            src="/image.png"
            alt="Autofy.ai"
            className="h-11 sm:h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105 shrink-0"
          />
          <div className="min-w-0">
            <h1 className="font-display font-extrabold text-lg sm:text-2xl tracking-tight text-slate-900 leading-none mb-0.5 sm:mb-1 truncate">
              AUTOFY AI
            </h1>
            <p className="text-[11px] sm:text-xs text-slate-500 font-medium tracking-wide truncate">
              Web Development Agency
            </p>
          </div>
        </Link>

        {/* Center Desktop Nav Bar - Capsule / Pill Tab Wrapper */}
        <nav className="hidden md:flex items-center bg-slate-100/80 p-1.5 rounded-full border border-slate-200/50 shadow-inner">
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `px-5 py-2 rounded-full font-semibold text-base transition-all duration-300 ${
                  isActive
                    ? 'bg-white text-slate-900 shadow-md border border-slate-100 font-bold scale-[1.02]'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Right CTA Button */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="https://wa.me/919392472134"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 rounded-full font-semibold text-sm text-white transition-all duration-300 bg-slate-900 hover:bg-slate-800 shadow-md hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Let's Talk</span>
            <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center">
              <ArrowUpRight className="w-4 h-4 text-white" />
            </div>
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden w-11 h-11 flex items-center justify-center rounded-2xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto md:hidden mt-2 bg-white/95 backdrop-blur-2xl border border-slate-200 rounded-3xl p-5 shadow-2xl overflow-hidden"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) =>
                    `py-3 px-5 rounded-2xl font-semibold text-base transition-all cursor-pointer ${
                      isActive
                        ? 'bg-teal-50 text-teal-700 font-bold border border-teal-100'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
              <a
                href="https://wa.me/919392472134"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-center justify-between py-3 px-5 rounded-2xl font-semibold text-base text-white bg-slate-900 shadow-md"
              >
                <span>Let's Talk</span>
                <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center">
                  <ArrowUpRight className="w-4 h-4 text-white" />
                </div>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>

    {/* Mobile Floating 5-Page Bottom Navigation Dock */}
    <nav
      aria-label="Mobile Navigation"
      className="md:hidden fixed bottom-3 left-2.5 right-2.5 z-50 flex justify-center pointer-events-none"
    >
      <div className="pointer-events-auto w-full max-w-md rounded-full bg-white/95 backdrop-blur-2xl border border-slate-200/85 shadow-[0_14px_40px_rgba(15,23,42,0.16)] px-2.5 pt-1.5 pb-2">
        <div className="grid grid-cols-5 items-center relative">
          {navLinks.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className="relative flex flex-col items-center justify-center py-1.5 rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/50"
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="mobile-bottom-nav-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute -inset-y-1 inset-x-0.5 rounded-full bg-white border border-blue-200/85 shadow-[0_6px_20px_rgba(37,99,235,0.22)] -z-10"
                    />
                  )}
                  <Icon
                    className={`w-5 h-5 mb-1 transition-transform duration-200 ${
                      isActive ? 'text-blue-600 scale-105' : 'text-slate-600'
                    }`}
                    strokeWidth={1.9}
                  />
                  <span
                    className={`text-[10.5px] leading-none tracking-tight ${
                      isActive ? 'font-bold text-blue-600' : 'font-medium text-slate-600'
                    }`}
                  >
                    {label}
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* Bottom Active Progress Line */}
        <div className="mx-5 mt-1.5 h-[2.5px] bg-slate-200/75 rounded-full relative overflow-hidden">
          <motion.div
            className="absolute top-0 bottom-0 rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-teal-500"
            initial={false}
            animate={{ left: `${activeIndex * 20}%`, width: '20%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
          />
        </div>
      </div>
    </nav>
    </>
  )
}
