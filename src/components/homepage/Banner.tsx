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
   </div>
  </section>
 );
};

export default Banner;
