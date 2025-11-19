"use client"; // Enable client-side interactivity for the menu toggle
import { useState } from "react";

const WHATSAPP_CHANNEL = "https://whatsapp.com/channel/0029Vb6CqWN6LwHbc5zcyK3h"; // set once here or lift to env/config

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="w-full top-0 z-50 bg-white border-b border-gray-200">
      <div className="mx-auto max-w-6xl flex items-center justify-between px-4 py-4">
        <a href="/" className="flex items-center gap-3" aria-label="The Rupee Review home">
          <img src="/logo.png" alt="The Rupee Review logo" className="h-50 w-auto md:h-50" />
          <span className="sr-only">The Rupee Review</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-xl font-medium text-black" aria-label="Primary">
          <a href="/" className="hover:text-pink-700">Home</a>
          <a href="/deep-dives" className="hover:text-pink-700">Articles</a>
          <a href="#about" className="hover:text-pink-700">About</a>
        </nav>

        {/* Mobile Menu Icon */}
        <button
          className="md:hidden flex items-center justify-center w-10 h-10 text-black"
          aria-label="Toggle menu"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span className="sr-only">Open menu</span>
          <div className="space-y-2">
            <span className="block w-8 h-1 bg-pink-700"></span>
            <span className="block w-8 h-1 bg-pink-700"></span>
            <span className="block w-8 h-1 bg-pink-700"></span>
          </div>
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav className="md:hidden bg-white border-t border-gray-200">
          <ul className="flex flex-col items-center gap-4 py-4 text-lg font-medium text-black">
            <li>
              <a href="/" className="hover:text-pink-700" onClick={() => setIsMenuOpen(false)}>Home</a>
            </li>
            <li>
              <a href="/deep-dives" className="hover:text-pink-700" onClick={() => setIsMenuOpen(false)}>Articles</a>
            </li>
            <li>
              <a href="#about" className="hover:text-pink-700" onClick={() => setIsMenuOpen(false)}>About</a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
