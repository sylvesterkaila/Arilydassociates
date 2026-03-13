'use client'

import { useState, useEffect } from 'react'

export default function Stats() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const element = document.getElementById('stats-section')
    if (element) {
      observer.observe(element)
    }

    return () => {
      if (element) {
        observer.unobserve(element)
      }
    }
  }, [])

  const stats = [
    {
      number: 1000,
      suffix: '+',
      label: 'Happy Clients',
      description: 'Satisfied businesses we\'ve served'
    },
    {
      number: 10,
      suffix: '+',
      label: 'Years of Experience',
      description: 'Proven track record in the industry'
    },
    {
      number: 500,
      suffix: '+',
      label: 'Companies Registered',
      description: 'Successful business incorporations'
    },
    {
      number: 98,
      suffix: '%',
      label: 'Success Rate',
      description: 'Client satisfaction and project completion'
    }
  ]

  const Counter = ({ targetNumber, suffix, isVisible }: { targetNumber: number, suffix: string, isVisible: boolean }) => {
    const [count, setCount] = useState(0)

    useEffect(() => {
      if (!isVisible) return

      const duration = 2000 // 2 seconds
      const increment = targetNumber / (duration / 16) // 60fps
      let current = 0

      const timer = setInterval(() => {
        current += increment
        if (current >= targetNumber) {
          setCount(targetNumber)
          clearInterval(timer)
        } else {
          setCount(Math.floor(current))
        }
      }, 16)

      return () => clearInterval(timer)
    }, [targetNumber, isVisible])

    return (
      <span className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white">
        {count.toLocaleString()}{suffix}
      </span>
    )
  }

  return (
    <section 
      id="stats-section"
      className="relative py-12 lg:py-16 overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.85), rgba(37, 99, 235, 0.85)), url('/images/herobg.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Background Pattern Overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container-max-width relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Our Track Record
          </h2>
          <p className="text-lg sm:text-xl text-blue-100 max-w-2xl mx-auto">
            Numbers that speak for our commitment to excellence and client satisfaction
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="mb-4">
                <Counter 
                  targetNumber={stat.number} 
                  suffix={stat.suffix}
                  isVisible={isVisible}
                />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 group-hover:text-blue-200 transition-colors duration-300">
                {stat.label}
              </h3>
              <p className="text-blue-100 text-sm sm:text-base leading-relaxed">
                {stat.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-lg text-blue-100 mb-6">
            Ready to become our next success story?
          </p>
          <a 
            href="#contact" 
            className="inline-flex items-center px-8 py-3 bg-white text-primary-600 font-semibold rounded-lg hover:bg-blue-50 transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Start Your Journey
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
