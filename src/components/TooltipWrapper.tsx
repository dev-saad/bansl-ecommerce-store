"use client";

import { ReactNode } from "react";
import {
 Tooltip,
 TooltipContent,
 TooltipProvider,
 TooltipTrigger,
} from "./ui/tooltip";

interface Props {
 children: ReactNode;
 content: string;
 side?: "top" | "right" | "bottom" | "left";
}

const TooltipWrapper = ({ children, content, side }: Props) => {
 return (
  <TooltipProvider>
   <Tooltip disableHoverableContent>
    <TooltipTrigger asChild>{children}</TooltipTrigger>
    <TooltipContent
     sideOffset={10}
     side={side}
     className="z-[100]"
     hideWhenDetached>
     <p>{content}</p>
    </TooltipContent>
   </Tooltip>
  </TooltipProvider>
 );
};

export default TooltipWrapper;
