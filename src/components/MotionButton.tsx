"use client";
import { motion } from "motion/react";
import { Button } from "./ui/button";

import { Variants } from "framer-motion";
import { ReactNode } from "react";

const MotionButton = ({
 motionVariants,
 children,
 ...props
}: {
 motionVariants: Variants;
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
 [x: string]: unknown;
}) => {
 return (
  <motion.div variants={motionVariants}>
   <Button {...props}>{children}</Button>
  </motion.div>
 );
};

export default MotionButton;
