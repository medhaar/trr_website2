"use client";

import React from "react";

/**
 * The Rupee Review – Landing Page (<= 4 tabs)
 * Pure JavaScript (no TypeScript), no external UI libs.
 * - Primary CTA: Join WhatsApp community
 * - Secondary: Read Articles
 * - Accent color: Pink
 * - Place your logo at /public/logo.png. Replace WHATSAPP_LINK below.
 */

const WHATSAPP_LINK = "https://chat.whatsapp.com/JB8Rii9rhCJBkJ3sr9WDwr"; 

export default function HomePage() {
  return (
    <main className="min-h-screen bg-pink-50 text-gray-900">
      {/* Header */}
      {/* <header className="w-full top-0 z-50 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/70 border-b">
        <div className="mx-auto max-w-6xl flex items-center justify-between px-4 py-4">
          <a href="#home" className="flex items-center gap-3" aria-label="The Rupee Review home">
            <img src="/logo.png" alt="The Rupee Review logo" className="h-50 w-auto md:h-50"/>
            <span className="sr-only">The Rupee Review</span>
          </a>

          {/* <= 4 tabs */}
          {/* <nav className="hidden md:flex items-center gap-8 text-xl font-medium" aria-label="Primary">
            <a href="#home" className="hover:text-pink-700">Home</a>
            <a href="#articles" className="hover:text-pink-700">Articles</a>
            <a href="#start" className="hover:text-pink-700">Start Here</a>
            <a href="#about" className="hover:text-pink-700">About</a>
          </nav>

   
        </div>
      </header> */} 

      {/* Hero */}
      <section id="home" className="px-4">
        <div className="mx-auto max-w-6xl py-16 flex items-center justify-center">
          <div className="max-w-6xl text-center">
              <h1 className="mt-2 mb-14 leading-tight text-center">
                <span className="block text-5xl md:text-6xl font-extrabold mx-auto">Clarity in a noisy financial world.</span>
                <span className="block text-3xl md:text-4xl font-bold text-pink-700 mt-2">Built by two friends who wanted better.</span>
              </h1>
            

            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={WHATSAPP_LINK}
                className="inline-flex items-center justify-center rounded-full bg-pink-600 px-7 py-3 text-white text-base font-semibold shadow hover:bg-pink-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
              >
                Join the WhatsApp Community
              </a>
            </div>

            <p className="mt-4 text-xs text-gray-600">
              Thoughtful messages a day. Calm over chaos. Insight over noise.
            </p>
          </div>
        </div>
      </section>


      {/* Articles preview */}
      <section id="articles" className="px-4 py-12 bg-white border-t">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-end justify-between mb-6">
            <h3 className="text-2xl font-bold">Latest deep dives</h3>
            <a href="#" className="text-sm text-pink-700 hover:underline">View all</a>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[{
              title: "Salary to Surplus: A 50/30/20 remix for India",
            }, {
              title: "How much emergency fund is enough in Indian cities?",
            }, {
              title: "Term Insurance vs. ULIP: What actually protects your family",
            }].map((post, i) => (
              <article key={i} className="rounded-xl border p-5 hover:shadow-sm focus-within:ring-2 focus-within:ring-pink-600">
                <h4 className="text-lg font-semibold text-pink-700">{post.title}</h4>
                <p className="mt-2 text-sm text-gray-600">A quick preview of your in-depth explainer. Keep it human, practical, and India-specific.</p>
                <a href="#" className="mt-4 inline-block text-sm font-medium text-pink-700 hover:underline" aria-label={`Read: ${post.title}`}>Read more →</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Start Here */}
      <section id="start" className="px-4 py-16">
        <div className="mx-auto max-w-4xl text-center">
          <h3 className="text-2xl font-bold">New here? Start here.</h3>
          <p className="mt-3 text-gray-700">
            Follow our 5‑email primer on money basics for Indian professionals. No spam. Unsubscribe anytime.
          </p>
          <form className="mt-6 mx-auto max-w-md flex gap-2" onSubmit={(e)=>e.preventDefault()} aria-label="Newsletter signup">
            <input type="email" required placeholder="Your email" className="flex-1 border rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-pink-600" aria-label="Email address" />
            <button className="rounded-md bg-pink-600 text-white px-4 py-2 font-medium hover:bg-pink-700">Send me the primer</button>
          </form>
          <p className="mt-2 text-xs text-gray-600">We respect your time and privacy. We’ll never share your data.</p>
        </div>
      </section>

      {/* About */}
      <section id="about" className="px-4 py-16 bg-white border-t">
        <div className="mx-auto max-w-5xl grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h3 className="text-2xl font-bold">About The Rupee Review</h3>
            <p className="mt-3 text-gray-700">
              We are an education-first initiative making finance accessible for Indian working professionals. We translate complex topics into clear, unbiased, and actionable insights.
            </p>
            <ul className="mt-4 grid gap-2 text-sm text-gray-700">
              <li>✔ No stock tips</li>
              <li>✔ India-specific examples and rules</li>
              <li>✔ Community-led learning via WhatsApp</li>
            </ul>
          </div>
          <div className="rounded-2xl border bg-pink-50 p-6">
            <h4 className="font-semibold mb-2">Join the community</h4>
            <p className="text-sm text-gray-700 mb-4">Get reminders, resources, and Q&A with peers.</p>
            <a href={WHATSAPP_LINK} className="inline-flex items-center rounded-full bg-pink-600 px-5 py-3 text-white font-semibold hover:bg-pink-700">
              Join on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-gray-50 px-4 py-8">
        <div className="mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-600">
          <p>© {new Date().getFullYear()} The Rupee Review — Education, not advice.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-pink-700">Privacy</a>
            <a href="#" className="hover:text-pink-700">Terms</a>
            <a href={WHATSAPP_LINK} className="inline-flex items-center gap-2 hover:text-pink-700" aria-label="Join WhatsApp">
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp button (mobile friendly) */}
      <a
        href={WHATSAPP_LINK}
        className="fixed bottom-5 right-5 md:hidden inline-flex items-center justify-center rounded-full bg-pink-600 text-white w-14 h-14 shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
        aria-label="Join WhatsApp"
      >
        WA
      </a>
    </main>
  );
}
