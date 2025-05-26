import { getProducts } from "@/actions/getProducts";
import CustomPagination from "@/components/CustomPagination";
import MotionButton from "@/components/motion-elements/MotionButton";
import Filters from "@/components/products/Filters";
import ProductList from "@/components/products/ProductList";
import SortFilter from "@/components/products/SortFilter";
import {
 Popover,
 PopoverContent,
 PopoverTrigger,
} from "@/components/ui/popover";
import { FilterIcon } from "lucide-react";
import { redirect } from "next/navigation";

const ProductsPage = async ({
 searchParams,
}: {
 searchParams: Promise<{
  search: string;
  sort: string;
  page: string;
  category: string;
 }>;
}) => {
 const { search, sort, page, category } = await searchParams;
 const products = await getProducts(category, search, sort, page);
 if (!page) {
  redirect("/products?page=1");
 }
 return (
  <section>
   <div className="container max-sm:py-10">
    <div className="flex flex-col gap-8">
     <div className="w-full flex justify-between items-center px-4 py-3 ring ring-primary/10 rounded-lg">
      <span>
       Showing {products.startIndex + 1}-{products.endIndex} of{" "}
       {products.filteredProducts.length} results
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
       <CustomPagination totalPages={products.totalPages} />
      </div>
     </div>
    </div>
   </div>
  </section>
 );
};

export default ProductsPage;
