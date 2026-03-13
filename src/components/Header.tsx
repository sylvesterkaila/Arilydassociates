'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
    { name: 'Blog', href: '/blog' },
  ]

  return (
    <header className="bg-white shadow-lg fixed w-full z-50">
      <div className="container-max-width px-4 md:px-0">
        <div className="flex justify-between items-center py-4 md:py-5">
          {/* Logo */}
          <div className="flex items-center">
            <div>
              <Image
                src="/images/logo.png"
                alt="Arilyd & Associates"
                width={120}
                height={120}
                className="rounded-lg"
                priority
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-secondary-700 hover:text-primary-600 font-medium transition-colors duration-200"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Contact Button */}
          <div className="hidden md:block">
            <Link href="/contact" className="btn-primary">
              Get Consultation
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-secondary-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 px-4 space-y-2 bg-white rounded-b-xl shadow-sm">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block py-3 px-3 text-secondary-700 hover:text-primary-600 font-medium rounded-lg"
                onClick={() => setIsMenuOpen(false)}>

                {item.name}
              </Link>
            ))}
            <Link href="/contact" className="btn-primary mt-4 inline-block">
              Get Consultation
            </Link>
          </div>
        )}
      </div>
    </header>
  )
}
