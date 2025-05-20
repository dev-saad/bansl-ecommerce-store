import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";
import MotionButton from "./motion-elements/MotionButton";

const GridCards = ({
 showAllLink,
 children,
 gridClasses,
}: {
 showAllLink?: string;
 children: ReactNode;
 gridClasses?: string;
}) => {
 return (
  <div className="w-full flex flex-col gap-14 items-center">
   <div
    className={cn(
     "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 w-full gap-grid",
     gridClasses
    )}>
    {children}
   </div>
   {showAllLink && (
    <MotionButton asChild size={"lg"}>
     <Link href={showAllLink}>
      View All
      <ArrowRight />
     </Link>
    </MotionButton>
   )}
  </div>
 );
};

export default GridCards;
