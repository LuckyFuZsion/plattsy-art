"use client"

import { useState } from "react"
import MobileMenuOverlay from "./mobile-menu-overlay"

export default function MobileMenuButton() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="md:hidden">
      <button className="text-white" onClick={() => setIsOpen(true)}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {/* Render the menu overlay conditionally */}
      {isOpen && <MobileMenuOverlay onClose={() => setIsOpen(false)} />}
    </div>
  )
}
