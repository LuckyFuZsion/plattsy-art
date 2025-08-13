"use client"

import { useState } from "react"
import Link from "next/link"
import { X } from "lucide-react"

export default function MobileMenu() {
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

      {isOpen && (
        <div className="fixed inset-0 z-50 bg-white">
          {/* Full screen white background */}
          <div className="h-full w-full flex flex-col">
            {/* Close button at the top right */}
            <div className="flex justify-end p-4">
              <button onClick={() => setIsOpen(false)} className="text-black hover:text-gray-600 transition-colors">
                <X className="h-8 w-8" />
              </button>
            </div>

            {/* Menu items with proper spacing */}
            <div className="flex flex-col items-center justify-start mt-8 space-y-10 text-black text-2xl">
              <Link href="/" className="hover:text-purple-700 transition-colors" onClick={() => setIsOpen(false)}>
                HOME
              </Link>
              <Link href="/about" className="hover:text-gray-600 transition-colors" onClick={() => setIsOpen(false)}>
                ABOUT
              </Link>
              <Link
                href="/landscapes"
                className="hover:text-gray-600 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                LANDSCAPES
              </Link>
              <Link href="/animals" className="hover:text-gray-600 transition-colors" onClick={() => setIsOpen(false)}>
                ANIMALS
              </Link>
              <Link href="/birds" className="hover:text-gray-600 transition-colors" onClick={() => setIsOpen(false)}>
                BIRDS
              </Link>
              <Link
                href="/flora-fauna"
                className="hover:text-gray-600 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                FLORA & FAUNA
              </Link>
              <Link href="/people" className="hover:text-gray-600 transition-colors" onClick={() => setIsOpen(false)}>
                PEOPLE
              </Link>
              <Link href="/contact" className="hover:text-gray-600 transition-colors" onClick={() => setIsOpen(false)}>
                CONTACT
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
