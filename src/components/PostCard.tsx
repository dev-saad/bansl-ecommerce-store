"use client";

import { BlogType } from "@/types/blog";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import MotionButton from "./motion-elements/MotionButton";

const PostCard = ({ title, description, publishedDate, img }: BlogType) => {
 const imgMotion = {
  default: {
   height: "57%",
  },
  animate: {
   height: "46.6%",
  },
 };
 return (
  <motion.div
   className="w-full h-[420px] flex flex-col items-center gap-1 group"
   initial="default"
   whileHover="animate"
   exit="default">
   <motion.div
    className={`w-full rounded-xl overflow-hidden relative`}
    variants={imgMotion}>
    <Link href="/" className="w-full h-full">
     <Image
      src={img}
      alt="Blog Post"
      fill
      objectFit="cover"
      objectPosition="center"
     />
    </Link>
   </motion.div>
   <div className="bg-primary-foreground w-[95%] py-3 px-6 rounded-lg shadow-xl flex flex-col items-start overflow-hidden ring ring-primary/10 flex-1">
    <Link href="/">
     <h5 className="text-lg font-medium line-clamp-2">{title}</h5>
    </Link>
    <span className="text-sm text-muted-foreground">{publishedDate}</span>
    <p className="text-base text-muted-foreground my-2 overflow-hidden line-clamp-4">
     {description}
    </p>
    <MotionButton variant={"outline"} hoverEffect="shake" asChild>
     <Link href="/">Read More</Link>
    </MotionButton>
   </div>
  </motion.div>
 );
};

export default PostCard;
