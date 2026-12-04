"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect } from "react";

/*
 * The name as quiet 3D type: ink letters with a thin extruded edge (a stack
 * of slices pushed back along Z), rising in once, then tilting slightly
 * toward the pointer. No colour, no loops.
 *
 * Nothing inside the scene uses filter, overflow or opacity < 1 on a parent,
 * since any of those would flatten the 3D.
 */

const DEPTH = 10; // slices behind the face
const STEP = 0.007; // em between slices → ≈ 0.07em edge
const EDGE_FROM = [196, 193, 182]; // warm grey, close to the canvas line colour
const EDGE_TO = [150, 147, 137];

function edge(i: number) {
  const t = i / (DEPTH - 1);
  return `rgb(${EDGE_FROM.map((f, k) => Math.round(f + (EDGE_TO[k] - f) * t)).join(",")})`;
}

export default function AnimatedName({ name = "Ransom Eze" }: { name?: string }) {
  const reduce = !!useReducedMotion();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spring = { stiffness: 60, damping: 18, mass: 0.8 };
  // Resting at a slight angle so the edge is always just visible.
  const rotateY = useSpring(useTransform(mx, [-1, 1], [-16, 4]), spring);
  const rotateX = useSpring(useTransform(my, [-1, 1], [12, 0]), spring);

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, mx, my]);

  let index = 0;

  return (
    <div className="select-none" style={{ perspective: "1200px" }}>
      <motion.h1
        aria-label={name}
        className="text-[clamp(2.75rem,12vw,8rem)] font-bold leading-[1.05] tracking-[-0.035em] text-ink"
        style={{
          fontFamily: "var(--font-name), sans-serif",
          transformOrigin: "0% 50%",
          rotateX: reduce ? 6 : rotateX,
          rotateY: reduce ? -6 : rotateY,
          transformStyle: "preserve-3d",
        }}
      >
        {name.split(" ").map((word, w) => (
          <span
            key={w}
            aria-hidden
            className="mr-[0.25em] inline-block whitespace-nowrap last:mr-0"
            style={{ transformStyle: "preserve-3d" }}
          >
            {Array.from(word).map((c) => {
              const i = index++;
              return (
                <motion.span
                  key={i}
                  className="relative inline-block"
                  style={{ transformStyle: "preserve-3d" }}
                  initial={reduce ? false : { y: "0.5em", rotateX: -60 }}
                  animate={{ y: 0, rotateX: 0 }}
                  transition={{
                    delay: 0.1 + i * 0.045,
                    duration: 0.9,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {Array.from({ length: DEPTH }, (_, k) => DEPTH - 1 - k).map((d) => (
                    <span
                      key={d}
                      aria-hidden
                      className="absolute inset-0"
                      style={{
                        color: edge(d),
                        transform: `translateZ(-${(d + 1) * STEP}em)`,
                      }}
                    >
                      {c}
                    </span>
                  ))}
                  <span className="relative">{c}</span>
                </motion.span>
              );
            })}
          </span>
        ))}
      </motion.h1>
    </div>
  );
}
