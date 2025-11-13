// testGetMdxFiles.js
import { getMdxFiles } from './src/lib/mdx.js';

console.log('Starting test for getMdxFiles...'); // Debug log

(async () => {
  try {
    const posts = await getMdxFiles();
    console.log('Posts:', posts); // Debug log
  } catch (error) {
    console.error('Error fetching MDX files:', error);
  }
})();

console.log('Test script executed.'); // Debug log
