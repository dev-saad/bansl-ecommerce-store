import GridCards from "@/components/GridCards";
import { Skeleton } from "@/components/ui/skeleton";

const BlogsLoading = () => {
 return (
  <div className="w-full">
   <div className="container">
    <div className="flex flex-col items-center gap-10">
     <Skeleton className="w-full max-w-[400px] h-15" />
     <GridCards>
      {Array.from({ length: 12 }).map((_, index) => (
       <div className="flex flex-col space-y-3 w-full aspect-17/19" key={index}>
        <Skeleton className="w-full rounded-xl h-[57%]" />
        <div className="w-full flex gap-2 flex-1">
         <div className="space-y-2 flex-1">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-7/8" />
          <Skeleton className="h-4 w-6/8" />
          <Skeleton className="h-4 w-5/8" />
          <Skeleton className="h-4 w-4/8" />
          <Skeleton className="h-4 w-3/8" />
          <Skeleton className="h-4 w-2/8" />
         </div>
        </div>
       </div>
      ))}
     </GridCards>
    </div>
   </div>
  </div>
 );
};

export default BlogsLoading;
