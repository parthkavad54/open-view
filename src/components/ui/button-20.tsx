"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Send } from "lucide-react";
import { cn } from "@/lib/utils";

const COLORS = [
  "bg-red-500",
  "bg-orange-400",
  "bg-yellow-400",
  "bg-rose-500",
  "bg-purple-500",
  "bg-blue-400",
  "bg-amber-400",
  "bg-fuchsia-500",
];

const COUNT = 12;
const CONFETTI = Array.from({ length: COUNT }, (_, i) => {
  const angle = -160 + (i / (COUNT - 1)) * 140;
  const rad = (angle * Math.PI) / 180;
  const dist = 55 + (i % 3) * 18;
  return {
    id: i,
    x: Math.cos(rad) * dist,
    y: Math.sin(rad) * dist,
    rotate: (i % 2 === 0 ? 1 : -1) * (100 + i * 18),
    color: COLORS[i % COLORS.length],
    w: i % 2 === 0 ? 8 : 6,
    h: i % 3 === 0 ? 6 : 4,
    dur: 0.68 + (i % 4) * 0.07,
  };
});

export interface AnimatedLikeButtonProps {
  label?: string;
  mode?: "like" | "action";
  type?: "button" | "submit" | "reset";
  className?: string;
  wrapperClassName?: string;
  onClick?: () => void;
}

export default function AnimatedLikeButton({
  label,
  mode = "like",
  type = "button",
  className,
  wrapperClassName,
  onClick,
}: AnimatedLikeButtonProps) {
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(128);
  const [clickKey, setClickKey] = useState(0);

  const handleClick = () => {
    if (mode === "like") {
      const next = !liked;
      setLiked(next);
      setCount((c) => (next ? c + 1 : c - 1));
    } else {
      setLiked(true);
    }
    setClickKey((k) => k + 1);
    onClick?.();
  };

  return (
    <div
      className={cn(
        "relative inline-flex items-center justify-center",
        wrapperClassName
      )}
    >
      {/* Confetti — outside the button so overflow-hidden doesn't clip it */}
      <AnimatePresence>
        {(liked || mode === "action") &&
          clickKey > 0 &&
          CONFETTI.map((p) => (
            <motion.span
              key={`${p.id}-${clickKey}`}
              className={cn("absolute rounded-sm pointer-events-none z-20", p.color)}
              style={{
                width: p.w,
                height: p.h,
                left: "50%",
                top: "50%",
                marginLeft: -(p.w / 2),
                marginTop: -(p.h / 2),
              }}
              initial={{ x: 0, y: 0, rotate: 0, opacity: 1, scale: 1 }}
              animate={{
                x: p.x,
                y: [0, p.y * 0.6, p.y],
                rotate: p.rotate,
                opacity: [1, 1, 0],
                scale: 0.7,
              }}
              exit={{}}
              transition={{ duration: p.dur, ease: [0.22, 1, 0.36, 1] }}
            />
          ))}
      </AnimatePresence>

      <motion.button
        type={type}
        onClick={handleClick}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: "spring", stiffness: 380, damping: 22 }}
        className={cn(
          "relative overflow-hidden inline-flex items-center justify-center gap-3 px-4 py-2 rounded-full border border-border bg-background text-sm font-medium select-none cursor-pointer",
          className
        )}
      >
        {/* Ripple */}
        <AnimatePresence initial={false}>
          {clickKey > 0 && (
            <motion.span
              key={clickKey}
              className={cn(
                "absolute w-5 h-5 rounded-full pointer-events-none",
                mode === "action" ? "bg-white/30" : "bg-red-500/25"
              )}
              style={{
                left: mode === "action" ? "50%" : 33,
                top: "50%",
                marginLeft: -10,
                marginTop: -10,
              }}
              initial={{ scale: 0, opacity: 1 }}
              animate={{ scale: mode === "action" ? 24 : 15, opacity: 0 }}
              exit={{}}
              transition={{
                scale: { duration: 1.1, ease: "easeOut" },
                opacity: { duration: 1.0, ease: "easeIn", delay: 0.1 },
              }}
            />
          )}
        </AnimatePresence>

        {/* Icon */}
        <motion.div
          key={`icon-${clickKey}`}
          animate={
            liked ? { scale: [1, 1.45, 0.88, 1.1, 1] } : { scale: [1, 0.84, 1] }
          }
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          {mode === "action" ? (
            <Send className="size-4" />
          ) : (
            <Heart
              className={cn(
                "size-4 transition-colors duration-300",
                liked ? "text-red-500" : "text-muted-foreground"
              )}
              fill={liked ? "currentColor" : "none"}
              strokeWidth={liked ? 0 : 1.75}
            />
          )}
        </motion.div>

        {mode === "action" ? (
          <span>{label || "Send"}</span>
        ) : (
          <div className="overflow-hidden h-5 flex items-center tabular-nums w-7">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={count}
                initial={{ y: liked ? 14 : -14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: liked ? -14 : 14, opacity: 0 }}
                transition={{ duration: 0.18, ease: [0.2, 0, 0.2, 1] }}
                className="block text-muted-foreground"
              >
                {count.toLocaleString()}
              </motion.span>
            </AnimatePresence>
          </div>
        )}
      </motion.button>
    </div>
  );
}
