"use client";

import { cardVariants } from "@/lib/framerVariants";
import { cn, slugify } from "@/lib/utils";
import { BlogType } from "@/types/blog";
import { DotIcon } from "lucide-react";
import { HTMLMotionProps } from "motion/react";
import * as m from "motion/react-m";
import Link from "next/link";
import Img from "./Image";
import MotionButton from "./motion-elements/MotionButton";

const PostCard = ({
 title,
 description,
 publishedDate,
 img,
 name,
 orientation,
 className,
 id,
 subTitle,
}: BlogType & {
 orientation?: "horizontal" | "vertical";
 index?: number;
} & HTMLMotionProps<"div">) => {
 const postLink = `/blogs/${slugify(title)}-${id}`;
 const imgMotion = {
  default:
   orientation === "horizontal"
    ? {
       width: "50%",
      }
    : {
       height: "57%",
      },
  hover:
   orientation === "horizontal"
    ? {
       width: "0%",
      }
    : {
       height: "0%",
      },
 };

 return (
  <m.div className={cn("w-full", className)} variants={cardVariants}>
   <m.div
    className={cn(
     "flex flex-col items-center gap-1 group w-full h-[420px]",
     orientation === "horizontal" && "flex-row-reverse h-auto"
    )}
    initial="default"
    whileHover="hover"
    animate="animate"
    exit="default"
    variants={cardVariants}
    transition={{ duration: 0.3 }}>
    <m.div
     className={cn(
      "w-full h-[57%] max-h-[257px]",
      orientation === "horizontal" && "!h-[200px] w-1/2"
     )}
     variants={imgMotion}
     transition={{
      type: "tween",
      duration: 0.3,
      ease: ["circIn", "circOut"],
     }}>
     <Link href={postLink} className="w-full h-full">
      <Img src={img} alt="Blog Post" />
     </Link>
    </m.div>
    <div
     className={cn(
      "bg-background w-[95%] py-3 px-6 rounded-md shadow-md flex flex-col items-start overflow-hidden ring ring-primary/10 flex-1",
      orientation === "horizontal" && "h-[220px]"
     )}>
     <div className="flex items-center">
      <span className="text-xs text-muted-foreground">{name}</span>
      <DotIcon size={20} />
      <span className="text-xs text-muted-foreground">{publishedDate}</span>
     </div>
     <Link href={postLink}>
      <h5 className="text-lg font-medium line-clamp-2 max-w-sm">{title}</h5>
     </Link>
     <p className="text-base text-muted-foreground my-2 overflow-hidden line-clamp-12 w-full">
      {subTitle}
      {subTitle && (
       <>
        <br />
        <br />
       </>
      )}
      {description}
     </p>
     <MotionButton
      variant={"outline"}
      hoverEffect="shake"
      asChild
      mainClass="mt-auto">
      <Link href={postLink}>Read More</Link>
     </MotionButton>
    </div>
   </m.div>
  </m.div>
 );
};

export default PostCard;
