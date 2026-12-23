import { networkInterfaces } from "node:os";
import type { NextConfig } from "next";

/** This computer's own addresses in the local network. */
const addresses = Object.values(networkInterfaces()).flatMap((list) => list ?? []).filter((a) => a.family === "IPv4" && !a.internal).map((a) => a.address);

const nextConfig: NextConfig = {
  output: "export",
  // Dev server only: lets a phone open the preview with working scripts, through http://<this computer's address>:3000
  // or through a tunnel, whose host name goes in .env.local as DEV_HOST.
  allowedDevOrigins: [process.env.DEV_HOST ?? "", ...addresses].filter(Boolean),
};

export default nextConfig;
