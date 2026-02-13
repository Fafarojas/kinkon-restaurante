import { motion, useReducedMotion, type Variants } from "framer-motion";
import * as React from "react";
import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";

type RevealProps = {
  as?: keyof JSX.IntrinsicElements;
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
};

const variants: Variants = {
  hidden: (custom: { y: number }) => ({ opacity: 0, y: custom.y }),
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export function Reveal({ as = "div", children, className, delay = 0, y = 18 }: RevealProps) {
  const reduce = useReducedMotion();
  const { ref, inView } = useInView<HTMLElement>({});

  const Comp = motion[as as keyof typeof motion] as unknown as React.ComponentType<any>;

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <Comp
      ref={ref}
      className={cn(className)}
      variants={variants}
      custom={{ y }}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      transition={{ delay }}
    >
      {children}
    </Comp>
  );
}
