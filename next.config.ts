import type { NextConfig } from "next";
import withSerwist from "@serwist/next";

const nextConfig: NextConfig = {
  /* config options here */
};

const withSerwistConfig = withSerwist({
  swSrc: "app/sw.ts",
  swDest: "public/sw.js",
  // Disable in dev so HMR and fast-refresh still work normally
  disable: process.env.NODE_ENV === "development",
});

export default withSerwistConfig(nextConfig);
