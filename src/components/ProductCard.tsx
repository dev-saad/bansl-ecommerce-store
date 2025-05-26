"use client";

import { breakpoints } from "@/enums/screenSizes";
import { useBreakpoint } from "@/hooks/breakpoints";
import useIsTouchDevice from "@/hooks/isTouchDevice";
import useRemoveHash from "@/hooks/removeHash";
import { useOutsideClick } from "@/hooks/use-outside-click";
import { currency, productLink } from "@/lib/config";
import { buttonVariants } from "@/lib/framerVariants";
import { cn, discountPercent } from "@/lib/utils";
import { ProductType } from "@/types/product";
import {
 EyeIcon,
 HeartIcon,
 ScaleIcon,
 ShoppingCartIcon,
 Star,
 StarIcon,
 XIcon,
} from "lucide-react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Counter from "./Counter";
import Img from "./Image";
import MotionButton from "./motion-elements/MotionButton";
import TooltipWrapper from "./TooltipWrapper";
import { Badge } from "./ui/badge";
import {
 Carousel,
 CarouselContent,
 CarouselItem,
 CarouselNext,
 CarouselPrevious,
 Gradient,
} from "./ui/carousel";
import { Separator } from "./ui/separator";

const ProductCard = ({
 name,
 description,
 images,
 price,
 offerPrice,
 id,
 className,
}: ProductType & { className?: string }) => {
 const [active, setActive] = useState<boolean | null>(false);
 const [activeImg, setActiveImg] = useState(0);
 const cardRef = useRef<HTMLDivElement | null>(null);
 const removeHash = useRemoveHash();
 const isTouch = useIsTouchDevice();
 const isTablet = useBreakpoint(breakpoints.MD);
 const isMobile = useBreakpoint(breakpoints.SM);
 const searchParam = useSearchParams();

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

 useEffect(() => {
  function onKeyDown(event: KeyboardEvent) {
   if (event.key === "Escape") {
    setActive(false);
    removeHash();
   }
  }

  if (active) {
   document.body.style.overflow = "hidden";
  } else {
   document.body.style.overflow = "auto";
  }

  window.addEventListener("keydown", onKeyDown);
  return () => window.removeEventListener("keydown", onKeyDown);
 }, [active, removeHash]);

 useOutsideClick(cardRef as React.RefObject<HTMLDivElement>, () => {
  setActive(false);
  removeHash();
 });

 useEffect(() => {
  setActive(!!window.location.hash && window.location.hash === `#${id}`);
 }, [id, searchParam]);

 useEffect(() => {
  // removeHash();
 }, []);

 return (
  <>
   <AnimatePresence>
    {active && (
     <m.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/20 h-full w-full z-50"
     />
    )}
   </AnimatePresence>
   <AnimatePresence>
    {active ? (
     <m.div
      className="fixed h-dvh inset-0 z-[100] flex justify-center items-center p-5 md:p-10 w-full will-change-transform"
      layout>
      <m.div
       layoutId={`card-${name}-${id}`}
       className="w-full max-w-[1200px] h-full md:max-h-[600px] bg-background p-3 md:p-5 rounded-lg flex flex-col md:flex-row items-start gap-3 md:gap-10 relative will-change-transform"
       ref={cardRef}>
       <MotionButton
        size="icon"
        mainClass="absolute -top-3 -right-3 md:top-2 md:right-2 z-10"
        className="max-md:size-8 cursor-pointer"
        onClick={() => {
         removeHash();
         setActive(false);
        }}>
        <XIcon />
       </MotionButton>
       <m.div className="flex flex-col sm:flex-row-reverse md:flex-col flex-1 h-full w-full max-h-1/2 md:max-h-full md:max-w-1/2 gap-2">
        <m.div
         className="w-full flex-1 will-change-transform"
         layoutId={`image-${name}-${id}`}>
         <AnimatePresence mode="popLayout">
          <Img
           key={activeImg}
           initial={{ y: -10, opacity: 0 }}
           animate={{ y: 0, opacity: 1 }}
           exit={{ y: -10, opacity: 0 }}
           transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 },
           }}
           src={images[activeImg]}
           alt="Banner Image"
          />
         </AnimatePresence>
        </m.div>
        <m.div
         initial={{
          opacity: 0,
         }}
         animate={{
          opacity: 1,
         }}
         exit={{
          opacity: 0,
         }}
         className="w-full max-w-full sm:max-w-[120px] md:max-w-full sm:h-full md:h-auto">
         <Carousel
          opts={{
           align: "start",
          }}
          orientation={isTablet || !isMobile ? "horizontal" : "vertical"}
          className="max-md:[&>div]:first:h-full sm:h-full md:h-auto">
          <CarouselContent className="p-2 md:pr-4 md:-ml-2.5 md:mr-2 max-md:-mt-1 max-md:mb-1.5 max-md:h-full max-sm:mb-0 mx-sm:pl-1 max-sm:mt-0 max-sm:h-auto max-sm:-ml-1 max-sm:mr-1.5 max-sm:py-1.5">
           {images.map((img, index) => (
            <CarouselItem
             key={index}
             className="basis-1/3 sm:basis-1/4 md:basis-1/5 pl-1.5 sm:pl-0 md:pl-2 max-md:pt-2 max-sm:pt-0">
             <Img
              className={cn(
               "relative h-[70px] sm:h-[100px] md:h-[60px] lg:h-[100px] w-full rounded-lg overflow-hidden cursor-pointer hover:opacity-90 ring-2 ring-transparent duration-300 transition-shadow",
               activeImg === index && "ring-primary"
              )}
              onClick={() => setActiveImg(index)}
              {...buttonVariants}
              src={img}
              alt="Banner Image"
             />
            </CarouselItem>
           ))}
          </CarouselContent>
          <CarouselNext className="-right-3 sm:-bottom-2 md:bottom-1/2 sm:right-0 md:-right-4"></CarouselNext>
          <CarouselPrevious className="-left-2 sm:-top-3 md:top-1/2 sm:left-1/2 md:-left-4"></CarouselPrevious>
          <Gradient />
         </Carousel>
        </m.div>
       </m.div>
       <m.div
        className="flex-1 w-full h-full md:max-w-1/2 will-change-transform"
        layoutId={`cardContent-${name}-${id}`}>
        <m.div className="bg-background w-full h-full py-5 md:py-8 px-4 sm:px-8 md:px-6 2xl:px-10 rounded-lg shadow-xl flex flex-col items-start gap-3 md:gap-5 duration-300 origin-bottom overflow-hidden ring ring-primary/10">
         <m.div
          className="flex flex-col gap-2 md:gap-5 w-full will-change-transform"
          layoutId={`cardContent1-${name}-${id}`}>
          <div className="flex flex-col gap-2 md:gap-5 ">
           <div className="flex justify-between gap-2 w-full flex-wrap">
            <div className="flex flex-col gap-1">
             <m.h5
              className="text-2xl md:text-3xl font-semibold will-change-transform"
              layoutId={`title-${name}-${id}`}>
              {name}
             </m.h5>
             <m.div
              className="flex items-center gap-2"
              initial={{
               opacity: 0,
              }}
              animate={{
               opacity: 1,
              }}
              exit={{
               opacity: 0,
              }}>
              <div className="flex">
               {[...Array(5)].map((_, index) => (
                <StarIcon
                 key={index}
                 className={cn("text-primary size-4 md:size-5")}
                />
               ))}
              </div>
              <span className="text-sm md:text-base">No reviews</span>
             </m.div>
            </div>
            <m.div
             className="[&_button]:cursor-pointer flex gap-1 z-10 will-change-transform"
             layoutId={`extra-${name}-${id}`}>
             <m.div layoutId={`fav-${name}-${id}`}>
              <TooltipWrapper content="Add to wishlist" side="top">
               <MotionButton
                variant={"outline"}
                size={"icon"}
                className="max-md:size-8">
                <HeartIcon />
               </MotionButton>
              </TooltipWrapper>
             </m.div>
             <m.div
              className="will-change-transform"
              layoutId={`compare-${name}-${id}`}>
              <TooltipWrapper content="Compare" side="top">
               <MotionButton
                variant={"outline"}
                size={"icon"}
                className="max-md:size-8">
                <ScaleIcon />
               </MotionButton>
              </TooltipWrapper>
             </m.div>
            </m.div>
           </div>
           <m.div
            className="flex items-center will-change-transform"
            layoutId={`priceWrapper-${name}-${id}`}>
            <m.div
             className="flex gap-1 items-center [&_>_span]:leading-tight [&_>_span]:font-medium will-change-transform"
             layoutId={`price-${name}-${id}`}>
             {offerPrice && (
              <span className="text-xl md:text-2xl">
               {currency}
               {offerPrice}
              </span>
             )}
             <span
              className={cn(
               "text-xl md:text-2xl",
               offerPrice && "decoration line-through text-base md:text-lg"
              )}>
              {currency}
              {price}
             </span>
            </m.div>
            {offerPrice && (
             <m.div layoutId={`offer-${name}-${id}`}>
              <Badge className="text-xs md:text-sm ml-2 will-change-transform">
               {discountPercent(offerPrice, price)}% off
              </Badge>
             </m.div>
            )}
           </m.div>
          </div>
          <m.p
           layoutId={`description-${name}-${id}`}
           className="text-sm md:text-base text-muted-foreground line-clamp-3 md:line-clamp-4 will-change-transform">
           {description}
          </m.p>
         </m.div>
         <Separator />
         <Counter
          layout
          initial={{
           opacity: 0,
          }}
          animate={{
           opacity: 1,
          }}
          exit={{
           opacity: 0,
          }}
          className="will-change-transform"
         />
         <m.div
          className="flex gap-3 sm:gap-1 md:gap-3 2xl:gap-3 [&_button]:cursor-pointer flex-wrap will-change-transform"
          layoutId={`buttonWrapper-${name}-${id}`}>
          <MotionButton
           hoverEffect="shake"
           size={isTablet ? "lg" : "default"}
           layoutId={`buy-${name}-${id}`}
           className="will-change-transform">
           Buy Now
          </MotionButton>
          <MotionButton
           variant={"outline"}
           size={isTablet ? "lg" : "default"}
           hoverEffect="shake"
           layoutId={`addToCart-${name}-${id}`}
           className="will-change-transform">
           <ShoppingCartIcon />
           Add to Cart
          </MotionButton>
         </m.div>
        </m.div>
       </m.div>
      </m.div>
     </m.div>
    ) : null}
   </AnimatePresence>
   <m.div
    className={cn(
     "relative group w-full aspect-17/19 flex flex-col gap-2 will-change-transform shadow-[0px_4px_20px_0px] shadow-foreground/8 ring-2 ring-primary/10 p-2 rounded-lg",
     isTouch && "aspect-16/19",
     className
    )}
    whileHover={"animate"}
    initial={"default"}
    exit={"default"}
    layoutId={`card-${name}-${id}`}
    layout>
    <m.div
     layoutId={`image-${name}-${id}`}
     className="w-full flex-1 will-change-transform">
     <Link
      href={productLink(name, id)}
      className="block relative w-full h-full">
      {images?.slice(0, 2)?.map((img, index) => (
       <Img
        className={`w-full h-full absolute top-0 rounded-lg overflow-hidden ${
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
       "bg-background w-full py-3 px-6 @xl:px-4 @2xl:px-6 @6xl:px-3 @6lx:py-2 xl:py-2 @7xl:px-6 @7xl:py-3 sm:px-3 md:px-6 rounded-md shadow-md flex flex-col items-center origin-top overflow-hidden ring ring-primary/10",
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
        <Link href={productLink(name, id)}>
         <m.h5
          className="text-lg font-medium line-clamp-1 will-change-transform"
          layoutId={`title-${name}-${id}`}>
          {name}
         </m.h5>
        </Link>
        <m.p
         className="text-base text-muted-foreground line-clamp-2 will-change-transform"
         layoutId={`description-${name}-${id}`}>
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
         {offerPrice && (
          <span className="font-medium text-lg">
           {currency}
           {offerPrice}
          </span>
         )}
         <span
          className={cn(
           "text-lg font-medium",
           offerPrice && "decoration line-through text-sm"
          )}>
          {currency}
          {price}
         </span>
        </m.div>
        {offerPrice && (
         <m.div
          layoutId={`offer-${name}-${id}`}
          className="will-change-transform">
          <Badge className="text-xs">
           {discountPercent(offerPrice, price)}% off
          </Badge>
         </m.div>
        )}
       </m.div>
      </div>
      <m.div
       className={cn(
        "flex gap-3 @xl:gap-1 sm:gap-1 md:gap-3 @2xl:gap-3 [&_button]:cursor-pointer will-change-transform",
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
          "!opacity-100 !transform !translate-y-0 will-change-transform"
        )}>
        <ShoppingCartIcon />
        Add to Cart
       </MotionButton>
       <TooltipWrapper content="Quick view" side="right">
        <MotionButton
         motionVariants={cardButtonVariants}
         variant="outline"
         size="icon"
         onClick={() => setActive(!active)}
         asChild
         mainClass={cn(isTouch && "!opacity-100 !transform !translate-y-0")}>
         <Link href={`#${id}`} scroll={false}>
          <EyeIcon />
         </Link>
        </MotionButton>
       </TooltipWrapper>
      </m.div>
     </m.div>
    </m.div>
    <m.div
     className="absolute right-3 top-4 [&_button]:cursor-pointer flex flex-col gap-1 z-10 will-change-transform"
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
    </m.div>
    <Badge className="absolute top-4 left-3 z-10">
     <Star />
     <span>5</span>
    </Badge>
   </m.div>
  </>
 );
};

export default ProductCard;
