"use client";

import { ProductType } from "@/types/product";
import { motion } from "motion/react";
import GridCards from "../GridCards";
import ProductCard from "../ProductCard";

const MotionGridCards = motion(GridCards);

const ProductList = ({ products }: { products: ProductType[] }) => {
 return (
  <MotionGridCards gridClasses="gap-4 lg:grid-cols-2 xl:grid-cols-3" layout>
   {products.map((product) => (
    <motion.div
     key={product.id}
     layout
     initial={{ opacity: 0, scale: 0.95 }}
     animate={{ opacity: 1, scale: 1 }}
     exit={{ opacity: 0, scale: 0.95 }}
     transition={{ duration: 0.3 }}
     layoutId={product.id}>
     <ProductCard {...product} />
    </motion.div>
   ))}
  </MotionGridCards>
 );
};

export default ProductList;
