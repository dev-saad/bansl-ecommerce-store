"use client";
import { MotionProps, Transition } from "motion/react";
import * as m from "motion/react-m";
import { Button } from "../ui/button";

import { cn } from "@/lib/utils";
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
 hoverEffect?: "shake" | "scale" | "remove" | "none";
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
 hoverEffect = "scale",
 layoutId,
 initial,
 animate,
 exit,
 transition,
 mainClass,
 ...props
}: Props & ComponentProps<"button">) => {
 const getButtonHoverEffect = () => {
  switch (hoverEffect) {
   case "shake":
    return {
     rotate: [-1, 2, 0],
     transition: {
      duration: 0.2,
      delay: 0.1,
      repeat: 2,
     },
    };
   case "scale":
    return {
     scale: 1.03,
     transition: {
      type: "spring",
      stiffness: 400,
      damping: 10,
      duration: 0.3,
     },
    };
  }
 };

 const buttonHoverEffect = getButtonHoverEffect();
 return (
  <m.div
   initial={initial}
   animate={animate}
   exit={exit}
   variants={motionVariants}
   layoutId={layoutId}
   transition={transition}
   className={cn("w-fit h-fit will-change-transform", mainClass)}>
   <m.div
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
    }}
    className="w-full h-full ">
    <Button {...props}>{children}</Button>
   </m.div>
  </m.div>
 );
};

export default MotionButton;
