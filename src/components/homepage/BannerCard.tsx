"use client";

import { ArrowRight } from "lucide-react";
import * as m from "motion/react-m";
import Link from "next/link";
import Img from "../Image";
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
  <m.div
   className="w-full h-36 relative rounded-lg overflow-hidden flex bg-background p-2 shadow-lg ring-2 ring-primary-foreground hover:ring-primary/50 duration-300 transition-shadow"
   initial="default"
   whileHover="hover"
   exit="default"
   variants={cardVariants}>
   <Img src={image} alt="Banner Image" className="flex-1 max-w-2/5" />
   <div className="flex flex-col flex-1 items-center justify-center px-3">
    <h4 className="text-xl text-center">{title}</h4>
    <m.div variants={contentVariants} className="flex flex-col items-center">
     <m.p
      className="text-center max-w-46 text-sm text-muted-foreground"
      variants={contentItem}>
      {description}
     </m.p>
     <m.div variants={contentItem} className="mt-3">
      <MotionButton className="" asChild>
       <Link href={link} className="">
        Browse
        <ArrowRight className="" />
       </Link>
      </MotionButton>
     </m.div>
    </m.div>
   </div>
  </m.div>
 );
};

export default BannerCard;
