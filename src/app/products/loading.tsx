import GridCards from "@/components/GridCards";
import { Skeleton } from "@/components/ui/skeleton";

const Loading = () => {
 return (
  <div className="flex flex-col space-y-3">
   <div className="container flex flex-col gap-8">
    <Skeleton className="w-full h-[60px]" />
    <div className="flex flex-col lg:flex-row gap-6">
     <div className="hidden lg:flex flex-col gap-3 flex-1 lg:max-w-1/6 min-w-[220px]">
      <Skeleton className="w-full h-80" />
      <Skeleton className="w-full h-80" />
     </div>
     <Skeleton className="w-20 h-9 lg:hidden" />
     <GridCards>
      {Array.from({ length: 12 }).map((_, index) => (
       <div className="flex flex-col space-y-3 w-full aspect-17/19" key={index}>
        <Skeleton className="w-full rounded-xl flex-1" />
        <div className="w-full flex gap-2">
         <div className="space-y-2 flex-1">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
          <Skeleton className="h-4 w-3/5" />
         </div>
         <div className="space-y-1 w-10">
          <Skeleton className="h-3 w-8" />
          <Skeleton className="h-3 w-8" />
          <Skeleton className="h-3 w-8" />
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

export default Loading;
