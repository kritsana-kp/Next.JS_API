'use client'
import Link from 'next/link'
import { useState } from 'react'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="bg-white/95 backdrop-blur-sm shadow-xl border-b border-gray-100 sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo/Brand */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">🚀</span>
            </div>
            <div className="text-2xl font-bold">
              <span className="text-transparent bg-clip-text gradient-primary">Comsci</span>
            </div>
          </div>
          
          {/* Navigation Links - Desktop */}
          <div className="hidden md:flex space-x-8">
            <Link 
              href="/" 
              className="text-gray-700 hover:text-indigo-600 transition-all duration-300 font-semibold relative group py-2"
            >
              🏠 Home
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-600 transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link 
              href="/posts" 
              className="text-gray-700 hover:text-indigo-600 transition-all duration-300 font-semibold relative group py-2"
            >
              📝 Articles
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-600 transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link 
              href="/about" 
              className="text-gray-700 hover:text-indigo-600 transition-all duration-300 font-semibold relative group py-2"
            >
              📚 About
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-600 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </div>
          
          {/* CTA Button - Desktop */}
          <div className="hidden md:flex items-center space-x-4">
            <Link 
              href="/posts" 
              className="btn-primary text-sm"
            >
              ✨ Get Started
            </Link>
          </div>
          
          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-indigo-600 transition-colors duration-300 p-2"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gray-100">
            <div className="flex flex-col space-y-4 pt-4">
              <Link 
                href="/" 
                className="text-gray-700 hover:text-indigo-600 transition-colors duration-300 font-semibold py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                🏠 Home
              </Link>
              <Link 
                href="/posts" 
                className="text-gray-700 hover:text-indigo-600 transition-colors duration-300 font-semibold py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                📝 Articles
              </Link>
              <Link 
                href="/about" 
                className="text-gray-700 hover:text-indigo-600 transition-colors duration-300 font-semibold py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                📚 About
              </Link>
              <Link 
                href="/posts" 
                className="btn-primary text-sm mt-4 text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                ✨ Get Started
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}