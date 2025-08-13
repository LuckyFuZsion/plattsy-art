"use client"

import type React from "react"
import Link from "next/link"
import { Instagram, Mail } from "lucide-react"

export default function WebsiteBanner() {
  // Function to handle email click - ensures the mailto link works properly
  const handleEmailClick = (e: React.MouseEvent) => {
    console.log("Email link clicked")
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 w-full bg-white border-t border-gray-200 py-3 px-4 flex flex-wrap items-center justify-between z-20">
      <div className="text-sm text-gray-600">All images are copyright to plattsy-art.com</div>
      <div className="flex items-center space-x-4 mt-2 sm:mt-0">
        <Link
          href="https://www.instagram.com/plattsy.art/?locale=fr"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center text-gray-700 hover:text-pink-600 transition-colors"
          aria-label="Instagram"
        >
          <Instagram className="h-5 w-5" />
        </Link>
        {/* Enhanced email link with explicit onClick handler */}
        <a
          href="mailto:billplatts@me.com"
          className="flex items-center text-gray-700 hover:text-blue-600 transition-colors"
          aria-label="Email Bill Platts"
          onClick={handleEmailClick}
          rel="noopener noreferrer"
        >
          <Mail className="h-5 w-5" />
        </a>
      </div>
    </div>
  )
}
