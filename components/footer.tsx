"use client"
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6"

export default function Footer() {
  return (
    <footer
      className="w-full mt-12 border-t"
      style={{
        backgroundColor: "#002D1D",
        borderColor: "#005F3D",
      }}
    >
      <div className="max-w-7xl mx-auto w-full px-4 md:px-8 pt-8 pb-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 md:gap-16 mb-10">
          {/* Left part */}
          <div className="flex flex-col md:flex-row gap-8 md:gap-16 flex-1">
            <div>
              <h4
                className="font-bold text-sm uppercase mb-4 tracking-widest"
                style={{ color: "#00FF9A" }}
              >
                Die OLB
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="#"
                    className="hover:underline transition"
                    style={{
                      color: "#FFFFFF",
                    }}
                    onMouseOver={e => (e.currentTarget.style.color = "#00FF9A")}
                    onMouseOut={e => (e.currentTarget.style.color = "#FFFFFF")}
                  >
                    Über uns
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:underline transition"
                    style={{
                      color: "#FFFFFF",
                    }}
                    onMouseOver={e => (e.currentTarget.style.color = "#00FF9A")}
                    onMouseOut={e => (e.currentTarget.style.color = "#FFFFFF")}
                  >
                    Karriere
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:underline transition"
                    style={{
                      color: "#FFFFFF",
                    }}
                    onMouseOver={e => (e.currentTarget.style.color = "#00FF9A")}
                    onMouseOut={e => (e.currentTarget.style.color = "#FFFFFF")}
                  >
                    Medien
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:underline transition"
                    style={{
                      color: "#FFFFFF",
                    }}
                    onMouseOver={e => (e.currentTarget.style.color = "#00FF9A")}
                    onMouseOut={e => (e.currentTarget.style.color = "#FFFFFF")}
                  >
                    Investor Relations
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4
                className="font-bold text-sm uppercase mb-4 tracking-widest"
                style={{ color: "#00FF9A" }}
              >
                Services
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="#"
                    className="hover:underline transition"
                    style={{
                      color: "#FFFFFF",
                    }}
                    onMouseOver={e => (e.currentTarget.style.color = "#00FF9A")}
                    onMouseOut={e => (e.currentTarget.style.color = "#FFFFFF")}
                  >
                    Services & Aufträge
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:underline transition"
                    style={{
                      color: "#FFFFFF",
                    }}
                    onMouseOver={e => (e.currentTarget.style.color = "#00FF9A")}
                    onMouseOut={e => (e.currentTarget.style.color = "#FFFFFF")}
                  >
                    FAQ
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:underline transition"
                    style={{
                      color: "#FFFFFF",
                    }}
                    onMouseOver={e => (e.currentTarget.style.color = "#00FF9A")}
                    onMouseOut={e => (e.currentTarget.style.color = "#FFFFFF")}
                  >
                    Kontakt
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:underline transition"
                    style={{
                      color: "#FFFFFF",
                    }}
                    onMouseOver={e => (e.currentTarget.style.color = "#00FF9A")}
                    onMouseOut={e => (e.currentTarget.style.color = "#FFFFFF")}
                  >
                    Ratgeber
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:underline transition"
                    style={{
                      color: "#FFFFFF",
                    }}
                    onMouseOver={e => (e.currentTarget.style.color = "#00FF9A")}
                    onMouseOut={e => (e.currentTarget.style.color = "#FFFFFF")}
                  >
                    Glossar
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4
                className="font-bold text-sm uppercase mb-4 tracking-widest"
                style={{ color: "#00FF9A" }}
              >
                Onlinebanking
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="#"
                    className="hover:underline transition"
                    style={{
                      color: "#FFFFFF",
                    }}
                    onMouseOver={e => (e.currentTarget.style.color = "#00FF9A")}
                    onMouseOut={e => (e.currentTarget.style.color = "#FFFFFF")}
                  >
                    Banking im Web
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:underline transition"
                    style={{
                      color: "#FFFFFF",
                    }}
                    onMouseOver={e => (e.currentTarget.style.color = "#00FF9A")}
                    onMouseOut={e => (e.currentTarget.style.color = "#FFFFFF")}
                  >
                    Banking per App
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:underline transition"
                    style={{
                      color: "#FFFFFF",
                    }}
                    onMouseOver={e => (e.currentTarget.style.color = "#00FF9A")}
                    onMouseOut={e => (e.currentTarget.style.color = "#FFFFFF")}
                  >
                    Hilfebereich
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:underline transition"
                    style={{
                      color: "#FFFFFF",
                    }}
                    onMouseOver={e => (e.currentTarget.style.color = "#00FF9A")}
                    onMouseOut={e => (e.currentTarget.style.color = "#FFFFFF")}
                  >
                    Sicherheit
                  </a>
                </li>
              </ul>
            </div>
          </div>
          {/* Right part - Social media and BIC */}
          <div className="flex flex-col items-end gap-5 min-w-[180px]">
            <div className="flex gap-4 mb-2">
              <a
                href="#"
                aria-label="Facebook"
                style={{ color: "#00FF9A", transition: "color 0.2s" }}
                onMouseOver={e => (e.currentTarget.style.color = "#00FF9A")}
                onMouseOut={e => (e.currentTarget.style.color = "#00FF9A")}
              >
                <FaFacebookF size={22} />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                style={{ color: "#00FF9A", transition: "color 0.2s" }}
                onMouseOver={e => (e.currentTarget.style.color = "#00FF9A")}
                onMouseOut={e => (e.currentTarget.style.color = "#00FF9A")}
              >
                <FaInstagram size={22} />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                style={{ color: "#00FF9A", transition: "color 0.2s" }}
                onMouseOver={e => (e.currentTarget.style.color = "#00FF9A")}
                onMouseOut={e => (e.currentTarget.style.color = "#00FF9A")}
              >
                <FaLinkedinIn size={22} />
              </a>
              <a
                href="#"
                aria-label="YouTube"
                style={{ color: "#00FF9A", transition: "color 0.2s" }}
                onMouseOver={e => (e.currentTarget.style.color = "#00FF9A")}
                onMouseOut={e => (e.currentTarget.style.color = "#00FF9A")}
              >
                <FaYoutube size={22} />
              </a>
              <a
                href="#"
                aria-label="X (Twitter)"
                style={{ color: "#00FF9A", transition: "color 0.2s" }}
                onMouseOver={e => (e.currentTarget.style.color = "#00FF9A")}
                onMouseOut={e => (e.currentTarget.style.color = "#00FF9A")}
              >
                <FaXTwitter size={22} />
              </a>
            </div>
            <div
              className="text-xs font-semibold tracking-wider"
              style={{ color: "#FFFFFF" }}
            >
              BIC: OLBODEH2XXX
            </div>
          </div>
        </div>
        <div
          className="pt-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
          style={{ borderTop: "1px solid #005F3D" }}
        >
          <div className="text-xs flex flex-wrap items-center gap-x-3 gap-y-2" style={{ color: "#AAA" }}>
            <span className="inline-flex items-center gap-2">
              <span
                className="rounded px-2 py-0.5 text-[11px] font-bold"
                style={{
                  marginRight: 4,
                  backgroundColor: "#005F3D",
                  color: "#00FF9A",
                }}
              >
                © OLB 2025
              </span>
              <a
                href="#"
                className="hover:underline"
                style={{ color: "#FFFFFF" }}
                onMouseOver={e => (e.currentTarget.style.color = "#00FF9A")}
                onMouseOut={e => (e.currentTarget.style.color = "#FFFFFF")}
              >
                Impressum
              </a>
              <span style={{ color: "#005F3D" }} className="px-2">|</span>
              <a
                href="#"
                className="hover:underline"
                style={{ color: "#FFFFFF" }}
                onMouseOver={e => (e.currentTarget.style.color = "#00FF9A")}
                onMouseOut={e => (e.currentTarget.style.color = "#FFFFFF")}
              >
                Datenschutz
              </a>
              <span style={{ color: "#005F3D" }} className="px-2">|</span>
              <a
                href="#"
                className="hover:underline"
                style={{ color: "#FFFFFF" }}
                onMouseOver={e => (e.currentTarget.style.color = "#00FF9A")}
                onMouseOut={e => (e.currentTarget.style.color = "#FFFFFF")}
              >
                Datenschutzeinstellungen
              </a>
              <span style={{ color: "#005F3D" }} className="px-2">|</span>
              <a
                href="#"
                className="hover:underline"
                style={{ color: "#FFFFFF" }}
                onMouseOver={e => (e.currentTarget.style.color = "#00FF9A")}
                onMouseOut={e => (e.currentTarget.style.color = "#FFFFFF")}
              >
                Rechtliche Hinweise
              </a>
              <span className="text-gray-300 px-2">|</span>
              <a href="#" className="hover:underline hover:text-green-700">
                AGB
              </a>
            </span>
          </div>
          <div className="flex items-center gap-3 mt-2 md:mt-0">
            <a
              href="#"
              className="text-xs text-gray-600 hover:text-green-700 hover:underline"
            >
              Sitemap
            </a>
            <span className="hidden md:inline text-gray-300">|</span>
            <a
              href="#"
              className="text-xs text-gray-600 hover:text-green-700 hover:underline"
            >
              Barrierefreiheit
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
