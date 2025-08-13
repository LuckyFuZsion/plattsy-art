"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { X } from "lucide-react"
import { createPortal } from "react-dom"

interface MobileMenuOverlayProps {
  onClose: () => void
}

export default function MobileMenuOverlay({ onClose }: MobileMenuOverlayProps) {
  const [isAnimatingOut, setIsAnimatingOut] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  // Handle closing animation
  const handleClose = () => {
    setIsAnimatingOut(true)
    setTimeout(() => {
      onClose()
    }, 300) // Match this with the CSS transition duration
  }

  // Prevent background scrolling when menu is open
  useEffect(() => {
    document.body.style.overflow = "hidden"

    // Trigger entrance animation
    setTimeout(() => {
      setIsVisible(true)
    }, 10)

    return () => {
      document.body.style.overflow = "auto"
    }
  }, [])

  // Use createPortal to render the menu at the document body level
  return createPortal(
    <div
      className={`fixed inset-0 bg-white z-[9999] flex flex-col transition-all duration-300 ease-in-out
        ${isVisible ? "opacity-100" : "opacity-0"}
        ${isAnimatingOut ? "translate-x-full" : "translate-x-0"}`}
    >
      {/* Fixed header with close button */}
      <div className="sticky top-0 z-10 flex justify-end p-4 bg-white border-b">
        <button onClick={handleClose} className="text-black hover:text-gray-600 transition-colors">
          <X className="h-8 w-8" />
        </button>
      </div>

      {/* Scrollable menu items container */}
      <div className="flex-1 overflow-y-auto">
        <div className="flex flex-col items-center py-6 space-y-6 text-black text-xl">
          <Link href="/" className="hover:text-purple-700 transition-colors py-2" onClick={handleClose}>
            HOME
          </Link>
          <Link href="/coming-soon" className="hover:text-gray-600 transition-colors py-2" onClick={handleClose}>
            ABOUT
          </Link>
          <Link href="/coming-soon" className="hover:text-gray-600 transition-colors py-2" onClick={handleClose}>
            LANDSCAPES
          </Link>
          <Link href="/coming-soon" className="hover:text-gray-600 transition-colors py-2" onClick={handleClose}>
            ANIMALS
          </Link>
          <Link href="/coming-soon" className="hover:text-gray-600 transition-colors py-2" onClick={handleClose}>
            BIRDS
          </Link>
          <Link href="/coming-soon" className="hover:text-gray-600 transition-colors py-2" onClick={handleClose}>
            FLORA & FAUNA
          </Link>
          <Link href="/coming-soon" className="hover:text-gray-600 transition-colors py-2" onClick={handleClose}>
            PEOPLE
          </Link>
          <Link href="/coming-soon" className="hover:text-gray-600 transition-colors py-2" onClick={handleClose}>
            CONTACT
          </Link>
        </div>
      </div>
    </div>,
    document.body,
  )
}
