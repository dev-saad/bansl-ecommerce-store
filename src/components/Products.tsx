import { cn } from "@/lib/utils";
import { ProductType } from "@/types/product";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import ProductCard from "./ProductCard";
import { buttonVariants } from "./ui/button";

const Products = ({
 products,
 showAllLink,
}: {
 products: ProductType[];
 showAllLink: string;
}) => {
 return (
  <div className="w-full flex flex-col gap-14 items-center">
   <div className="grid grid-cols-4 w-full gap-y-20 gap-grid pb-14">
    {products.map((product) => (
     <ProductCard
      key={product.id}
      images={product.images}
      name={product.name}
      description={product.description}
      id={product.id}
     />
    ))}
   </div>
   <Link href={showAllLink} className={cn(buttonVariants({ size: "lg" }))}>
    View All
    <ArrowRight />
   </Link>
  </div>
 );
};

export default Products;
