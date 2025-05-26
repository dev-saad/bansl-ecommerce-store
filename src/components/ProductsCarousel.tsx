import { ProductType } from "@/types/product";
import ProductCard from "./ProductCard";
import {
 Carousel,
 CarouselContent,
 CarouselItem,
 CarouselNext,
 CarouselPrevious,
 Gradient,
} from "./ui/carousel";

const ProductsCarousel = ({ products }: { products: ProductType[] }) => {
 return (
  <Carousel className="w-full">
   <CarouselContent className="w-full -ml-2.5 py-4">
    {products.map((product: ProductType) => (
     <CarouselItem
      key={product.id}
      className=" basis-14/15 sm:basis-1/2 lg:basis-1/3 xl:basis-1/4 xl:pl-3 2xl:pl-5">
      <ProductCard {...product} />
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
