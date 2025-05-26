"use client";

import { SiX } from "@icons-pack/react-simple-icons";
import { ReactNode } from "react";
import TooltipWrapper from "./TooltipWrapper";
import { Button } from "./ui/button";

const Quote = ({ children, name }: { children: ReactNode; name: string }) => {
 return (
  <blockquote className="flex justify-center py-15 px-4 bg-primary-foreground mt-10 rounded-lg">
   <div className="max-w-3xl flex flex-col gap-6 items-start">
    <div className="[&>p]:text-4xl [&>p]:text-primary [&>p]:leading-snug [&>p]:italic">
     {children}
    </div>
    {name && (
     <TooltipWrapper content="Tweet this" side="left">
      <Button size="sm" variant="outline">
       <SiX />
       {name}
      </Button>
     </TooltipWrapper>
    )}
   </div>
  </blockquote>
 );
};

export default Quote;
