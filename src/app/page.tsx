import { getTopProducts } from "@/actions/getProducts";
import Banner from "@/components/Banner";
import Products from "@/components/Products";
import Section from "@/components/Section";
import { convertCurrency } from "@/lib/convertCurrency";
import { cookies } from "next/headers";

export default async function Home() {
 const topProducts = await getTopProducts();
 const currency = (await cookies()).get("currency")?.value || "USD";
 const basePrice = 100; // from DB in USD
 const price = await convertCurrency(basePrice, "USD", currency);

 return (
  <div className="space-y-30">
   <Banner />
   <Section
    title="Top Rated"
    description="Explore our collection of top-rated furniture, handpicked for quality and
      style to elevate your living spaces.">
    <Products products={topProducts} showAllLink="/products" />
    price: {price}
   </Section>
   <Section
    title="Top Rated"
    description="Explore our collection of top-rated furniture, handpicked for quality and
      style to elevate your living spaces.">
    <Products products={topProducts} showAllLink="/products" />
   </Section>
  </div>
 );
}
