import { getProducts } from "@/actions/getProducts";
import CustomPagination from "@/components/CustomPagination";
import Filters from "@/components/products/Filters";
import ProductList from "@/components/products/ProductList";
import SortFilter from "@/components/products/SortFilter";
import { productCategories } from "@/lib/siteData";
import { capitalize } from "@/lib/utils";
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
 const { products, total } = await getProducts({
  category,
  search,
  sort,
  page,
 });
 const productNames = Array.from(
  new Set(products.map((product) => capitalize(product.name)))
 );
 const totalPages = Math.ceil(total / products.length);

 if (!page) {
  redirect("/products?page=1");
 }
 return (
  <section>
   <div className="container max-sm:py-10">
    <div className="flex flex-col gap-8">
     <div className="w-full flex justify-between items-center px-4 py-3 ring ring-primary/10 rounded-md">
      <span>
       Showing {(Number(page) - 1) * products.length + 1}-
       {Number(page) * products.length} of {total} results
      </span>
      <SortFilter />
     </div>
     <div className="flex flex-col items-start lg:flex-row gap-6">
      <Filters names={productNames} categories={productCategories} />
      <div className="flex flex-col w-full gap-10">
       <ProductList products={products} />
       <CustomPagination totalPages={totalPages} />
      </div>
     </div>
    </div>
   </div>
  </section>
 );
};

export default ProductsPage;
