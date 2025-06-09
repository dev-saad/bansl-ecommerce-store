import { getBlogs } from "@/actions/getBlogs";
import {
 getPopularProducts,
 getProducts,
 getTopProducts,
} from "@/actions/getProducts";
import GridCards from "@/components/GridCards";
import Banner from "@/components/homepage/Banner";
import BannerCard from "@/components/homepage/BannerCard";
import MotionButton from "@/components/motion-elements/MotionButton";
import PostCard from "@/components/PostCard";
import ProductCard from "@/components/ProductCard";
import Section from "@/components/Section";
import { Input } from "@/components/ui/input";

export default async function Home() {
 const topProducts = await getTopProducts();
 const popularProducts = await getPopularProducts();
 const blogsData = await getBlogs();
 const products = await getProducts({ numberOfProducts: 10 });
 const staggerContainer = {
  initial: {
   opacity: 0,
  },
  animate: {
   opacity: 1,
   transition: {
    staggerChildren: 0.2,
    type: "tween",
    duration: 0.5,
   },
  },
 };
 return (
  <div className="">
   <Banner {...products} />
   <Section contentClasses="w-full grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-grid px-5 lg:px-5">
    <BannerCard
     image="/images/bannerCard1.jpg"
     title="Tables"
     description="Fully furnished table for your house"
     link="/"
    />
    <BannerCard
     image="/images/bannerCard2.jpg"
     title="Mirrors"
     description="Buy it and just stare at your face"
     link="/"
    />
    <BannerCard
     image="/images/bannerCard3.jpg"
     title="Dinning Tables"
     description="Get your and eat comfortably"
     link="/"
    />
    <BannerCard
     image="/images/bannerCard4.jpg"
     title="Wardrobes"
     description="Get it to store your clothes and Accessories"
     link="/"
    />
   </Section>
   <Section
    title="Top Rated"
    description="Explore our collection of top-rated furniture, handpicked for quality and
      style to elevate your living spaces.">
    <GridCards
     showAllLink="/products"
     initial="initial"
     whileInView="animate"
     variants={staggerContainer}
     viewport={{
      once: true,
     }}>
     {topProducts.map((product, index) => (
      <ProductCard {...product} key={product.id} index={index + 1} />
     ))}
    </GridCards>
   </Section>
   <Section
    title="Most Popular"
    description="Explore our collection of most-popular furniture, handpicked for quality and
      style to elevate your living spaces.">
    <GridCards
     initial="initial"
     whileInView="animate"
     variants={staggerContainer}
     viewport={{
      once: true,
     }}>
     {popularProducts.map((product, index) => (
      <ProductCard key={product.id} {...product} index={index + 1} />
     ))}
    </GridCards>
   </Section>
   <Section
    title="Our Blog"
    description="Stay updated with our latest articles, tips, and trends in furniture and home decor.">
    <GridCards
     showAllLink="/blogs"
     gridClasses="pb-0"
     initial="initial"
     whileInView="animate"
     variants={staggerContainer}
     viewport={{
      once: true,
     }}>
     {blogsData?.blogs?.slice(1, 5).map((blog, index) => (
      <PostCard key={blog.id} {...blog} index={index + 1} />
     ))}
    </GridCards>
   </Section>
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
