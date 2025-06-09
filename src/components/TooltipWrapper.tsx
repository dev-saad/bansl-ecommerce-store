"use client";

import { cn } from "@/lib/utils";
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
 className?: string;
}

const TooltipWrapper = ({ children, content, side, className }: Props) => {
 return (
  <TooltipProvider>
   <Tooltip disableHoverableContent>
    <TooltipTrigger asChild>{children}</TooltipTrigger>
    <TooltipContent
     sideOffset={10}
     side={side}
     className={cn("z-[100] !pointer-events-none", className)}
     aria-disabled="true"
     hideWhenDetached>
     <p>{content}</p>
    </TooltipContent>
   </Tooltip>
  </TooltipProvider>
 );
};

export default TooltipWrapper;
