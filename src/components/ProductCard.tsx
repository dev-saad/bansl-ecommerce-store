"use client";

import { handleAddToCart } from "@/actions/addToCart";
import useIsTouchDevice from "@/hooks/isTouchDevice";
import { currency, productLink } from "@/lib/config";
import { cardVariants } from "@/lib/framerVariants";
import { cn, discountPercent } from "@/lib/utils";
import { ProductType } from "@/types/product";
import {
 EyeIcon,
 HeartIcon,
 ScaleIcon,
 ShoppingCartIcon,
 Star,
} from "lucide-react";
import * as m from "motion/react-m";
import Link from "next/link";
import { useState } from "react";
import Img from "./Image";
import MotionButton from "./motion-elements/MotionButton";
import ProductPopover from "./ProductPopover";
import TooltipWrapper from "./TooltipWrapper";
import { Badge } from "./ui/badge";

const ProductCard = (
 product: ProductType & { className?: string; index?: number }
) => {
 const {
  name,
  description,
  image_path,
  price,
  discount_price,
  id,
  className,
  sku,
 } = product;
 const isTouch = useIsTouchDevice();
 const images: string[] = Array.isArray(image_path) ? image_path : [image_path];
 const [showPopover, setShowPopover] = useState(false);

 const cardButtonsWrapVariants = {
  default: {
   opacity: 0,
   height: 0,
  },
  animate: {
   opacity: 1,
   height: "auto",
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

 return (
  <>
   <ProductPopover
    {...product}
    isActive={showPopover}
    setIsActive={setShowPopover}
   />
   <m.div
    className="w-full aspect-15/19"
    layoutId={`card-${name}-${id}`}
    layout
    variants={cardVariants}>
    <m.div
     className={cn(
      "relative group w-full h-full flex flex-col gap-2 will-change-transform shadow-[0px_4px_20px_0px] shadow-foreground/8 ring-2 ring-primary-foreground p-2 rounded-lg",
      isTouch && "aspect-16/19",
      className
     )}
     whileHover={"animate"}
     initial={"default"}
     exit={"default"}
     variants={{
      default: {
       y: 0,
      },
      animate: {
       y: -10,
      },
     }}
     transition={{
      duration: 0.3,
      type: "tween",
     }}>
     <m.div
      layoutId={`image-${name}-${id}`}
      className="w-full flex-1 will-change-transform">
      <Link
       href={productLink(name, sku)}
       className="block relative w-full h-full">
       {images?.slice(0, 2)?.map((img, index) => (
        <Img
         className={`w-full h-full absolute top-0 rounded-md overflow-hidden ${
          index === 0 && "z-10"
         }`}
         key={index}
         variants={{
          animate: {
           opacity: images.length - 1 > 0 && index === 0 ? 0 : undefined,
          },
         }}
         src={img}
         alt="Banner Image"
        />
       ))}
      </Link>
     </m.div>
     <m.div
      className="w-full z-10 will-change-transform"
      layoutId={`cardContent-${name}-${id}`}>
      <m.div
       className={cn(
        "bg-background w-full py-3 px-6 @xl:px-4 @2xl:px-6 @6xl:px-3 @6lx:py-2 xl:py-2 @7xl:px-6 @7xl:py-3 sm:px-3 md:px-6 rounded-md shadow-md flex flex-col items-center origin-top overflow-hidden ring ring-primary-foreground",
        isTouch && "!gap-3"
       )}
       variants={{
        default: {
         gap: "0px",
        },
        animate: {
         gap: "12px",
        },
       }}>
       <div className="flex justify-between w-full gap-3 will-change-transform">
        <m.div layoutId={`cardContent1-${name}-${id}`}>
         <Link href={productLink(name, sku)}>
          <m.h5
           className="text-lg font-medium line-clamp-1 will-change-transform"
           layoutId={`title-${name}-${id}`}
           title={name}>
           {name}
          </m.h5>
         </Link>
         <m.p
          className="text-base text-muted-foreground line-clamp-2 will-change-transform"
          layoutId={`description-${name}-${id}`}
          title={description}>
          {description}
         </m.p>
        </m.div>
        <m.div
         className="flex flex-col items-center will-change-transform"
         layoutId={`priceWrapper-${name}-${id}`}>
         <span className="text-sm font-medium">Price:</span>
         <m.div
          className="flex gap-1 items-center [&_>_span]:leading-tight mb-1 will-change-transform"
          layoutId={`price-${name}-${id}`}>
          {discount_price && (
           <span className="font-medium text-lg">
            {currency}
            {discount_price}
           </span>
          )}
          <span
           className={cn(
            "text-lg font-medium",
            discount_price && "decoration line-through text-sm"
           )}>
           {currency}
           {price}
          </span>
         </m.div>
         {discount_price && (
          <m.div
           layoutId={`offer-${name}-${id}`}
           className="will-change-transform">
           <Badge className="text-xs">
            {discountPercent(discount_price, price)}% off
           </Badge>
          </m.div>
         )}
        </m.div>
       </div>
       <m.div
        className={cn(
         "flex gap-3 @xl:gap-1 sm:gap-1 md:gap-3 @2xl:gap-3 [&_button]:cursor-pointer will-change-transform w-full",
         isTouch && "!h-auto !opacity-100"
        )}
        variants={cardButtonsWrapVariants}
        layoutId={`buttonWrapper-${name}-${id}`}>
        <MotionButton
         layoutId={`buy-${name}-${id}`}
         motionVariants={cardButtonVariants}
         hoverEffect="shake"
         mainClass={cn(
          isTouch &&
           "!opacity-100 !transform !translate-y-0 will-change-transform"
         )}>
         Buy Now
        </MotionButton>
        <MotionButton
         motionVariants={cardButtonVariants}
         variant={"outline"}
         hoverEffect="shake"
         layoutId={`addToCart-${name}-${id}`}
         mainClass={cn(
          isTouch &&
           "!opacity-100 !transform !translate-y-0 will-change-transform",
          "w-full flex-1"
         )}
         className="w-full"
         onClick={() => handleAddToCart({ ...product, quantity: 1 })}>
         <ShoppingCartIcon />
         Add to Cart
        </MotionButton>
       </m.div>
      </m.div>
     </m.div>
     <m.div
      className="absolute right-4 top-4 [&_button]:cursor-pointer flex flex-col gap-1 z-10 will-change-transform"
      variants={cardButtonsWrapVariants}
      layoutId={`extra-${name}-${id}`}
      layout>
      <m.div layoutId={`fav-${name}-${id}`} className="will-change-transform">
       <TooltipWrapper content="Add to wishlist" side="right">
        <MotionButton
         motionVariants={cardButtonVariants}
         variant={"outline"}
         size={"icon"}>
         <HeartIcon />
        </MotionButton>
       </TooltipWrapper>
      </m.div>
      <m.div
       layoutId={`compare-${name}-${id}`}
       className="will-change-transform">
       <TooltipWrapper content="Compare" side="right">
        <MotionButton
         motionVariants={cardButtonVariants}
         variant={"outline"}
         size={"icon"}>
         <ScaleIcon />
        </MotionButton>
       </TooltipWrapper>
      </m.div>
      <TooltipWrapper content="Quick view" side="right">
       <MotionButton
        motionVariants={cardButtonVariants}
        variant="outline"
        size={"icon"}
        asChild
        mainClass={cn(isTouch && "!opacity-100 !transform !translate-y-0")}
        // onClick={() => setShowPopover(true)}
       >
        <Link href={`#${id}`} scroll={false}>
         <EyeIcon />
        </Link>
       </MotionButton>
      </TooltipWrapper>
     </m.div>
     <Badge className="absolute top-4 left-4 z-10">
      <Star />
      <span>5</span>
     </Badge>
    </m.div>
   </m.div>
  </>
 );
};

export default ProductCard;
