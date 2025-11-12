// next.config.mjs
import createMDX from "@next/mdx";

/** Enable MDX (.mdx) pages/components */
const withMDX = createMDX({
  extension: /\.mdx?$/,
  // options: { /* mdxOptions if you need remark/rehype plugins later */ }
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allow .mdx files to be routed alongside .js/.jsx
  pageExtensions: ["js", "jsx", "mdx"],
};

export default withMDX(nextConfig);
