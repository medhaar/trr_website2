'use client';

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-pink-50 text-gray-800">
      {/* Header */}
      <header className="w-full flex justify-between items-center p-6 bg-white shadow-md">
        <h1 className="text-2xl font-bold text-pink-600">The Rupee Review</h1>
        <nav className="space-x-6 text-sm">
          <a href="#" className="hover:text-pink-600">Home</a>
          <a href="#" className="hover:text-pink-600">Blog</a>
          <a href="#" className="hover:text-pink-600">Start Here</a>
          <a href="#" className="hover:text-pink-600">About</a>
          <a href="#" className="hover:text-pink-600">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="text-center py-20 px-4 max-w-3xl mx-auto">
        <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
          Financial Literacy. No Hype. Just Depth.
        </h2>
        <p className="text-lg text-gray-700 mb-6">
          Empowering Indian professionals with honest, deep-dive content that sharpens financial decision-making.
        </p>
        <Button className="bg-pink-600 text-white px-6 py-2 rounded-full text-lg">
          Read Our Latest Deep Dive
        </Button>
      </section>

      {/* Newsletter CTA */}
      <section className="bg-white py-12 px-4 text-center">
        <h3 className="text-2xl font-semibold mb-4">
          Bite-Sized Financial Wisdom in Your Inbox
        </h3>
        <p className="text-gray-600 mb-6">Join our newsletter for no-nonsense insights.</p>
        <div className="flex justify-center gap-2 max-w-md mx-auto">
          <Input placeholder="Your email" className="flex-1" />
          <Button className="bg-pink-600 text-white">Subscribe</Button>
        </div>
      </section>

      {/* Blog Teasers */}
      <section className="py-16 px-4 max-w-5xl mx-auto grid gap-8 md:grid-cols-3">
        {[1, 2, 3].map((id) => (
          <div key={id} className="bg-white shadow rounded-lg p-6 hover:shadow-md">
            <h4 className="text-xl font-semibold text-pink-600 mb-2">
              Deep Dive #{id}
            </h4>
            <p className="text-gray-600 text-sm mb-4">
              A preview of one of your in-depth articles that helps people rethink money.
            </p>
            <a href="#" className="text-sm text-pink-500 font-medium hover:underline">
              Read More →
            </a>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="bg-gray-100 py-6 text-center text-sm text-gray-600">
        © 2025 The Rupee Review. Built with insight, not hype.
      </footer>
    </main>
  );
}
