"use client";
import { LazyMotion } from "framer-motion";

// Animation features load asynchronously so they don't block first render.
const loadFeatures = () => import("@/lib/motionFeatures").then((r) => r.default);

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <LazyMotion features={loadFeatures} strict>{children}</LazyMotion>;
}
