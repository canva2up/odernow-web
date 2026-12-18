/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
  devIndicators: false,
  // Dev-only: lets the hosted preview load dev assets. Has no effect on the static export.
  allowedDevOrigins: ["*.preview.emergentagent.com", "*.cluster-7.preview.emergentcf.cloud", "*.preview.emergentcf.cloud", "*.emergentcf.cloud"],
};

export default nextConfig;
