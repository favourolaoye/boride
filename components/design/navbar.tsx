"use client"

import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight * 0.8 // Approximate hero section height
      setIsScrolled(window.scrollY > heroHeight)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 px-4 py-3 transition-all duration-300 ${
        isScrolled ? "bg-white border-b border-gray-100 shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center">
          <img src="/boride-black.png" alt="RideOn" className="h-10" />
        </div>

        <div className="hidden md:flex items-center gap-8">
          <a
            href="#"
            className={`font-medium transition-colors ${
              isScrolled ? "text-gray-600 hover:text-gray-900" : "text-white hover:text-gray-200"
            }`}
          >
            Safety
          </a>
          <a
            href="#"
            className={`font-medium transition-colors ${
              isScrolled ? "text-gray-600 hover:text-gray-900" : "text-white hover:text-gray-200"
            }`}
          >
            Help
          </a>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            className={`hidden sm:inline-flex transition-all ${
              isScrolled
                ? "bg-transparent border-gray-300 text-gray-700 hover:bg-gray-50"
                : "bg-transparent border-white text-white hover:bg-white hover:text-primary"
            }`}
          >
            Order a Ride
          </Button>
          <Button className="bg-primary hover:bg-primary/90">Become a Driver</Button>
        </div>
      </div>
    </nav>
  )
}
