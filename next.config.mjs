// Import the module using the default export syntax
import createMDXPlugin from '@next/mdx';
import remarkGfm from 'remark-gfm';

const withMDX = createMDXPlugin({
  options: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [],
  },
});

/** @type {import('next').NextConfig} */
export default withMDX({
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'md', 'mdx'],
});
