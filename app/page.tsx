import Image from "next/image"
import Link from "next/link"
import WebsiteBanner from "@/website-banner"
import MobileMenuButton from "@/components/mobile-menu-button"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Background Image */}
      <div className="fixed inset-0 z-0">
        <Image src="/images/background.jpg" alt="Colorful artistic background" fill priority className="object-cover" />
      </div>

      {/* Fixed Navigation at Top */}
      <header className="fixed top-0 left-0 right-0 z-20 bg-black/70 backdrop-blur-sm">
        <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full border border-white flex items-center justify-center text-white mr-4">
              <span className="font-semibold">EK</span>
            </div>
          </div>
          <div className="hidden md:flex space-x-6 text-white">
            <Link href="/" className="hover:text-gray-300 transition-colors">
              HOME
            </Link>
            <Link href="/coming-soon" className="hover:text-gray-300 transition-colors">
              ABOUT
            </Link>
            <Link href="/coming-soon" className="hover:text-gray-300 transition-colors">
              LANDSCAPES
            </Link>
            <Link href="/coming-soon" className="hover:text-gray-300 transition-colors">
              ANIMALS
            </Link>
            <Link href="/coming-soon" className="hover:text-gray-300 transition-colors">
              BIRDS
            </Link>
            <Link href="/coming-soon" className="hover:text-gray-300 transition-colors">
              FLORA & FAUNA
            </Link>
            <Link href="/coming-soon" className="hover:text-gray-300 transition-colors">
              PEOPLE
            </Link>
            <Link href="/coming-soon" className="hover:text-gray-300 transition-colors">
              More
            </Link>
          </div>
          <MobileMenuButton />
        </nav>
      </header>

      {/* Main Content - Added semi-transparent black background */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center text-center text-white px-4 py-12 pt-24 pb-24">
        <div className="max-w-3xl mx-auto bg-black/50 p-8 rounded-lg">
          <h1 className="text-5xl md:text-7xl font-bold mb-8 text-shadow-lg">
            WELCOME TO
            <br />
            PLATTSY-ART
          </h1>
          <p className="text-lg md:text-xl mb-12">
            Explore the captivating artworks by Welland Valley Arts Society artist Plattsy and immerse yourself in a
            world of colour, creativity, and imagination.
          </p>
          <div className="mb-8">
            <p className="text-lg md:text-xl mb-4">TO PURCHASE OR ENQUIRE ABOUT ANY OF THE ARTWORK PLEASE EMAIL</p>
            <a href="mailto:billplatts@me.com" className="text-xl md:text-2xl font-semibold hover:underline">
              billplatts@me.com
            </a>
          </div>
        </div>
      </main>

      {/* Banner at the bottom of the page */}
      <WebsiteBanner />
    </div>
  )
}
