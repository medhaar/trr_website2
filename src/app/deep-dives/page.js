// src/app/deep-dives/page.js
import { getMdxFiles } from '../../lib/mdx';

export async function generateMetadata() {
  return {
    title: 'Deep Dives',
    description: 'Explore our deep dives articles.',
  };
}

export default async function DeepDivesIndex() {
  const posts = await getMdxFiles(); // Ensure asynchronous data fetching

  return (
    <div>
      <h1>Deep Dives</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.slug}>
            <a href={`/deep-dives/${post.slug}`}>
              {post.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}


// "use client";

// import React, { useMemo, useState } from "react";
// import POSTS from "../../data/deepDivesData";
// import { formatDate } from "../../lib/dates";

// // Build tag list
// const ALL_TAGS = Array.from(
//   POSTS.reduce((acc, p) => {
//     (p.tags || []).forEach((t) => acc.add(t));
//     return acc;
//   }, new Set())
// ).sort();

// // Image-only thumbnail (no overlay, no placeholder)
// function Thumb({ image, imageAlt, title }) {
//   return (
//     <div className="aspect-[16/9] w-full overflow-hidden bg-pink-50">
//       <img
//         src={image}
//         alt={imageAlt || title}
//         className="h-full w-full object-cover"
//         loading="lazy"
//         decoding="async"
//       />
//     </div>
//   );
// }

// export default function DeepDivesPage() {
//   const [query, setQuery] = useState("");
//   const [activeTags, setActiveTags] = useState([]);
//   const [sort, setSort] = useState("newest"); // newest | oldest | readtime

//   const filtered = useMemo(() => {
//     let items = [...POSTS];

//     // search
//     if (query.trim()) {
//       const q = query.toLowerCase();
//       items = items.filter(
//         (p) =>
//           p.title.toLowerCase().includes(q) ||
//           (p.deck || "").toLowerCase().includes(q) ||
//           (p.summary || "").toLowerCase().includes(q) ||
//           (p.tags || []).some((t) => t.toLowerCase().includes(q))
//       );
//     }

//     // tags (AND)
//     if (activeTags.length) {
//       items = items.filter((p) => activeTags.every((t) => p.tags?.includes(t)));
//     }

//     // sort
//     items.sort((a, b) => {
//       if (sort === "newest") return new Date(b.date) - new Date(a.date);
//       if (sort === "oldest") return new Date(a.date) - new Date(b.date);
//       if (sort === "readtime") return (a.readTime || 0) - (b.readTime || 0);
//       return 0;
//     });

//     return items;
//   }, [query, activeTags, sort]);

//   const toggleTag = (t) => {
//     setActiveTags((prev) =>
//       prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]
//     );
//   };

//   return (
//     <main className="min-h-screen bg-pink-50 text-gray-900">
//       {/* Hero */}
//       <section className="px-4 border-b bg-white">
//         <div className="mx-auto max-w-6xl py-10">
//           <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-center">
//             Dive Deeper
//           </h1>
//           <p className="mt-3 text-center text-gray-700 max-w-2xl mx-auto">
//             One key topic at a time - explained with context, clarity, and an India-first lens.
//           </p>
//         </div>
//       </section>

//       {/* Controls */}
//       <section className="px-4 bg-white">
//         <div className="mx-auto max-w-6xl py-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
//           {/* Search */}
//           <div className="flex-1">
//             <label htmlFor="search" className="sr-only">Search deep dives</label>
//             <input
//               id="search"
//               type="text"
//               value={query}
//               onChange={(e) => setQuery(e.target.value)}
//               placeholder="Search topics, e.g. taxes, ULIP, ELSS, index funds"
//               className="w-full rounded-lg border px-4 py-2 outline-none focus:ring-2 focus:ring-pink-600"
//             />
//           </div>

//           {/* Sort */}
//           <div className="flex items-center gap-2">
//             <label htmlFor="sort" className="text-sm text-gray-700">Sort by</label>
//             <select
//               id="sort"
//               value={sort}
//               onChange={(e) => setSort(e.target.value)}
//               className="rounded-lg border px-3 py-2 text-sm"
//             >
//               <option value="newest">Newest</option>
//               <option value="oldest">Oldest</option>
//               <option value="readtime">Shortest read</option>
//             </select>
//           </div>
//         </div>
//       </section>

//       {/* Tag filters */}
//       <section className="px-4 bg-white border-b">
//         <div className="mx-auto max-w-6xl pb-4 flex flex-wrap gap-2">
//           {ALL_TAGS.map((t) => {
//             const active = activeTags.includes(t);
//             return (
//               <button
//                 key={t}
//                 onClick={() => toggleTag(t)}
//                 className={
//                   "rounded-full border px-4 py-2 text-sm transition " +
//                   (active
//                     ? "bg-pink-600 text-white border-pink-600"
//                     : "bg-white text-pink-700 border-pink-200 hover:border-pink-400")
//                 }
//               >
//                 {t}
//               </button>
//             );
//           })}
//           {ALL_TAGS.length === 0 && (
//             <span className="text-sm text-gray-500">No tags yet</span>
//           )}
//         </div>
//       </section>

//       {/* Grid */}
//       <section className="px-4">
//         <div className="mx-auto max-w-6xl grid gap-6 md:grid-cols-3 auto-rows-fr py-10">
//           {filtered.map((p) => (
//             <a
//               key={p.slug}
//               href={`/deep-dives/${p.slug}`}
//               className="rounded-2xl border bg-white overflow-hidden flex flex-col hover:shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
//               aria-label={`Read deep dive: ${p.title}`}
//             >
//               {/* Only render the image block when an image exists.
//                   Text-only posts have no top box at all. */}
//               {p.image ? (
//                 <Thumb image={p.image} imageAlt={p.imageAlt} title={p.title} />
//               ) : null}

//               <div className="p-6 flex flex-col flex-1">
//                 <div className="text-xs text-gray-500 flex items-center flex-wrap gap-x-2">
//                   <span>{formatDate(p.date)}</span>
//                   {p.readTime ? <span>• {p.readTime} min read</span> : null}
//                   {!p.image && (
//                     <span className="ml-2 inline-flex items-center rounded-full border border-pink-200 bg-pink-50 px-2 py-0.5 text-[10px] font-medium text-pink-700 align-middle">
//                       Text
//                     </span>
//                   )}
//               </div>

//                 <h2 className="mt-2 text-lg font-semibold text-pink-700">
//                   {p.title}
//                 </h2>

//                 {/* Show deck (subtitle) if provided */}
//                 {p.deck ? (
//                   <p className="mt-1 text-sm text-gray-700">{p.deck}</p>
//                 ) : null}

//                 {/* Fallback to summary if you still want it below */}
//                 {p.summary ? (
//                   <p className="mt-2 text-sm text-gray-700 line-clamp-3">
//                     {p.summary}
//                   </p>
//                 ) : null}

//                 {/* Tags */}
//                 {(p.tags?.length ?? 0) > 0 && (
//                   <div className="mt-3 flex flex-wrap gap-2">
//                     {p.tags.map((t) => (
//                       <span
//                         key={t}
//                         className="rounded-full border border-pink-200 bg-pink-50 px-3 py-1 text-xs text-pink-700"
//                       >
//                         {t}
//                       </span>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             </a>
//           ))}

//           {filtered.length === 0 && (
//             <div className="col-span-full text-center text-sm text-gray-500 py-16">
//               No deep dives found. Try different tags or search terms.
//             </div>
//           )}
//         </div>
//       </section>

//       {/* CTA to WhatsApp */}
//       <section className="px-4 pb-16">
//         <div className="mx-auto max-w-6xl">
//           <div className="rounded-2xl border bg-white p-6 md:p-8 text-center">
//             <h3 className="text-2xl font-bold">Get deep dives on WhatsApp</h3>
//             <p className="mt-2 text-gray-700">
//               Follow our WhatsApp Channel for daily Bulletins, Round-Ups, and new Deep Dives.
//             </p>
//             <a
//               href="https://whatsapp.com/channel/0029Vb6CqWN6LwHbc5zcyK3h"
//               className="mt-4 inline-flex items-center rounded-full bg-pink-600 px-6 py-3 text-white text-base font-semibold hover:bg-pink-700"
//             >
//               Open WhatsApp Channel
//             </a>
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }
