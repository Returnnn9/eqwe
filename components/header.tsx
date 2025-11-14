"use client"

import { Menu, Search, Lock, X, ChevronDown } from "lucide-react"
import { useState, useEffect, useRef } from "react"
import OLBLogo from "./olb-logo"

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [hideHeader, setHideHeader] = useState(false)
  const scrollY = useRef(0)
  const scrollTimeout = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY

      // Show/hide based on direction
      if (currentY > 100 && currentY > scrollY.current) {
        // Down scroll after threshold
        setHideHeader(true)
      } else {
        // Up scroll or above threshold
        setHideHeader(false)
      }

      setIsScrolled(currentY > 100)
      scrollY.current = currentY

      // clear any previous timeouts, then show after short delay to prevent flickering
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current)
      if (currentY <= 100) {
        setHideHeader(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const menuItems = [
    "Onlinebanking",
    "Digitale Filiale",
    "Konten und Karten",
    "Anlagen",
    "Finanzieren",
    "Versichern",
    "Immobilien",
  ]

  return (
    <>
      {/* Desktop Header */}
      <header
        className="hidden md:block bg-white sticky top-0 z-40 border-b border-gray-200 transition-transform duration-300"
        style={{
          transform: hideHeader ? "translateY(-100%)" : "translateY(0)",
        }}
      >
        {/* Top Navigation Bar */}
        <div className="bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-6 py-3">
            <div className="flex items-center justify-end gap-8 text-sm">
              <button className="flex items-center gap-1 text-gray-700 hover:text-green-700 transition font-bold" title="Suche">
                <Search className="w-4 h-4" />
                <span>Suche</span>
              </button>
              <a href="#" className="text-gray-700 hover:text-green-700 transition font-bold">
                FAQs
              </a>
              <a href="#" className="text-gray-700 hover:text-green-700 transition font-bold">
                Services & Aufträge
              </a>
              <a href="#" className="text-gray-700 hover:text-green-700 transition font-bold">
                Die OLB
              </a>
              <button className="bg-lime-400 text-gray-900 px-6 py-2 rounded-full font-bold hover:bg-lime-500 transition flex items-center gap-2 text-sm" title="Login">
                <Lock className="w-4 h-4" />
                Login
              </button>
            </div>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <div className="bg-white">
          <div className="max-w-7xl mx-auto px-6 py-5">
            <div className="flex items-start gap-16">
              {/* Left: Logo */}
              <div className="flex items-center gap-0 shrink-0 pt-0.5">
                <OLBLogo />
              </div>

              {/* Center: Privatkunden (positioned higher) */}
              <div className="flex flex-col gap-4 flex-1">
                <button className="text-green-700 font-bold hover:text-green-800 transition pb-2 border-b-2 border-green-700 flex items-center gap-1 w-fit text-sm">
                  <span>Privatkunden</span>
                  <ChevronDown className="w-4 h-4" />
                </button>

                {/* Navigation Items */}
                <nav className="flex items-center gap-10 text-sm -mt-1">
                  <a href="#" className="text-gray-800 hover:text-green-700 transition font-bold">
                    Onlinebanking
                  </a>
                  <a href="#" className="text-gray-800 hover:text-green-700 transition font-bold">
                    Digitale Filiale
                  </a>
                  <a href="#" className="text-gray-800 hover:text-green-700 transition font-bold">
                    Konten und Karten
                  </a>
                  <a href="#" className="text-gray-800 hover:text-green-700 transition font-bold">
                    Anlagen
                  </a>
                  <a href="#" className="text-gray-800 hover:text-green-700 transition font-bold">
                    Finanzieren
                  </a>
                  <a href="#" className="text-gray-800 hover:text-green-700 transition font-bold">
                    Versichern
                  </a>
                  <a href="#" className="text-gray-800 hover:text-green-700 transition font-bold">
                    Immobilien
                  </a>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Fixed Mini Header for when scrolled */}
      <header
        className={`hidden md:block fixed top-0 left-0 right-0 bg-white z-50 border-b border-gray-200 shadow-sm transition-transform duration-300`}
        style={{
          transform: (!isScrolled || !hideHeader) ? "translateY(-100%)" : "translateY(0)",
          pointerEvents: (!isScrolled || !hideHeader) ? "none" : "auto",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          {/* Left: Logo and Hamburger */}
          <div className="flex items-center gap-6">
            <OLBLogo />
            <button className="p-1.5 hover:bg-gray-100 rounded-lg transition" title="Menü">
              <Menu className="w-5 h-5 text-gray-700" />
            </button>
            <span className="text-gray-800 font-bold text-sm tracking-wide">ONLINEBANKING</span>
          </div>

          {/* Right: Search and Login */}
          <div className="flex items-center gap-4">
            <button className="p-1.5 hover:bg-gray-100 rounded-lg transition" title="Suche">
              <Search className="w-5 h-5 text-gray-700" />
            </button>
            <button className="bg-lime-400 text-gray-900 px-8 py-2.5 rounded-full font-bold hover:bg-lime-500 transition flex items-center gap-2 text-base" title="Login">
              <Lock className="w-5 h-5" />
              Login
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Header */}
      <header className="md:hidden bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <OLBLogo />
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition" title="Suche">
              <Search className="w-5 h-5 text-gray-700" />
            </button>
            <button className="p-2 bg-lime-400 text-gray-900 rounded-full font-bold hover:bg-lime-500 transition" title="Login">
              <Lock className="w-4 h-4" />
            </button>
            <button onClick={() => setMenuOpen(!menuOpen)} className="p-2 hover:bg-gray-100 rounded-lg transition" title="Menü">
              {menuOpen ? <X className="w-5 h-5 text-gray-700" /> : <Menu className="w-5 h-5 text-gray-700" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <nav className="bg-white border-t border-gray-200 px-4 py-4 space-y-0">
            <div className="pb-3 mb-2 border-b-2 border-green-700">
              <button
                className="font-bold text-green-700 text-sm flex items-center gap-1 w-full justify-between"
                style={{ color: "#008858" }}
                title="Privatkunden"
              >
                <span>Privatkunden</span>
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            {menuItems.map((item) => (
              <a
                key={item}
                href="#"
                className="block py-2.5 px-0 text-gray-800 hover:text-green-700 transition font-bold text-sm flex items-center justify-between group"
              >
                <span>{item}</span>
                <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-green-700 transition rotate-90" />
              </a>
            ))}
          </nav>
        )}
      </header>
    </>
  )
}
