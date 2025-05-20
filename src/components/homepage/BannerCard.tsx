"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import MotionButton from "../motion-elements/MotionButton";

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
   y: -10,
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
   className="w-full h-36 relative rounded-xl overflow-hidden flex bg-primary-foreground p-2 shadow-lg ring ring-primary/10"
   initial="default"
   whileHover="hover"
   exit="default"
   variants={cardVariants}>
   <div className="flex-1 max-w-2/5 aspect-square relative rounded-lg overflow-hidden">
    <Image src={image} alt="Banner Image" fill objectFit="cover" />
   </div>
   <div className="flex flex-col flex-1 items-center justify-center px-3">
    <h4 className="text-xl text-center">{title}</h4>
    <motion.div
     variants={contentVariants}
     className="flex flex-col items-center">
     <motion.p
      className="text-center max-w-46 text-sm text-muted-foreground"
      variants={contentItem}>
      {description}
     </motion.p>
     <motion.div variants={contentItem} className="mt-3">
      <MotionButton className="" asChild>
       <Link href={link} className="">
        Browse
        <ArrowRight className="" />
       </Link>
      </MotionButton>
     </motion.div>
    </motion.div>
   </div>
  </motion.div>
 );
};

export default BannerCard;
