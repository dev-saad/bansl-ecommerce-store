import { ProductType } from "@/types/product";
import { randomUUID } from "crypto";

export async function GET() {
 const topProducts: ProductType[] = [
  {
   id: randomUUID(),
   name: "Wooden Chair",
   description:
    "A beautifully crafted wooden chair that adds elegance to your room.",
   images: ["/images/product1.jpg", "/images/product2.jpg"],
   price: 40,
   offerPrice: 30,
   category: "Seating",
   date: "2023-10-01",
  },
  {
   id: randomUUID(),
   name: "Modern Sofa",
   description:
    "A comfortable and stylish modern sofa perfect for any living room.",
   images: ["/images/product3.jpg"],
   price: 180,
   offerPrice: 140,
   category: "Seating",
   date: "2023-10-02",
  },
  {
   id: randomUUID(),
   name: "Glass Coffee Table",
   description: "A sleek glass coffee table that complements any modern decor.",
   images: ["/images/product4.jpg", "/images/product5.jpg"],
   price: 500,
   offerPrice: 420,
   category: "Table",
   date: "2023-10-03",
  },
  {
   id: randomUUID(),
   name: "Bookshelf",
   description:
    "A spacious bookshelf to organize your books and decorative items.",
   images: ["/images/product6.jpg", "/images/product7.jpg"],
   price: 1000,
   offerPrice: 800,
   category: "Storage",
   date: "2023-10-04",
  },
  {
   id: randomUUID(),
   name: "Dining Table Set",
   description:
    "A complete dining table set with chairs, perfect for family meals.",
   images: ["/images/product8.jpg"],
   price: 800,
   offerPrice: 680,
   category: "Table",
   date: "2023-10-05",
  },
  {
   id: randomUUID(),
   name: "Bed Frame",
   description:
    "A sturdy and elegant bed frame to ensure a good night's sleep.",
   images: ["/images/product9.jpg", "/images/product10.jpg"],
   price: 400,
   category: "Bedroom",
   date: "2023-10-06",
  },
  {
   id: randomUUID(),
   name: "Office Desk",
   description:
    "A modern office desk with ample space and storage for your work essentials.",
   images: ["/images/product11.jpg"],
   price: 400,
   category: "Table",
   date: "2023-10-07",
  },
  {
   id: randomUUID(),
   name: "Recliner Chair",
   description:
    "A cozy recliner chair designed for ultimate comfort and relaxation.",
   images: ["/images/product12.jpg"],
   price: 300,
   category: "Seating",
   date: "2023-10-08",
  },
 ];

 return new Response(JSON.stringify(topProducts), {
  status: 200,
  headers: { "Content-Type": "application/json" },
 });
}
