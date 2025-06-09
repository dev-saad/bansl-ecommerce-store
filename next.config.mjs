import createMDX from "@next/mdx";

/** @type {import('next').NextConfig} */
const nextConfig = {
 // Configure `pageExtensions` to include markdown and MDX files
 images: {
  remotePatterns: [
   {
    protocol: "https",
    hostname: "images.unsplash.com",
   },
   {
    protocol: "https",
    hostname: "assets.aceternity.com",
   },
   {
    protocol: "https",
    hostname: "cdn.dribbble.com",
   },
   {
    protocol: "https",
    hostname: "wvxxlssoccbctxspmtyy.supabase.co",
   },
  ],
 },
 pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
 // Optionally, add any other Next.js config below
};

const withMDX = createMDX({
 // Add markdown plugins here, as desired
 extension: /\.mdx?$/,
});

// Merge MDX config with Next.js config
export default withMDX(nextConfig);
