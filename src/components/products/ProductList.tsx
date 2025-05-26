"use client";

import { ProductType } from "@/types/product";
import { motion } from "motion/react";
import * as m from "motion/react-m";
import GridCards from "../GridCards";
import ProductCard from "../ProductCard";

const ProductList = ({ products }: { products: ProductType[] }) => {
 return (
  <>
   {products.length - 1 > 0 ? (
    <m.div layout>
     <GridCards gridClasses="">
      {products.map((product) => (
       <motion.div
        layout
        key={product.id + product.name}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.3 }}
        layoutId={product.id}>
        <ProductCard {...product} />
       </motion.div>
      ))}
     </GridCards>
    </m.div>
   ) : (
    <div className="w-full flex justify-center items-center min-h-96 font-semibold">
     <p>Couldn&apos;t find the product you are looking for.</p>
    </div>
   )}
  </>
 );
};

export default ProductList;
