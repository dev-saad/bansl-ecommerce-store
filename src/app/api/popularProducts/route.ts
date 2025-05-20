import { ProductType } from "@/types/product";

export async function GET() {
 /*
  * Expanded product descriptions to be more detailed and 10 lines each.
  */
 const popularProducts: ProductType[] = [
  {
   id: "ggHtd24",
   name: "Wooden Chair",
   description: `A beautifully crafted wooden chair that adds elegance to your room. Made from high-quality oak wood, this chair is both sturdy and stylish.Its smooth finish and rounded edges make it safe for all ages.The ergonomic design ensures maximum comfort for long sitting sessions.The natural wood grain gives each chair a unique appearance.Perfect for dining rooms, study areas, or as an accent piece.`,
   images: ["/images/product1.jpg", "/images/product2.jpg"],
   price: 40,
   offerPrice: 30,
   category: "Seating",
   date: "2023-10-01",
  },
  {
   id: "iiajU21",
   name: "Modern Sofa",
   description: `A comfortable and stylish modern sofa perfect for any living room. Upholstered in premium fabric that is soft to the touch and easy to clean. Features plush cushions for superior comfort and relaxation. The sleek, minimalist design fits seamlessly into contemporary spaces. Sturdy wooden frame ensures long-lasting durability and support. Wide seating area accommodates family and guests with ease.`,
   images: ["/images/product3.jpg"],
   price: 180,
   offerPrice: 140,
   category: "Seating",
   date: "2023-10-02",
  },
  {
   id: "jJkLq12",
   name: "Glass Coffee Table",
   description: `A sleek glass coffee table that complements any modern decor. Tempered glass top provides strength and safety for everyday use. Polished chrome legs add a touch of sophistication and shine. Spacious surface is perfect for drinks, books, and decorative items. Easy to clean with just a damp cloth for hassle-free maintenance. Compact design fits well in small apartments or large living rooms.`,
   images: ["/images/product4.jpg", "/images/product5.jpg"],
   price: 500,
   offerPrice: 420,
   category: "Table",
   date: "2023-10-03",
  },
  {
   id: "lLkMno13",
   name: "Bookshelf",
   description: `A spacious bookshelf to organize your books and decorative items. Constructed from durable engineered wood for long-lasting use. Five adjustable shelves provide flexible storage options. Modern design with clean lines suits any room or office. Easy to assemble with included hardware and instructions. Smooth finish resists scratches and stains for lasting beauty. Open-back design allows for cable management and ventilation.`,
   images: ["/images/product6.jpg", "/images/product7.jpg"],
   price: 1000,
   offerPrice: 800,
   category: "Storage",
   date: "2023-10-04",
  },
 ];
 return new Response(JSON.stringify(popularProducts), {
  status: 200,
  headers: { "Content-Type": "application/json" },
 });
}
