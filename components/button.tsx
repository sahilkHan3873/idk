"use client"

import React, { useRef } from "react"
import { motion, useMotionValue, useSpring } from "motion/react"

function Button() {
  const buttonRef = useRef<HTMLDivElement | null>(null)

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  // smooth magnetic motion
  const smoothX = useSpring(x, {
    stiffness: 150,
    damping: 15,
  })

  const smoothY = useSpring(y, {
    stiffness: 150,
    damping: 15,
  })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const button = buttonRef.current

    if (!button) return

    const rect = button.getBoundingClientRect()

    const moveX = e.clientX - rect.left - rect.width / 2
    const moveY = e.clientY - rect.top - rect.height / 2

    x.set(moveX * 0.25)
    y.set(moveY * 0.25)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <motion.div
        ref={buttonRef}
        style={{
          x: smoothX,
          y: smoothY,
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="border m-2 px-6 py-4 rounded-2xl cursor-pointer hover:bg-[#D9D4CF]"
      >
        <button className="pointer-events-none font-medium">
          Click Me
        </button>
      </motion.div>
    </div>
  )
}

export default Button