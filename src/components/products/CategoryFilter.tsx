"use client";

import { useUpdateSearch } from "@/hooks/updateParams";
import { cn } from "@/lib/utils";
import { XIcon } from "lucide-react";
import { AnimatePresence } from "motion/react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import MotionButton from "../motion-elements/MotionButton";

const CategoryFilter = ({ categories }: { categories: string[] }) => {
 const [selectedCategory, setSelectedCategory] = useState("");
 const searchParams = useSearchParams();
 useUpdateSearch("category", selectedCategory, () => setSelectedCategory);
 return (
  <div className="w-full flex flex-col gap-3">
   <div className="flex items-center justify-between">
    <h5 className="font-medium mb-1">Category</h5>
    <AnimatePresence>
     {selectedCategory && (
      <MotionButton
       variant="ghost"
       size="icon"
       className="text-xs cursor-pointer"
       onClick={() => setSelectedCategory("")}
       hoverEffect="none"
       initial={{
        scale: 0,
       }}
       animate={{
        scale: 1,
       }}
       exit={{
        scale: 0,
       }}
       transition={{
        type: "spring",
       }}>
       <XIcon />
      </MotionButton>
     )}
    </AnimatePresence>
   </div>
   <div className="flex flex-wrap gap-2">
    {categories.map((category) => (
     <MotionButton
      key={category}
      size={"sm"}
      variant={"outline"}
      className={cn(
       "cursor-pointer",
       searchParams.get("category") === category && "ring-2"
      )}
      onClick={() => setSelectedCategory(category)}>
      {category}
     </MotionButton>
    ))}
   </div>
  </div>
 );
};

export default CategoryFilter;
