"use client";

import { useBuildHref } from "@/hooks/useBuildHref";
import { capitalize, cn } from "@/lib/utils";
import { XIcon } from "lucide-react";
import { AnimatePresence } from "motion/react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import MotionButton from "../motion-elements/MotionButton";

const CategoryFilter = ({ categories }: { categories: string[] }) => {
 const searchParams = useSearchParams();
 const buildHref = useBuildHref();
 const categoryParam = searchParams.get("category");
 // useUpdateSearch("category", selectedCategory, () => setSelectedCategory);
 // useEffect(() => {
 //  setSelectedCategory(searchParams.get("category") || "");
 //  // eslint-disable-next-line react-hooks/exhaustive-deps
 // }, []);
 return (
  <div className="w-full flex flex-col gap-3">
   <div className="flex items-center justify-between">
    <h5 className="font-medium mb-1">Category</h5>
    <AnimatePresence>
     {categoryParam && (
      <MotionButton
       variant="ghost"
       size="icon"
       className="text-xs cursor-pointer"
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
       }}
       asChild>
       <Link href={buildHref("category", "")}>
        <XIcon />
       </Link>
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
       "cursor-pointer text-foreground hover:text-primary",
       categoryParam === category && "ring-2 text-primary"
      )}
      asChild>
      <Link href={buildHref("category", category)}>{capitalize(category)}</Link>
     </MotionButton>
    ))}
   </div>
  </div>
 );
};

export default CategoryFilter;
