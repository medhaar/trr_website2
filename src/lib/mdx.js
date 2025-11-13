// src/lib/mdx.js
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

// Calculate the absolute path to the content directory
const rootDir = process.cwd();
const postsDirectory = path.join(rootDir, 'src', 'content', 'deep-dives');

export async function getMdxFiles() {
  try {
    const filenames = fs.readdirSync(postsDirectory);

    return filenames.map(filename => {
      const filePath = path.join(postsDirectory, filename);
      const fileContents = fs.readFileSync(filePath, 'utf8');
      
      // Parse front matter
      const { content, data } = matter(fileContents);
      return {
        slug: filename.replace(/\.mdx$/, ''),
        title: data.title,
        deck: data.deck,
        date: data.date,
        summary: data.summary,
        tags: data.tags,
        readTime: data.readTime,
        image: data.image,
        imageAlt: data.imageAlt,
      };
    });
  } catch (error) {
    console.error('Error reading MDX files:', error);
    return [];
  }
}
