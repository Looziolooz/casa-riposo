import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  // 85 per le foto: a 75 la ricompressione delle webp si vede appena si ingrandisce.
  images: { qualities: [75, 85] },
};

export default withNextIntl(nextConfig);
