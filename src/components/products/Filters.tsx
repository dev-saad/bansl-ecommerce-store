"use client";

import { breakpoints } from "@/enums/screenSizes";
import { useBreakpoint } from "@/hooks/breakpoints";
import { cn } from "@/lib/utils";
import { FilterIcon } from "lucide-react";
import * as m from "motion/react-m";
import MotionButton from "../motion-elements/MotionButton";
import { Drawer, DrawerContent, DrawerTrigger } from "../ui/drawer";
import CategoryFilter from "./CategoryFilter";
import SearchFilter from "./SearchFilter";

const Filters = ({
 names,
 categories,
 className,
 ...props
}: {
 names: string[];
 categories: string[];
 className?: string;
}) => {
 const isDesktop = useBreakpoint(breakpoints.LG);

 return (
  <div className="lg:max-w-1/6 min-w-[200px]">
   {isDesktop ? (
    <FiltersInputs
     names={names}
     categories={categories}
     className={className}
     {...props}
    />
   ) : (
    <div className="flex lg:hidden">
     <Drawer>
      <DrawerTrigger asChild>
       <MotionButton variant="secondary" className="cursor-pointer">
        <FilterIcon />
        Filters
       </MotionButton>
      </DrawerTrigger>
      <DrawerContent className="px-3 sm:px-10">
       <FiltersInputs
        names={names}
        categories={categories}
        className={className}
       />
      </DrawerContent>
     </Drawer>
    </div>
   )}
  </div>
 );
};

export default Filters;

const FiltersInputs = ({
 names,
 categories,
 className,
 ...props
}: {
 names: string[];
 categories: string[];
 className?: string;
}) => {
 return (
  <m.div
   className={cn(
    "flex-1 w-full h-fit flex flex-wrap lg:flex-col gap-3 lg:sticky top-30 pb-22 overflow-y-auto no-scrollbar px-1",
    className
   )}
   {...props}>
   <SearchFilter productNames={names} />
   <CategoryFilter categories={categories} />
  </m.div>
 );
};
