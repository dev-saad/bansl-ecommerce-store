"use client";

import { ProductType } from "@/types/product";
import { Clock, Truck } from "lucide-react";
import Link from "next/link";
import MotionButton from "../motion-elements/MotionButton";
import { Button } from "../ui/button";
import BannerProducts from "./BannerProducts";

const Banner = ({ products }: { products: ProductType[] }) => {
 return (
  <section>
   <div className="container flex items-center flex-col min-h-[82dvh]">
    <div className="flex flex-col-reverse lg:flex-row justify-between gap-10 w-full h-full items-center my-auto">
     <div className="flex-1 max-w-[700px] flex flex-col items-center lg:items-start gap-6">
      <h2 className="text-4xl sm:text-5xl xl:text-6xl leading-tight text-center lg:text-left">
       Discover elegant & affordable furniture for every room
      </h2>
      <BannerProducts products={products} className="flex lg:hidden" />
      <p className="text-xl text-muted-foreground max-w-[600px] leading-relaxed text-center lg:text-left">
       Transform your furniture with sophisticated and stylish pieces, and
       create a serene and inviting home.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4 xl:gap-8 mt-5">
       <MotionButton
        size="lg"
        hoverEffect="shake"
        className="text-sm xl:text-base"
        asChild>
        <Link href="/products">Shop now</Link>
       </MotionButton>
       <Button variant="ghost" size="lg" className="text-sm xl:text-base">
        <Truck className="size-6" />
        Free delivery
       </Button>
       <Button variant="ghost" size="lg" className="text-sm xl:text-base">
        <Clock className="size-6" />
        Always on-time
       </Button>
      </div>
     </div>
     <BannerProducts products={products} className="hidden lg:flex" />
    </div>
    {/* <div className="w-full grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-grid -mt-[3%] px-5 lg:px-5">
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
    </div> */}
   </div>
  </section>
 );
};

export default Banner;
