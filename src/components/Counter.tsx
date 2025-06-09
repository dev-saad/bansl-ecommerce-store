"use client";

import { cn } from "@/lib/utils";
import { MinusIcon, PlusIcon } from "lucide-react";
import { HTMLMotionProps } from "motion/react";
import * as m from "motion/react-m";
import { useState } from "react";
import MotionButton from "./motion-elements/MotionButton";
import MotionCounter from "./motion-elements/MotionCounter";

const Counter = ({
 className,
 size,
 defaultQuantity = 1,
 onQuantityChange,
 ...props
}: Omit<HTMLMotionProps<"div">, "dragControls"> & {
 size?: "sm";
 defaultQuantity?: number;
 onQuantityChange?: (qty: number) => void;
}) => {
 const [quantity, setQuantity] = useState(defaultQuantity);
 // Helper to handle both setState and custom function
 const handleChange = (newQty: number) => {
  setQuantity(newQty);
  onQuantityChange?.(newQty);
 };
 return (
  <m.div className={cn("flex flex-col gap-3", className)} {...props}>
   <span
    className={cn(
     "text-sm md:text-base font-medium",
     size === "sm" && "hidden"
    )}>
    Quantity:
   </span>
   <div className="flex items-center">
    <MotionButton
     variant="outline"
     className={cn("cursor-pointer max-md:size-8", size === "sm" && "size-7")}
     size="icon"
     onClick={() => handleChange(quantity > 1 ? quantity - 1 : 1)}>
     <MinusIcon />
    </MotionButton>
    <MotionCounter value={quantity}>
     <span
      className={cn(
       "text-base md:text-lg font-medium mx-2 w-7 text-center will-change-transform block",
       size === "sm" && "w-5 md:text-md"
      )}>
      {quantity}
     </span>
    </MotionCounter>
    <MotionButton
     variant="outline"
     className={cn("cursor-pointer max-md:size-8", size === "sm" && "size-7")}
     size="icon"
     onClick={() => handleChange(quantity + 1)}>
     <PlusIcon />
    </MotionButton>
   </div>
  </m.div>
 );
};

export default Counter;
