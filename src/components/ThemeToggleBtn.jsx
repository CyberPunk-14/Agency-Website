import React, { useEffect } from 'react'
import assets from '../assets/assets'

const ThemeToggleBtn = ({ theme, setTheme }) => {
  
  // Detect system theme on mount
  useEffect(() => {
    const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches
    setTheme(theme || (prefersDarkMode ? 'dark' : 'light'))
  }, [])

  // Apply theme + persist in localStorage
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    localStorage.setItem('theme', theme)
  }, [theme])

  return (
    <div>
      <button
        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        className="p-1.5 hover:scale-110 transition"
      >
        {theme === 'dark' ? (
          <img
            src={assets.sun_icon}
            className="w-9 h-9 p-1.5 border border-gray-500 rounded-full"
            alt="Light mode"
          />
        ) : (
          <img
            src={assets.moon_icon}
            className="w-9 h-9 p-1.5 border border-gray-500 rounded-full"
            alt="Dark mode"
          />
        )}
      </button>
    </div>
  )
}

export default ThemeToggleBtn
