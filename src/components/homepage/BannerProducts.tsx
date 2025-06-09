import { cn } from "@/lib/utils";
import { ProductType } from "@/types/product";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useState } from "react";
import Img from "../Image";

const BannerProducts = ({
 products,
 className,
 ...props
}: {
 products: ProductType[];
 className?: string;
}) => {
 const [activeProduct, setActiveProduct] = useState(0);
 const [isHovered, setIsHovered] = useState(false);
 const positionPrice = [
  "left-[30%] top-[34%]",
  "top-[32%] left-[30%]",
  "top-[14%] left-[45%]",
  "top-[38%] left-[30%]",
  "top-[8%] left-[26%]",
  "top-[37%] left-[26%]",
  "top-[10%] left-[38%]",
  "top-[10%] left-[30%]",
  "top-[10%] left-[39%]",
  "top-[13%] left-[35%]",
 ];
 const positionName = [
  "top-[50%] left-[60%]",
  "top-[50%] left-[76%]",
  "top-[50%] left-[60%]",
  "top-[65%] left-[60%]",
  "top-[59%] left-[65%]",
  "top-[66%] left-[65%]",
  "top-[60%] left-[66%]",
  "top-[60%] left-[67%]",
  "top-[60%] left-[68%]",
  "top-[60%] left-[69%]",
 ];
 useEffect(() => {
  if (!isHovered) {
   const interval = setInterval(() => {
    setActiveProduct((prev) => (prev === products.length - 1 ? 0 : prev + 1));
   }, 10000);
   return () => clearInterval(interval); // cleanup on unmount
  }
 }, [isHovered]);
 const staggerParent = {
  initial: {
   opacity: 0,
  },
  animate: {
   opacity: 1,
   transition: {
    staggerChildren: 0.2,
    delayChildren: 0.5,
   },
  },
 };
 const dotVariant = {
  initial: {
   scale: 0,
  },
  animate: {
   scale: 1,
  },
 };
 const lineWVariant = {
  initial: {
   scaleX: 0,
  },
  animate: {
   scaleX: 1,
  },
 };
 const lineHVariant = {
  initial: {
   scaleY: 0,
  },
  animate: {
   scaleY: 1,
  },
 };
 const dataVariant = {
  initial: {
   x: 10,
   opacity: 0,
  },
  animate: {
   x: 0,
   opacity: 1,
  },
 };
 return (
  <div
   className={cn(
    "flex-1 w-full min-w-[300px] max-w-[420px] lg:max-w-[600px]",
    className
   )}
   {...props}>
   <AnimatePresence mode="popLayout">
    <div
     className="w-full aspect-square relative"
     onClick={() =>
      setActiveProduct((prev) => (prev === products.length - 1 ? 0 : prev + 1))
     }
     onMouseOver={() => setIsHovered(true)}
     onMouseOut={() => setIsHovered(false)}
     key={activeProduct}>
     <Img
      src={products[activeProduct]?.image_path}
      alt="img"
      initial={{
       opacity: 0,
       transition: {
        duration: 0.5,
        delay: 0.3,
       },
      }}
      animate={{
       opacity: 1,
       transition: {
        duration: 0.5,
        delay: 0.3,
       },
      }}
      exit={{
       opacity: 0,
       transition: {
        duration: 0.5,
        delay: 0.3,
       },
      }}
     />
     <m.div
      className={cn("absolute", positionName[activeProduct])}
      initial="initial"
      animate="animate"
      exit="initial"
      variants={staggerParent}>
      <m.div
       className="absolute left-0 -top-[3px] w-2 rounded-full aspect-square bg-white"
       variants={dotVariant}
      />
      <m.div
       className="w-12 h-0.5 bg-white origin-left"
       variants={lineWVariant}
      />
      <m.div
       className="h-15 w-0.5 bg-white ml-auto origin-top -rotate-13"
       variants={lineHVariant}
      />
      <m.span
       className="absolute top-full -right-9 w-max text-sm bg-white px-2 py-1 rounded-xs font-medium -translate-y-1"
       variants={dataVariant}>
       {products[activeProduct]?.name}
      </m.span>
     </m.div>
     <m.div
      className={cn(
       "absolute flex flex-col-reverse",
       positionPrice[activeProduct]
      )}
      initial="initial"
      animate="animate"
      exit="initial"
      variants={staggerParent}>
      <m.div
       className="absolute -right-[3px] -bottom-[3px] w-2 rounded-full aspect-square bg-white"
       variants={dotVariant}
      />
      <m.div
       className="h-10 w-0.5 bg-white ml-auto origin-bottom"
       variants={lineHVariant}
      />
      <m.div
       className="w-16 h-0.5 bg-white mb-auto origin-right"
       variants={lineWVariant}
      />
      <m.span
       className="absolute -top-3 w-max text-sm bg-white px-2 py-1 rounded-xs right-full font-medium"
       variants={dataVariant}>
       ${products[activeProduct]?.price}
      </m.span>
     </m.div>
    </div>
   </AnimatePresence>
  </div>
 );
};

export default BannerProducts;
