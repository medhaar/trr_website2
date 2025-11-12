// components/SiteHeader.jsx
// Shared site header for The Rupee Review (Next.js App Router)
// Server Component (no client-only APIs). Tailwind required.

const WHATSAPP_CHANNEL = "https://whatsapp.com/channel/0029Vb6CqWN6LwHbc5zcyK3h"; // set once here or lift to env/config

export default function SiteHeader() {
  return (
    <header className="w-full top-0 z-50 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/70 border-b">
      <div className="mx-auto max-w-6xl flex items-center justify-between px-4 py-4">
        <a href="#home" className="flex items-center gap-3" aria-label="The Rupee Review home">
            <img src="/logo.png" alt="The Rupee Review logo" className="h-50 w-auto md:h-50"/>
            <span className="sr-only">The Rupee Review</span>
        </a>

        {/* <= 4 tabs */}
        <nav className="hidden md:flex items-center gap-8 text-xl font-medium" aria-label="Primary">
            <a href="#home" className="hover:text-pink-700">Home</a>
            <a href="#articles" className="hover:text-pink-700">Articles</a>
            <a href="#start" className="hover:text-pink-700">Start Here</a>
            <a href="#about" className="hover:text-pink-700">About</a>
        </nav>

      </div>
    </header>
  );
}
