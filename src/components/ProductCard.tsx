"use client";

import { ProductType } from "@/types/product";
import { EyeIcon, HeartIcon, ScaleIcon, ShoppingCartIcon } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import MotionButton from "./MotionButton";
import TooltipWrapper from "./TooltipWrapper";
import { Badge } from "./ui/badge";

const ProductCard = ({ name, description, images }: ProductType) => {
 const cardButtonsWrapVariants = {
  default: {
   height: 0,
   opacity: 0,
  },
  animate: {
   height: "auto",
   opacity: 1,
   transition: {
    staggerChildren: 0.1,
    delayChildren: 0.2,
   },
  },
 };
 const cardButtonVariants = {
  default: {
   opacity: 0,
   y: 10,
  },
  animate: {
   opacity: 1,
   y: 0,
  },
 };
 const cardContentVariants = {
  default: {
   y: "50%",
  },
  animate: {
   y: "35%",
  },
 };
 return (
  <motion.div
   className="relative group w-full aspect-square"
   whileHover={"animate"}
   initial="default"
   exit="default">
   {images.map((img, index) => (
    <motion.div
     className={`w-full h-full absolute top-0 rounded-xl overflow-hidden ${
      index === 0 && "z-10"
     }`}
     key={index}
     variants={{
      animate: {
       opacity: images.length - 1 > 0 && index === 0 ? 0 : undefined,
      },
     }}>
     <Image
      src={img}
      alt="Banner Image"
      fill
      objectFit="cover"
      objectPosition="center"
     />
    </motion.div>
   ))}
   <motion.div
    className="z-10 absolute bottom-0 left-1/2 -translate-x-1/2 bg-primary-foreground w-[95%] py-3 px-6 rounded-lg shadow-xl flex flex-col items-center gap-0 group-hover:gap-3 duration-300 origin-bottom"
    variants={cardContentVariants}
    transition={{
     duration: 0.1,
    }}>
    <div className="flex justify-between w-full">
     <div>
      <h5 className="text-lg font-medium">{name}</h5>
      <p className="text-base text-muted-foreground line-clamp-2">
       {description}
      </p>
     </div>
     <div className="flex flex-col items-center gap-1">
      <div className="flex gap-1 items-center">
       <span className="font-medium text-lg">$20</span>
       <span className="decoration line-through text-sm">$40</span>
      </div>
      <Badge className="text-xs ">50% off</Badge>
     </div>
    </div>
    <motion.div
     className="flex gap-3 [&_button]:cursor-pointer overflow-hidden"
     variants={cardButtonsWrapVariants}>
     <MotionButton motionVariants={cardButtonVariants}>Buy Now</MotionButton>
     <MotionButton motionVariants={cardButtonVariants} variant={"outline"}>
      <ShoppingCartIcon />
      Add to Cart
     </MotionButton>
     <TooltipWrapper content="Quick view" side="right">
      <MotionButton
       motionVariants={cardButtonVariants}
       variant="outline"
       size="icon"
       asChild>
       <Link href="/">
        <EyeIcon />
       </Link>
      </MotionButton>
     </TooltipWrapper>
    </motion.div>
   </motion.div>
   <motion.div
    className="absolute right-3 top-4 [&_button]:cursor-pointer flex flex-col gap-1 z-10"
    variants={cardButtonsWrapVariants}>
    <TooltipWrapper content="Add to wishlist" side="right">
     <MotionButton
      motionVariants={cardButtonVariants}
      variant={"outline"}
      size={"icon"}>
      <HeartIcon />
     </MotionButton>
    </TooltipWrapper>
    <TooltipWrapper content="Compare" side="right">
     <MotionButton
      motionVariants={cardButtonVariants}
      variant={"outline"}
      size={"icon"}>
      <ScaleIcon />
     </MotionButton>
    </TooltipWrapper>
   </motion.div>
  </motion.div>
 );
};

export default ProductCard;
