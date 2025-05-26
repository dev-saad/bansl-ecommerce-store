import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ReactNode, Suspense } from "react";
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
  <div className="w-full flex flex-col gap-14 items-center @container">
   <Suspense
    fallback={
     <div className="w-full h-96 bg-gray-200 animate-pulse rounded-lg" />
    }>
    <div
     className={cn(
      "grid grid-cols-1 @xl:grid-cols-2 @4xl:grid-cols-3 @6xl:grid-cols-4 @max-7xl:gap-5 w-full gap-grid",
      gridClasses
     )}>
     {children}
    </div>
   </Suspense>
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
