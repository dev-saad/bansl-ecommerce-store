"use client";

import { breakpoints } from "@/enums/screenSizes";
import { Breakpoint } from "@/hooks/breakpoints";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";

interface Props {
 image: string;
 title: string;
 description: string;
 link: string;
}

const BannerCard = ({ image, title, description, link }: Props) => {
 const cardVariants = {
  default: {
   y: 0,
  },
  hover: {
   y: -20,
  },
 };
 const contentVariants = {
  default: {
   opacity: 0,
   height: 0,
  },
  hover: {
   opacity: 1,
   height: "auto",
   transition: {
    staggerChildren: 0.2,
   },
  },
 };
 const contentItem = {
  default: {
   opacity: 0,
   y: 10,
  },
  hover: {
   opacity: 1,
   y: 0,
  },
 };
 return (
  <motion.div
   className="w-full aspect-1/1 relative rounded-xl overflow-hidden"
   initial="default"
   whileHover="hover"
   exit="default"
   variants={cardVariants}>
   <div className="w-full h-full relative">
    <Image src={image} alt="Banner Image" fill objectFit="cover" />
   </div>
   <div className="absolute inset-0 bg-accent-foreground/60 z-10 flex flex-col items-center justify-center px-3">
    <h4 className="text-secondary text-xl lg:text-2xl text-center">{title}</h4>
    <motion.div
     variants={contentVariants}
     className="flex flex-col items-center">
     <motion.p
      className="text-secondary/70 text-center max-w-46 text-sm lg:text-base"
      variants={contentItem}>
      {description}
     </motion.p>
     <motion.div variants={contentItem} className="mt-3 lg:mt-5">
      <Button
       variant="secondary"
       size={Breakpoint(breakpoints.LG) ? "sm" : "default"}
       className=""
       asChild>
       <Link href={link} className="">
        Browse
        <ArrowRight className="" />
       </Link>
      </Button>
     </motion.div>
    </motion.div>
   </div>
  </motion.div>
 );
};

export default BannerCard;
