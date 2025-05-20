"use client";
import { motion, MotionProps, Transition } from "motion/react";
import { Button } from "../ui/button";

import { Variants } from "framer-motion";
import { ComponentProps, ReactNode } from "react";

interface Props {
 motionVariants?: Variants;
 children: ReactNode;
 variant?:
  | "link"
  | "default"
  | "destructive"
  | "outline"
  | "secondary"
  | "ghost"
  | null
  | undefined;
 size?: "default" | "sm" | "lg" | "icon" | null | undefined;
 asChild?: boolean;
 hoverEffect?: "shake" | "scale" | "none";
 layoutId?: string;
 initial?: MotionProps["initial"];
 animate?: MotionProps["animate"];
 exit?: MotionProps["exit"];
 transition?: Transition;
 mainClass?: string;
}

const MotionButton = ({
 motionVariants,
 children,
 hoverEffect,
 layoutId,
 initial,
 animate,
 exit,
 transition,
 mainClass,
 ...props
}: Props & ComponentProps<"button">) => {
 const buttonHoverEffect =
  hoverEffect === "shake"
   ? {
      rotate: [-1, 2, 0],
      transition: {
       duration: 0.2,
       delay: 0.1,
       repeat: 2,
      },
     }
   : hoverEffect === "scale" || !hoverEffect
   ? {
      scale: 1.05,
      transition: {
       type: "spring",
       stiffness: 400,
       damping: 10,
       duration: 0.3,
      },
     }
   : hoverEffect === "none"
   ? {}
   : undefined;
 return (
  <motion.div
   initial={initial}
   animate={animate}
   exit={exit}
   variants={motionVariants}
   layoutId={layoutId}
   transition={transition}
   className={mainClass}>
   <motion.div
    whileHover={buttonHoverEffect}
    whileTap={{
     scale: 1,
    }}
    initial={{
     scale: 1,
     rotate: 0,
     transition: {
      type: "spring",
      stiffness: 400,
      damping: 10,
      duration: 0.3,
     },
    }}>
    <Button {...props}>{children}</Button>
   </motion.div>
  </motion.div>
 );
};

export default MotionButton;
