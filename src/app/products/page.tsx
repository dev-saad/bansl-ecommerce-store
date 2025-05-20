import { getProducts } from "@/actions/getProducts";
import MotionButton from "@/components/motion-elements/MotionButton";
import Filters from "@/components/products/Filters";
import ProductList from "@/components/products/ProductList";
import ProductsPagination from "@/components/products/ProductsPagination";
import SortFilter from "@/components/products/SortFilter";
import {
 Popover,
 PopoverContent,
 PopoverTrigger,
} from "@/components/ui/popover";
import { PRODUCTS_PER_PAGE } from "@/lib/config";
import { FilterIcon } from "lucide-react";

const Products = async ({
 searchParams,
}: {
 searchParams: Promise<{
  search?: string;
  sort: string;
  page: string;
  category: string;
 }>;
}) => {
 const { search, sort, page, category } = await searchParams;
 const products = await getProducts(category, search, sort, page);
 const startIndex = (Number(page) - 1) * PRODUCTS_PER_PAGE; //0 * 10 = 0, 1 * 10 = 10
 const endIndex =
  startIndex + PRODUCTS_PER_PAGE < products.filteredProducts.length
   ? startIndex + PRODUCTS_PER_PAGE
   : products.filteredProducts.length; // 0 + 10 = 10, 10 + 10 = 20
 return (
  <section>
   <div className="container pt-10">
    <div className="flex flex-col gap-8">
     <div className="w-full flex justify-between items-center px-4 py-3 ring ring-primary/10 rounded-lg">
      <span>
       Showing {startIndex + 1}-{endIndex} of {products.filteredProducts.length}{" "}
       results
      </span>
      <SortFilter />
     </div>
     <div className="flex flex-col items-start lg:flex-row gap-6">
      <Filters
       names={products?.names}
       categories={products?.categories}
       className="hidden lg:flex"
      />
      <div className="block lg:hidden">
       <Popover>
        <PopoverTrigger>
         <MotionButton variant="secondary" className="cursor-pointer">
          <FilterIcon />
          Filters
         </MotionButton>
        </PopoverTrigger>
        <PopoverContent align="start">
         <Filters names={products?.names} categories={products?.categories} />
        </PopoverContent>
       </Popover>
      </div>
      <div className="flex flex-col w-full gap-10">
       <ProductList products={products.products} />
       <ProductsPagination
        products={products.products}
        totalProducts={products.totalProducts}
       />
      </div>
     </div>
    </div>
   </div>
  </section>
 );
};

export default Products;
