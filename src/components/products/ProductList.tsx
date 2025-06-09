import { ProductType } from "@/types/product";
import * as m from "motion/react-m";
import GridCards from "../GridCards";
import ProductCard from "../ProductCard";

const ProductList = ({ products }: { products: ProductType[] }) => {
 return (
  <>
   {products.length - 1 >= 0 ? (
    <GridCards gridClasses="">
     {products.map((product) => (
      <m.div
       layout
       key={product.id + product.name}
       initial={{ opacity: 0, scale: 0.95 }}
       animate={{ opacity: 1, scale: 1 }}
       exit={{ opacity: 0, scale: 0.95 }}
       transition={{ duration: 0.3 }}
       layoutId={product.id}>
       <ProductCard {...product} />
      </m.div>
     ))}
    </GridCards>
   ) : (
    <div className="w-full flex justify-center items-center min-h-96 font-semibold">
     <p>Couldn&apos;t find the product you are looking for.</p>
    </div>
   )}
  </>
 );
};

export default ProductList;
