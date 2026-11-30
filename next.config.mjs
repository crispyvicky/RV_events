/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  // Keep pdfkit/@react-pdf outside the serverless bundle so Helvetica AFM fonts resolve
  serverExternalPackages: [
    "@react-pdf/renderer",
    "@react-pdf/font",
    "@react-pdf/pdfkit",
    "pdfkit",
    "fontkit",
  ],
  outputFileTracingIncludes: {
    "/api/q/[token]/pdf": [
      "./node_modules/pdfkit/js/standard-fonts/**",
      "./node_modules/pdfkit/js/data/**",
    ],
    "/api/quotations/[id]/pdf": [
      "./node_modules/pdfkit/js/standard-fonts/**",
      "./node_modules/pdfkit/js/data/**",
    ],
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
      {
        protocol: "http",
        hostname: "**",
      },
    ],
  },
};

export default nextConfig;
