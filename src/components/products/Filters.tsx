"use client";

import { cn } from "@/lib/utils";
import { motion } from "motion/react";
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
 return (
  <motion.div
   className={cn(
    "flex-1 lg:max-w-1/6 min-w-[220px] h-fit flex flex-wrap lg:flex-col gap-3 lg:sticky top-30 pb-22",
    className
   )}
   {...props}>
   <SearchFilter productNames={names} />
   <CategoryFilter categories={categories} />
  </motion.div>
 );
};

export default Filters;
