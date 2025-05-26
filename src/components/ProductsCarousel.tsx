import { BlogType } from "@/types/blog";
import { ProductType } from "@/types/product";
import {
 Carousel,
 CarouselContent,
 CarouselItem,
 CarouselNext,
 CarouselPrevious,
 Gradient,
} from "./ui/carousel";

type ProductsCarouselProps<T> = {
 data: T[];
 Component: React.ComponentType<T>;
};

const ProductsCarousel = <T extends ProductType | BlogType>({
 data,
 Component,
}: ProductsCarouselProps<T>) => {
 return (
  <Carousel className="w-full">
   <CarouselContent className="w-full -ml-2.5 py-4">
    {data.map((product) => (
     <CarouselItem
      key={product.id}
      className=" basis-14/15 sm:basis-1/2 lg:basis-1/3 xl:basis-1/4 xl:pl-3 2xl:pl-5">
      <Component {...product} />
     </CarouselItem>
    ))}
   </CarouselContent>
   <CarouselNext className="max-sm:right-0" />
   <CarouselPrevious className="max-sm:left-0" />
   <Gradient />
  </Carousel>
 );
};

export default ProductsCarousel;
