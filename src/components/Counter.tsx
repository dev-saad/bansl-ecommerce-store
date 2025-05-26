"use client";

import { MinusIcon, PlusIcon } from "lucide-react";
import { HTMLMotionProps } from "motion/react";
import * as m from "motion/react-m";
import { useState } from "react";
import MotionButton from "./motion-elements/MotionButton";
import MotionCounter from "./motion-elements/MotionCounter";

const Counter = ({
 ...props
}: Omit<HTMLMotionProps<"div">, "dragControls">) => {
 const [quantity, setQuantity] = useState(1);
 return (
  <m.div className="flex flex-col gap-2" {...props}>
   <span className="text-sm md:text-base font-medium">Quantity:</span>
   <div className="flex items-center">
    <MotionButton
     variant="outline"
     className="cursor-pointer max-md:size-8"
     size="icon"
     onClick={() => setQuantity((prev) => (prev > 1 ? prev - 1 : 1))}>
     <MinusIcon />
    </MotionButton>
    <MotionCounter value={quantity}>
     <span className="text-base md:text-lg font-medium mx-2 w-7 text-center will-change-transform block">
      {quantity}
     </span>
    </MotionCounter>
    <MotionButton
     variant="outline"
     className="cursor-pointer max-md:size-8"
     size="icon"
     onClick={() => setQuantity((prev) => prev + 1)}>
     <PlusIcon />
    </MotionButton>
   </div>
  </m.div>
 );
};

export default Counter;
