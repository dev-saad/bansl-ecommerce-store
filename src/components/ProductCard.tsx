"use client";

import useIsTouchDevice from "@/hooks/isTouchDevice";
import useRemoveHash from "@/hooks/removeHash";
import { useOutsideClick } from "@/hooks/use-outside-click";
import { currency } from "@/lib/config";
import { buttonVariants } from "@/lib/framerVariants";
import { cn, discountPercent } from "@/lib/utils";
import { ProductType } from "@/types/product";
import {
 EyeIcon,
 HeartIcon,
 MinusIcon,
 PlusIcon,
 ScaleIcon,
 ShoppingCartIcon,
 Star,
 StarIcon,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import MotionButton from "./motion-elements/MotionButton";
import MotionCounter from "./motion-elements/MotionCounter";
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
}: ProductType) => {
 const [active, setActive] = useState<boolean | null>(false);
 const [quantity, setQuantity] = useState(1);
 const [activeImg, setActiveImg] = useState(0);
 const cardRef = useRef<HTMLDivElement | null>(null);
 const removeHash = useRemoveHash();
 const isTouch = useIsTouchDevice();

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
 }, [id]);

 return (
  <>
   <AnimatePresence>
    {active && (
     <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/20 h-full w-full z-50"
     />
    )}
   </AnimatePresence>
   <AnimatePresence>
    {active ? (
     <motion.div
      className="fixed h-dvh inset-0 z-[100] flex justify-center items-center"
      layout>
      <motion.div
       layoutId={`card-${name}-${id}`}
       className="w-full max-w-[1200px] h-[600px] bg-background px-5 py-5 rounded-xl flex items-start gap-10"
       ref={cardRef}>
       <motion.div className="flex flex-col flex-1 h-full max-w-1/2 gap-2">
        <motion.div className="w-full flex-1" layoutId={`image-${name}-${id}`}>
         <AnimatePresence mode="popLayout">
          <motion.div
           className={`w-full h-full rounded-xl overflow-hidden relative`}
           key={activeImg}
           initial={{ y: -10, opacity: 0 }}
           animate={{ y: 0, opacity: 1 }}
           exit={{ y: -10, opacity: 0 }}
           transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 },
           }}>
           <Image
            src={images[activeImg]}
            alt="Banner Image"
            fill
            objectFit="cover"
            objectPosition="center"
           />
          </motion.div>
         </AnimatePresence>
        </motion.div>
        <motion.div
         initial={{
          opacity: 0,
         }}
         animate={{
          opacity: 1,
         }}
         exit={{
          opacity: 0,
         }}
         className="w-full">
         <Carousel
          opts={{
           align: "start",
          }}
          className="">
          <CarouselContent className="p-2 pr-4 -ml-2.5 mr-2">
           {images.map((img, index) => (
            <CarouselItem key={index} className="basis-1/5 pl-2">
             <motion.div
              className={cn(
               "relative h-[100px] w-full rounded-lg overflow-hidden cursor-pointer hover:opacity-90 ring-2 ring-transparent duration-300 transition-shadow",
               activeImg === index && "ring-primary"
              )}
              onClick={() => setActiveImg(index)}
              variants={buttonVariants}
              initial="initial"
              whileHover="hover"
              whileTap="tap">
              <Image
               src={img}
               alt="Banner Image"
               fill
               objectFit="cover"
               objectPosition="center"
              />
             </motion.div>
            </CarouselItem>
           ))}
          </CarouselContent>
          <CarouselNext className="-right-4"></CarouselNext>
          <CarouselPrevious className="-left-4"></CarouselPrevious>
          <Gradient />
         </Carousel>
        </motion.div>
       </motion.div>
       <motion.div
        className="flex-1 w-full h-full max-w-1/2"
        layoutId={`cardContent-${name}-${id}`}>
        <motion.div className="bg-primary-foreground w-full h-full py-8 px-6 sm:px-3 md:px-6 2xl:px-10 rounded-lg shadow-xl flex flex-col items-start gap-5 duration-300 origin-bottom overflow-hidden ring ring-primary/10">
         <motion.div
          className="flex flex-col gap-5"
          layoutId={`cardContent1-${name}-${id}`}>
          <div className="flex flex-col gap-1">
           <motion.h5
            className="text-3xl font-semibold"
            layoutId={`title-${name}-${id}`}>
            {name}
           </motion.h5>
           <motion.div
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
              <StarIcon key={index} className={cn("text-primary size-5")} />
             ))}
            </div>
            <span className="text-base">No reviews</span>
           </motion.div>
          </div>
          <motion.div
           className="flex items-center"
           layoutId={`priceWrapper-${name}-${id}`}>
           <motion.div
            className="flex gap-1 items-center [&_>_span]:leading-tight [&_>_span]:font-medium"
            layoutId={`price-${name}-${id}`}>
            {offerPrice && (
             <span className="text-2xl">
              {currency}
              {offerPrice}
             </span>
            )}
            <span
             className={cn(
              "text-2xl",
              offerPrice && "decoration line-through text-lg"
             )}>
             {currency}
             {price}
            </span>
           </motion.div>
           {offerPrice && (
            <motion.div layoutId={`offer-${name}-${id}`}>
             <Badge className="text-sm ml-2">
              {discountPercent(offerPrice, price)}% off
             </Badge>
            </motion.div>
           )}
          </motion.div>
          <motion.p
           layoutId={`description-${name}-${id}`}
           className="text-base text-muted-foreground line-clamp-4">
           {description}
          </motion.p>
         </motion.div>
         <Separator />
         <motion.div
          className="flex flex-col gap-2"
          layout
          initial={{
           opacity: 0,
          }}
          animate={{
           opacity: 1,
          }}
          exit={{
           opacity: 0,
          }}>
          <span className="text-base font-medium">Quantity:</span>
          <div className="flex items-center">
           <MotionButton
            variant="outline"
            className="cursor-pointer"
            size="icon"
            onClick={() => setQuantity((prev) => (prev > 1 ? prev - 1 : 1))}>
            <MinusIcon />
           </MotionButton>
           <MotionCounter value={quantity}>
            <span className="text-lg font-medium mx-2 w-7 text-center will-change-transform block">
             {quantity}
            </span>
           </MotionCounter>
           <MotionButton
            variant="outline"
            className="cursor-pointer"
            size="icon"
            onClick={() => setQuantity((prev) => prev + 1)}>
            <PlusIcon />
           </MotionButton>
          </div>
         </motion.div>
         <motion.div
          className="flex gap-3 sm:gap-1 md:gap-3 2xl:gap-3 [&_button]:cursor-pointer"
          variants={cardButtonsWrapVariants}>
          <MotionButton
           motionVariants={cardButtonVariants}
           hoverEffect="shake"
           size="lg"
           layoutId={`buy-${name}-${id}`}>
           Buy Now
          </MotionButton>
          <MotionButton
           motionVariants={cardButtonVariants}
           variant={"outline"}
           size={"lg"}
           hoverEffect="shake"
           layoutId={`addToCart-${name}-${id}`}>
           <ShoppingCartIcon />
           Add to Cart
          </MotionButton>
         </motion.div>
         <motion.div
          className="[&_button]:cursor-pointer flex gap-1 z-10 mt-auto ml-auto"
          variants={cardButtonsWrapVariants}
          layoutId={`extra-${name}-${id}`}>
          <motion.div layoutId={`fav-${name}-${id}`}>
           <TooltipWrapper content="Add to wishlist" side="right">
            <MotionButton
             motionVariants={cardButtonVariants}
             variant={"outline"}
             size={"icon"}>
             <HeartIcon />
            </MotionButton>
           </TooltipWrapper>
          </motion.div>
          <motion.div layoutId={`compare-${name}-${id}`}>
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
        </motion.div>
       </motion.div>
      </motion.div>
     </motion.div>
    ) : null}
   </AnimatePresence>
   <motion.div
    className="relative group w-full aspect-7/8"
    whileHover={"animate"}
    whileInView={isTouch ? "animate" : "default"}
    viewport={{
     once: false,
     amount: 1,
    }}
    initial={active ? "animate" : "default"}
    exit={active ? "animate" : "default"}
    layoutId={`card-${name}-${id}`}
    layout
    layoutDependency={active}>
    <motion.div layoutId={`image-${name}-${id}`} className="w-full h-full">
     <Link href="/">
      {images.slice(0, 2).map((img, index) => (
       <motion.div
        className={`w-full aspect-10/9 absolute top-0 rounded-xl overflow-hidden ${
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
      {images.map((img, index) => (
       <motion.div
        className={`w-full aspect-10/9 absolute top-0 rounded-xl overflow-hidden ${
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
     </Link>
    </motion.div>
    <motion.div
     className="z-20 absolute bottom-0 left-1/2 -translate-x-1/2 -translate-y-[10%] w-[95%]"
     layoutId={`cardContent-${name}-${id}`}>
     <motion.div className="bg-primary-foreground w-full py-3 px-6 sm:px-3 md:px-6 2xl:px-6 rounded-lg shadow-xl flex flex-col items-center gap-0 group-hover:gap-3 duration-300 origin-bottom overflow-hidden ring ring-primary/10">
      <div className="flex justify-between w-full gap-3">
       <motion.div layoutId={`cardContent1-${name}-${id}`}>
        <Link href="/">
         <motion.h5
          className="text-lg font-medium line-clamp-1"
          layoutId={`title-${name}-${id}`}>
          {name}
         </motion.h5>
        </Link>
        <motion.p
         className="text-base text-muted-foreground line-clamp-2"
         layoutId={`description-${name}-${id}`}>
         {description}
        </motion.p>
       </motion.div>
       <motion.div
        className="flex flex-col items-center"
        layoutId={`priceWrapper-${name}-${id}`}>
        <span className="text-sm font-medium">Price:</span>
        <motion.div
         className="flex gap-1 items-center [&_>_span]:leading-tight mb-1"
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
        </motion.div>
        {offerPrice && (
         <motion.div layoutId={`offer-${name}-${id}`}>
          <Badge className="text-xs">
           {discountPercent(offerPrice, price)}% off
          </Badge>
         </motion.div>
        )}
       </motion.div>
      </div>
      <motion.div
       className="flex gap-3 sm:gap-1 md:gap-3 2xl:gap-3 [&_button]:cursor-pointer"
       variants={cardButtonsWrapVariants}>
       <MotionButton
        layoutId={`buy-${name}-${id}`}
        motionVariants={cardButtonVariants}
        hoverEffect="shake">
        Buy Now
       </MotionButton>
       <MotionButton
        motionVariants={cardButtonVariants}
        variant={"outline"}
        hoverEffect="shake"
        layoutId={`addToCart-${name}-${id}`}>
        <ShoppingCartIcon />
        Add to Cart
       </MotionButton>
       <TooltipWrapper content="Quick view" side="right">
        <MotionButton
         motionVariants={cardButtonVariants}
         variant="outline"
         size="icon"
         onClick={() => setActive(!active)}
         asChild>
         <Link href={`#${id}`} scroll={false}>
          <EyeIcon />
         </Link>
        </MotionButton>
       </TooltipWrapper>
      </motion.div>
     </motion.div>
    </motion.div>
    <motion.div
     className="absolute right-3 top-4 [&_button]:cursor-pointer flex flex-col gap-1 z-10"
     variants={cardButtonsWrapVariants}
     layoutId={`extra-${name}-${id}`}>
     <motion.div layoutId={`fav-${name}-${id}`}>
      <TooltipWrapper content="Add to wishlist" side="right">
       <MotionButton
        motionVariants={cardButtonVariants}
        variant={"outline"}
        size={"icon"}>
        <HeartIcon />
       </MotionButton>
      </TooltipWrapper>
     </motion.div>
     <motion.div layoutId={`compare-${name}-${id}`}>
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
    <Badge className="absolute top-4 left-3 z-10">
     <Star />
     <span>5</span>
    </Badge>
   </motion.div>
  </>
 );
};

export default ProductCard;
