import { Skeleton } from "@/components/ui/skeleton";

const BlogLoading = () => {
 return (
  <div>
   <div className="container py-30 sm:py-40 flex flex-col items-center gap-10 max-w-6xl">
    <Skeleton className="w-20 h-4" />
    <Skeleton className="w-1/2 h-15" />
    <div className="space-y-2 w-full flex flex-col items-center">
     <Skeleton className="w-1/3 h-4" />
     <Skeleton className="w-1/3 h-4" />
    </div>
    <div className="flex items-center gap-2">
     <Skeleton className="w-12 aspect-square" />
     <div className="space-y-1">
      <Skeleton className="w-20 h-4" />
      <Skeleton className="w-1/3 h-4" />
     </div>
    </div>
    <div className="pt-20 w-full flex flex-col items-center gap-2">
     {Array.from({ length: 40 }).map((_, index) => (
      <Skeleton
       key={index}
       className="w-full h-4"
       style={{ width: `${Math.random() * 40 + 50}%` }}
      />
     ))}
    </div>
   </div>
  </div>
 );
};

export default BlogLoading;
