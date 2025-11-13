// src/app/deep-dives/[slug]/page.js
import { getMdxFiles } from '../../../lib/mdx.js';
import RootLayout from '../../layout';

export async function generateStaticParams() {
  const posts = getMdxFiles() || []; // Ensure posts is an array
  if (!Array.isArray(posts)) {
    console.error("getMdxFiles did not return an array");
    return [];
  }
  return posts.map((post) => ({ slug: post.slug }));
}

export default function Post({ params }) {
  const { slug } = params;
  const posts = getMdxFiles() || []; // Ensure posts is an array
  if (!Array.isArray(posts)) {
    console.error("getMdxFiles did not return an array");
    return <div>Error loading posts</div>;
  }
  const post = posts.find(p => p.slug === slug);

  if (!post) {
    return <div>Post not found</div>;
  }

  // Render the MDX content here
  return (
    <Layout>
      <h1>{post.title}</h1>
      <p>{post.date}</p>
      {/* Add more details as needed */}
    </Layout>
  );
}

// import path from "node:path";
// import fs from "node:fs/promises";
// import matter from "gray-matter";
// import { notFound } from "next/navigation";
// import { MDXRemote } from "next-mdx-remote/rsc";

// const CONTENT_DIR = path.join(process.cwd(), "src", "content", "deep-dives");

// // Utility: safe file read
// async function readPost(slug) {
//   const filePath = path.join(CONTENT_DIR, `${slug}.mdx`);
//   try {
//     const file = await fs.readFile(filePath, "utf8");
//     const { data, content } = matter(file);
//     return { data, content };
//   } catch {
//     return null;
//   }
// }

// // Build static params from all mdx filenames
// export async function generateStaticParams() {
//   try {
//     const files = await fs.readdir(CONTENT_DIR);
//     return files
//       .filter((f) => f.endsWith(".mdx"))
//       .map((f) => ({ slug: path.basename(f, ".mdx") }));
//   } catch (error) {
//     console.error("Error reading content directory:", error);
//     return [];
//   }
// }

// // Page <head> metadata from front-matter
// export async function generateMetadata({ params }) {
//   const { slug } = await params;
//   const filePath = path.join(CONTENT_DIR, `${slug}.mdx`);
  
//   try {
//     const file = await fs.readFile(filePath, "utf8");
//     const { data } = matter(file);
    
//     const title = data.title ? `${data.title} – The Rupee Review` : `The Rupee Review – Deep Dive`;
//     const description = data.summary || "Deep dive from The Rupee Review.";
    
//     return {
//       title,
//       description,
//       openGraph: {
//         title,
//         description,
//         images: data.image ? [{ url: data.image }] : undefined,
//       },
//     };
//   } catch (error) {
//     console.error("Error reading post metadata:", error);
//     return {};
//   }
// }

// function formatDate(iso) {
//   try {
//     return new Date(iso).toLocaleDateString(undefined, {
//       year: "numeric",
//       month: "long",
//       day: "2-digit",
//     });
//   } catch {
//     return iso;
//   }
// }

// export default async function DeepDivePage({ params }) {
//   const { slug } = await params;
//   const filePath = path.join(CONTENT_DIR, `${slug}.mdx`);
  
//   try {
//     const file = await fs.readFile(filePath, "utf8");
//     const { data, content } = matter(file);
    
//     const { title, date, readTime, tags = [], image, imageAlt, summary } = data || {};
    
//     return (
//       <main className="min-h-screen bg-pink-50 text-gray-900">
//         {/* Hero */}
//         <section className="px-4 bg-white border-b">
//           <div className="mx-auto max-w-3xl py-12 text-center">
//             <p className="text-sm font-semibold uppercase tracking-wider text-pink-700">Deep Dive</p>
//             <h1 className="mt-2 text-4xl md:text-5xl font-extrabold leading-tight">{title || slug}</h1>
//             {summary ? <p className="mt-4 text-lg text-gray-700">{summary}</p> : null}

//             <div className="mt-4 text-sm text-gray-600 flex items-center justify-center gap-2">
//               {date ? <span>{formatDate(date)}</span> : null}
//               {readTime ? <span>• {readTime} min read</span> : null}
//               {tags.length ? (
//                 <>
//                   <span>•</span>
//                   <div className="flex flex-wrap gap-2">
//                     {tags.map((t) => (
//                       <span
//                         key={t}
//                         className="rounded-full border border-pink-200 bg-pink-50 px-3 py-1 text-xs text-pink-700"
//                       >
//                         {t}
//                       </span>
//                     ))}
//                   </div>
//                 </>
//               ) : null}
//             </div>
//           </div>
//         </section>

//         {/* Optional cover image */}
//         {image ? (
//           <section className="px-4 bg-white">
//             <div className="mx-auto max-w-5xl">
//               <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl border">
//                 <img
//                   src={image}
//                   alt={imageAlt || title || slug}
//                   className="h-full w-full object-cover"
//                 />
//               </div>
//             </div>
//           </section>
//         ) : null}

//         {/* Body */}
//         <section className="px-4">
//           <article className="prose prose-pink max-w-3xl mx-auto py-10">
//             {/* Render the MDX body */}
//             <MDXRemote source={content} />
//           </article>
//         </section>
//       </main>
//     );
//   } catch (error) {
//     console.error("Error loading post:", error);
//     return notFound();
//   }
// }

// function formatDate(iso) {
//   try {
//     return new Date(iso).toLocaleDateString(undefined, {
//       year: "numeric",
//       month: "long",
//       day: "2-digit",
//     });
//   } catch {
//     return iso;
//   }
// }

