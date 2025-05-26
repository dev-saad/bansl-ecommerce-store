"use client";

import { breakpoints } from "@/enums/screenSizes";
import { useBreakpoint } from "@/hooks/breakpoints";
import { BlogType } from "@/types/blog";
import PostCard from "../PostCard";

const LatestBlogs = ({ blogs }: { blogs: BlogType[] }) => {
 const isSm = useBreakpoint(breakpoints.SM);

 return (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 gap-5 place-items-center">
   {blogs.map((blog, index) => (
    <PostCard
     {...blog}
     orientation={isSm ? (index < 2 ? "vertical" : "horizontal") : "vertical"}
     key={blog.id}
     className="sm:nth-last-[-n+2]:col-span-2 lg:nth-[-n+2]:row-span-2 lg:nth-last-[-n+2]:col-span-2 lg:nth-last-[-n+2]:h-full"
    />
   ))}
  </div>
 );
};

export default LatestBlogs;
