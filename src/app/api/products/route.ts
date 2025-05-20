import { PRODUCTS_PER_PAGE } from "@/lib/config";
import { FinalProductsType, ProductType } from "@/types/product";

export async function GET(request: Request) {
 const products: ProductType[] = [
  {
   id: "chair1a",
   name: "Wooden Chair",
   description:
    "A beautifully crafted wooden chair that adds elegance to your room.",
   images: [
    "/images/product1.jpg",
    "/images/product2.jpg",
    "/images/product3.jpg",
    "/images/product4.jpg",
    "/images/product5.jpg",
    "/images/product6.jpg",
    "/images/product7.jpg",
   ],
   price: 40,
   offerPrice: 30,
   category: "Chairs",
   date: "2023-10-01",
  },
  {
   id: "sofa2b",
   name: "Modern Sofa",
   description:
    "A comfortable and stylish modern sofa perfect for any living room.",
   images: ["/images/product3.jpg"],
   price: 180,
   offerPrice: 140,
   category: "Sofas",
   date: "2023-10-02",
  },
  {
   id: "table3c",
   name: "Glass Coffee Table",
   description: "A sleek glass coffee table that complements any modern decor.",
   images: ["/images/product4.jpg", "/images/product5.jpg"],
   price: 500,
   offerPrice: 420,
   category: "Tables",
   date: "2023-10-03",
  },
  {
   id: "shelf4d",
   name: "Bookshelf",
   description:
    "A spacious bookshelf to organize your books and decorative items.",
   images: ["/images/product6.jpg", "/images/product7.jpg"],
   price: 1000,
   offerPrice: 800,
   category: "Shelves",
   date: "2023-10-04",
  },
  {
   id: "dining5e",
   name: "Dining Table Set",
   description:
    "A complete dining table set with chairs, perfect for family meals.",
   images: ["/images/product8.jpg"],
   price: 800,
   offerPrice: 680,
   category: "Dining",
   date: "2023-10-05",
  },
  {
   id: "bed6f",
   name: "Bed Frame",
   description:
    "A sturdy and elegant bed frame to ensure a good night's sleep.",
   images: ["/images/product9.jpg", "/images/product10.jpg"],
   price: 400,
   category: "Beds",
   date: "2023-10-06",
  },
  {
   id: "desk7g",
   name: "Office Desk",
   description:
    "A modern office desk with ample space and storage for your work essentials.",
   images: ["/images/product11.jpg"],
   price: 400,
   category: "Desks",
   date: "2023-10-07",
  },
  {
   id: "recliner8h",
   name: "Recliner Chair",
   description:
    "A cozy recliner chair designed for ultimate comfort and relaxation.",
   images: ["/images/product12.jpg"],
   price: 300,
   category: "Chairs",
   date: "2023-10-08",
  },
  {
   id: "chair9i",
   name: "Wooden Chair",
   description:
    "A beautifully crafted wooden chair that adds elegance to your room.",
   images: ["/images/product1.jpg", "/images/product2.jpg"],
   price: 40,
   offerPrice: 30,
   category: "Chairs",
   date: "2023-10-09",
  },
  {
   id: "sofa10j",
   name: "Modern Sofa",
   description:
    "A comfortable and stylish modern sofa perfect for any living room.",
   images: ["/images/product3.jpg"],
   price: 180,
   offerPrice: 140,
   category: "Sofas",
   date: "2023-10-10",
  },
  {
   id: "table11k",
   name: "Glass Coffee Table",
   description: "A sleek glass coffee table that complements any modern decor.",
   images: ["/images/product4.jpg", "/images/product5.jpg"],
   price: 500,
   offerPrice: 420,
   category: "Tables",
   date: "2023-10-11",
  },
  {
   id: "shelf12l",
   name: "Bookshelf",
   description:
    "A spacious bookshelf to organize your books and decorative items.",
   images: ["/images/product6.jpg", "/images/product7.jpg"],
   price: 1000,
   offerPrice: 800,
   category: "Shelves",
   date: "2023-10-12",
  },
  {
   id: "dining13m",
   name: "Dining Table Set",
   description:
    "A complete dining table set with chairs, perfect for family meals.",
   images: ["/images/product8.jpg"],
   price: 800,
   offerPrice: 680,
   category: "Dining",
   date: "2023-10-13",
  },
  {
   id: "bed14n",
   name: "Bed Frame",
   description:
    "A sturdy and elegant bed frame to ensure a good night's sleep.",
   images: ["/images/product9.jpg", "/images/product10.jpg"],
   price: 400,
   category: "Beds",
   date: "2023-10-14",
  },
  {
   id: "desk15o",
   name: "Office Desk",
   description:
    "A modern office desk with ample space and storage for your work essentials.",
   images: ["/images/product11.jpg"],
   price: 400,
   category: "Desks",
   date: "2023-10-15",
  },
  {
   id: "recliner16p",
   name: "Recliner Chair",
   description:
    "A cozy recliner chair designed for ultimate comfort and relaxation.",
   images: ["/images/product12.jpg"],
   price: 300,
   category: "Chairs",
   date: "2023-10-16",
  },
 ];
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
 let finalProducts: FinalProductsType = {
  products: products,
  totalProducts: products.length,
  filteredProducts,
  categories,
  names,
 };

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
 const pageSize = PRODUCTS_PER_PAGE; // Number of products per page
 const startIndex = (Number(page) - 1) * pageSize; //0 * 10 = 0, 1 * 10 = 10
 const endIndex = startIndex + pageSize; // 0 + 10 = 10, 10 + 10 = 20
 finalProducts = {
  ...finalProducts,
  products: filteredProducts.slice(startIndex, endIndex),
  totalProducts: filteredProducts.length,
  names: Array.from(new Set(filteredProducts.map((product) => product.name))),
  filteredProducts,
 };
 return new Response(JSON.stringify(finalProducts), {
  status: 200,
  headers: { "Content-Type": "application/json" },
 });
}
