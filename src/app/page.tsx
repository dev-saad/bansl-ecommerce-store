import { getBlogs } from "@/actions/getBlogs";
import { getPopularProducts, getTopProducts } from "@/actions/getProducts";
import GridCards from "@/components/GridCards";
import Banner from "@/components/homepage/Banner";
import MotionButton from "@/components/motion-elements/MotionButton";
import PostCard from "@/components/PostCard";
import ProductCard from "@/components/ProductCard";
import Section from "@/components/Section";
import { Input } from "@/components/ui/input";

export default async function Home() {
 const topProducts = await getTopProducts();
 const popularProducts = await getPopularProducts();
 const blogsData = await getBlogs();

 return (
  <div className="">
   <Banner />
   <Section
    title="Top Rated"
    description="Explore our collection of top-rated furniture, handpicked for quality and
      style to elevate your living spaces.">
    <GridCards showAllLink="/products">
     {topProducts.map((product) => (
      <ProductCard key={product.id} {...product} />
     ))}
    </GridCards>
   </Section>
   <Section
    title="Most Popular"
    description="Explore our collection of most-popular furniture, handpicked for quality and
      style to elevate your living spaces.">
    <GridCards>
     {popularProducts.map((product) => (
      <ProductCard key={product.id} {...product} />
     ))}
    </GridCards>
   </Section>
   {blogsData && (
    <Section
     title="Our Blog"
     description="Stay updated with our latest articles, tips, and trends in furniture and home decor.">
     <GridCards showAllLink="/" gridClasses="pb-0">
      {blogsData?.blogs?.slice(1, 5).map((blog) => (
       <PostCard key={blog.id} {...blog} />
      ))}
     </GridCards>
    </Section>
   )}
   <Section
    title="Newsletter"
    description="Subscribe to our newsletter to receive the latest updates, offers, and trends directly in your inbox.">
    <div className="flex items-center space-y-4 w-full max-w-sm gap-2">
     <Input type="email" placeholder="Enter your email" className="mb-0" />
     <MotionButton className="cursor-pointer">Subscribe</MotionButton>
    </div>
   </Section>
  </div>
 );
}
