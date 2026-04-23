'use client'

import Image from 'next/image'
import { useState, useEffect } from 'react'

const banners = [
  { src: '/banner-1.png', alt: 'Get ATS Score in Real Time' },
  { src: '/banner-2.png', alt: 'Track Applications Across 40+ Job Boards' },
  { src: '/banner-3.png', alt: 'Scored Like a Real ATS' },
  { src: '/banner-4.png', alt: 'Built on How Recruiters Actually Read' },
  { src: '/banner-5.png', alt: 'Stop Applying in the Dark' },
]

export default function BannerSlider() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="relative w-full overflow-hidden rounded-2xl shadow-2xl">
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {banners.map((b) => (
          <div key={b.src} className="w-full flex-shrink-0">
            <Image src={b.src} alt={b.alt} width={1280} height={640} className="w-full object-cover" priority />
          </div>
        ))}
      </div>

      {/* Dots */}
      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
        {banners.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full transition-all ${i === current ? 'bg-[#1a2e6e] w-5' : 'bg-[#1a2e6e]/30'}`}
          />
        ))}
      </div>
    </div>
  )
}
