'use client'

import React, { useState, useEffect } from 'react'
import { Moon, Sun } from 'lucide-react'

export default function PortfolioHero() {
  const [darkMode, setDarkMode] = useState(false)
  const [text, setText] = useState('')
  const [index, setIndex] = useState(0)
  const [subIndex, setSubIndex] = useState(0)
  const [blink, setBlink] = useState(true)
  const [reverse, setReverse] = useState(false)

  const roles = [
    'Frontend Developer',
    'Next.js Specialist',
    'UI/UX Enthusiast',
  ]

  // Typing animation
  useEffect(() => {
    if (index === roles.length) return

    if (
      subIndex === roles[index].length + 1 &&
      !reverse
    ) {
      setReverse(true)
      return
    }

    if (subIndex === 0 && reverse) {
      setReverse(false)
      setIndex((prev) => (prev + 1) % roles.length)
      return
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1))
    }, reverse ? 50 : 150)

    return () => clearTimeout(timeout)
  }, [subIndex, index, reverse])

  // Cursor blinking
  useEffect(() => {
    const timeout2 = setTimeout(() => {
      setBlink((prev) => !prev)
    }, 500)
    return () => clearTimeout(timeout2)
  }, [blink])

  return (
    <div className={darkMode ? 'dark' : ''}>
      <main className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-gray-900 transition-colors duration-500">
        {/* Toggle Button */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="absolute top-6 right-6 p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:scale-110 transition"
        >
          {darkMode ? (
            <Sun className="w-5 h-5 text-yellow-400" />
          ) : (
            <Moon className="w-5 h-5 text-gray-800" />
          )}
        </button>

        {/* Hero Section */}
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 dark:text-white">
          Hi, I’m <span className="text-indigo-600">Areeba Yaqoob</span>
        </h1>
        <h2 className="mt-4 text-2xl md:text-3xl font-medium text-gray-700 dark:text-gray-300 h-10">
          {`${roles[index].substring(0, subIndex)}${blink ? '|' : ' '}`}
        </h2>
        <p className="mt-6 max-w-xl text-center text-gray-600 dark:text-gray-400">
          Passionate about building modern web apps with Next.js, Tailwind CSS and React.
        </p>

        <div className="mt-8 flex gap-4">
          <a
            href="#projects"
            className="px-6 py-3 rounded-2xl bg-indigo-600 text-white hover:bg-indigo-700 shadow-md"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-6 py-3 rounded-2xl border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            Contact Me
          </a>
        </div>
      </main>
    </div>
  )
}