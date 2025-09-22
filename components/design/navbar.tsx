"use client"

import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"
import Image from "next/image"

export function Navbar() {
  // const [isScrolled, setIsScrolled] = useState(false)

  // useEffect(() => {
  //   const handleScroll = () => {
  //     const heroHeight = window.innerHeight * 0.8
  //     setIsScrolled(window.scrollY > heroHeight)
  //   }

  //   window.addEventListener("scroll", handleScroll)
  //   return () => window.removeEventListener("scroll", handleScroll)
  // }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white border-b border-gray-100 shadow-sm`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-2">
        {/* Logo */}
        <div className="flex items-center">
          <Image
            src="/boride-logo.png"
            alt="boride"
            width={140}
            height={100}
            className="h-20 w-auto object-fit"
            priority
          />
        </div>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#"
            className="font-medium text-gray-600 hover:text-gray-900 transition-colors"
          >
            Safety
          </a>
          <a
            href="#"
            className="font-medium text-gray-600 hover:text-gray-900 transition-colors"
          >
            Help
          </a>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            className="hidden sm:inline-flex bg-transparent border-gray-300 text-gray-700 hover:bg-gray-50 transition-all"
          >
            Order a Ride
          </Button>
          <Button className="bg-primary hover:bg-primary/90">
            Become a Driver
          </Button>
        </div>
      </div>
    </nav>
  )
}
