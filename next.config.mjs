/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // पूर्ण स्थिर (static) बिल्ड — GitHub Pages / Netlify आदि हेतु:
  // BUILD_MODE=export npm run build  →  out/ फ़ोल्डर
  ...(process.env.BUILD_MODE === "export" ? { output: "export", images: { unoptimized: true } } : {}),
};
export default nextConfig;
