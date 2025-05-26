import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";

const ProductLoading = () => {
 return (
  <div>
   <div className="container flex flex-col lg:flex-row gap-10">
    <div className="flex-1 space-y-2">
     <Skeleton className="w-full aspect-17/12" />
     <div className="flex h-20 gap-2">
      <Skeleton className="h-full w-1/4" />
      <Skeleton className="h-full w-1/4" />
      <Skeleton className="h-full w-1/4" />
      <Skeleton className="h-full w-1/4" />
     </div>
    </div>
    <div className="flex-1 flex flex-col gap-10">
     <div className="space-y-2">
      <Skeleton className="w-full max-w-[300px] h-12" />
      <Skeleton className="w-full max-w-[500px] h-6" />
     </div>
     <div className="space-y-2">
      <Skeleton className="w-12 h-4" />
      <Skeleton className="w-30 h-10" />
     </div>
     <div className="flex gap-2">
      <Skeleton className="w-24 h-10" />
      <Skeleton className="w-24 h-10" />
     </div>
     <Separator />
     <div className="space-y-5">
      <div className="space-y-3">
       <Skeleton className="w-full h-12" />
       <Skeleton className="w-3/4 h-4 ml-2" />
      </div>
      <Skeleton className="w-full h-12" />
     </div>
     <div className="grid grid-cols-2 gap-5">
      <Skeleton className="w-full h-32" />
      <Skeleton className="w-full h-32" />
      <Skeleton className="w-full h-32" />
      <Skeleton className="w-full h-32" />
     </div>
    </div>
   </div>
  </div>
 );
};

export default ProductLoading;
