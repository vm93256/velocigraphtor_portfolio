"use client";

import { useRef, useState, type ReactNode, type HTMLAttributes } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  strength?: number;
  as?: "div" | "a";
  href?: string;
};

export default function MagneticButton({
  children,
  className,
  strength = 0.35,
  as = "div",
  href,
  ...rest
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handle = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPos({ x: x * strength, y: y * strength });
  };

  const reset = () => setPos({ x: 0, y: 0 });

  const Component = motion[as] as typeof motion.div;
  const interactiveProps: Record<string, unknown> = {};
  if (as === "a" && href) interactiveProps.href = href;

  return (
    <Component
      ref={ref as React.Ref<HTMLDivElement>}
      data-magnetic
      onMouseMove={handle}
      onMouseLeave={reset}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 200, damping: 18 }}
      className={cn("magnetic inline-block", className)}
      {...interactiveProps}
      {...rest}
    >
      {children}
    </Component>
  );
}
