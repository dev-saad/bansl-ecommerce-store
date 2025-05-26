"use client";

import { buttonVariants } from "@/lib/framerVariants";
import { cn } from "@/lib/utils";
import { ProductType } from "@/types/product";
import { AnimatePresence } from "motion/react";
import { useState } from "react";
import Img from "../Image";
import {
 Carousel,
 CarouselContent,
 CarouselItem,
 CarouselNext,
 CarouselPrevious,
 Gradient,
} from "../ui/carousel";

const ProductCarousel = ({ images }: ProductType) => {
 const [activeImg, setActiveImg] = useState(images[0]);
 return (
  <div className="w-full flex flex-col gap-2">
   <AnimatePresence mode="popLayout">
    <Img
     src={activeImg}
     key={activeImg}
     alt="Product Image"
     className="w-full aspect-17/12 lg:aspect-16/12"
     initial={{ y: -10, opacity: 0 }}
     animate={{ y: 0, opacity: 1 }}
     exit={{ y: -10, opacity: 0 }}
     transition={{
      x: { type: "spring", stiffness: 300, damping: 30 },
      opacity: { duration: 0.2 },
     }}
    />
   </AnimatePresence>
   <div>
    <Carousel>
     <CarouselContent className="-ml-2 p-1 mr-1">
      {images.map((img, index) => (
       <CarouselItem
        key={index}
        className={cn("basis-1/4 aspect-3/2 pl-2")}
        onClick={() => setActiveImg(img)}>
        <Img
         src={img}
         alt="Product"
         className={cn(
          "cursor-pointer border-2 border-transparent duration-300 transition-colors",
          activeImg === img && "border-primary"
         )}
         {...buttonVariants}
        />
       </CarouselItem>
      ))}
     </CarouselContent>
     <CarouselNext />
     <CarouselPrevious />
     <Gradient />
    </Carousel>
   </div>
  </div>
 );
};

export default ProductCarousel;
