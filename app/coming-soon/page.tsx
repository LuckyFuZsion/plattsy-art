import Link from "next/link"

export default function ComingSoonPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white text-black p-4">
      <h1 className="text-4xl md:text-6xl font-bold mb-6">Coming Soon</h1>

      <p className="text-xl mb-8 text-center max-w-md">
        This section of the website is currently under development. Please check back later for updates.
      </p>

      <Link href="/" className="px-6 py-3 bg-black text-white rounded-md hover:bg-gray-800 transition-colors">
        Return to Home
      </Link>
    </div>
  )
}
