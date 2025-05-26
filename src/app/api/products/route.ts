import { products } from "@/data/products";
import { FinalProductsType, ProductType } from "@/types/product";

export async function GET(request: Request) {
 const { searchParams } = new URL(request.url);
 const category = searchParams.get("category");
 const search = searchParams.get("search");
 const sort = searchParams.get("sort");
 const page = searchParams.get("page");
 const categories = Array.from(
  new Set(products.map((product) => product.category))
 );
 const names = Array.from(new Set(products.map((product) => product.name)));
 let filteredProducts: ProductType[] = products;

 // Filter products based on the category
 if (!!category) {
  if (category === "all") {
   filteredProducts = products;
  } else {
   filteredProducts = products.filter(
    (product) => product.category.toLowerCase() === category.toLowerCase()
   );
  }
 }
 // Filter products based on the search term
 if (!!search) {
  filteredProducts = filteredProducts.filter((product) =>
   product.name.toLowerCase().includes(search.toLowerCase())
  );
 }
 // Sort products based on the sort parameter
 if (sort === "a-z") {
  filteredProducts = filteredProducts.sort((a, b) =>
   a.name.localeCompare(b.name)
  );
 } else if (sort === "latest-products") {
  filteredProducts = filteredProducts.sort(
   (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
 } else if (sort === "asc") {
  filteredProducts = filteredProducts.sort((a, b) => a.price - b.price);
 } else if (sort === "desc") {
  filteredProducts = filteredProducts.sort((a, b) => b.price - a.price);
 }
 const pageSize = 12; // Number of products per page
 const startIndex = (Number(page) - 1) * pageSize; //0 * 10 = 0, 1 * 10 = 10
 const endIndex = startIndex + pageSize; // 0 + 10 = 10, 10 + 10 = 20

 const finalProducts: FinalProductsType = {
  products: filteredProducts.slice(startIndex, endIndex),
  totalProducts: filteredProducts.length,
  names,
  filteredProducts,
  productPerPage: pageSize,
  totalPages: Math.ceil(filteredProducts.length / pageSize),
  categories,
  startIndex,
  endIndex,
 };

 return new Response(JSON.stringify(finalProducts), {
  status: 200,
  headers: { "Content-Type": "application/json" },
 });
}
