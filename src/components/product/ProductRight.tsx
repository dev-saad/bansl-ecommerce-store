"use client";
import { handleAddToCart } from "@/actions/addToCart";
import { currency } from "@/lib/config";
import { cn, discountPercent } from "@/lib/utils";
import { ProductType } from "@/types/product";
import {
 BanknoteArrowDown,
 Map,
 ShoppingCartIcon,
 StarIcon,
 TruckElectric,
 Undo2,
} from "lucide-react";
import * as m from "motion/react-m";
import { useState } from "react";
import Counter from "../Counter";
import MotionButton from "../motion-elements/MotionButton";
import {
 Accordion,
 AccordionContent,
 AccordionItem,
 AccordionTrigger,
} from "../ui/accordion";
import { Badge } from "../ui/badge";
import {
 Card,
 CardContent,
 CardDescription,
 CardHeader,
 CardTitle,
} from "../ui/card";
import { Separator } from "../ui/separator";

const ProductRight = (product: ProductType) => {
 const [quantity, setQuantity] = useState(1);

 return (
  <div className="flex-1 flex flex-col gap-10">
   <div className="flex flex-col gap-2">
    <h2 className="text-4xl font-semibold">{product.name}</h2>
    <div className="flex items-center gap-3">
     <m.div className="flex items-center">
      <m.div className="flex gap-1 items-center [&_>_span]:leading-tight [&_>_span]:font-medium">
       {product.discount_price && (
        <span className="text-xl md:text-2xl">
         {currency}
         {product.discount_price}
        </span>
       )}
       <span
        className={cn(
         "text-xl md:text-2xl",
         product.discount_price &&
          "decoration line-through text-base md:text-lg"
        )}>
        {currency}
        {product.price}
       </span>
      </m.div>
      {product.discount_price && (
       <m.div>
        <Badge className="text-xs md:text-sm ml-2">
         {discountPercent(product.discount_price, product.price)}% off
        </Badge>
       </m.div>
      )}
     </m.div>
     <Separator orientation="vertical" />
     <div className="flex items-center gap-2">
      <div className="flex">
       {[...Array(5)].map((_, index) => (
        <StarIcon key={index} className="size-4 text-primary" />
       ))}
      </div>
      <span className="text-sm">No reviews</span>
     </div>
    </div>
   </div>
   <Counter defaultQuantity={quantity} onQuantityChange={setQuantity} />
   <div className="flex gap-2">
    <MotionButton hoverEffect="shake" size="lg" className="cursor-pointer">
     Buy Now
    </MotionButton>
    <MotionButton
     variant={"outline"}
     size="lg"
     hoverEffect="shake"
     className="cursor-pointer"
     onClick={() =>
      handleAddToCart({
       ...product,
       quantity,
      })
     }>
     <ShoppingCartIcon />
     Add to Cart
    </MotionButton>
   </div>
   <Separator />
   <Accordion
    type="single"
    collapsible
    className="w-full space-y-3"
    defaultValue="description">
    <AccordionItem value="description" className="border-b-0">
     <AccordionTrigger className="bg-primary-foreground px-4 py-3 text-base hover:no-underline cursor-pointer">
      Description
     </AccordionTrigger>
     <AccordionContent className="py-2 px-4 text-base text-muted-foreground">
      {product.description}
     </AccordionContent>
    </AccordionItem>
    <AccordionItem value="faq">
     <AccordionTrigger className="bg-primary-foreground px-4 py-3 text-base hover:no-underline cursor-pointer">
      FAQ
     </AccordionTrigger>
     <AccordionContent className="py-2 px-4 text-base text-muted-foreground">
      <ul className="list-disc pl-4 flex flex-col gap-2">
       <li>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto provident
        quia debitis blanditiis doloribus nesciunt dolore sed ducimus unde
        accusamus similique non optio reiciendis rem, minima odit libero. Eos,
        accusamus!
       </li>
       <li>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto provident
        quia debitis blanditiis doloribus nesciunt dolore sed ducimus unde
        accusamus similique non optio reiciendis rem, minima odit libero. Eos,
        accusamus!
       </li>
       <li>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto provident
        quia debitis blanditiis doloribus nesciunt dolore sed ducimus unde
        accusamus similique non optio reiciendis rem, minima odit libero. Eos,
        accusamus!
       </li>
      </ul>
     </AccordionContent>
    </AccordionItem>
   </Accordion>
   <div className="grid grid-cols-2 gap-5">
    <Card className="gap-2 border-red-300">
     <CardHeader>
      <TruckElectric />
     </CardHeader>
     <CardContent className="flex flex-col gap-1">
      <CardTitle>
       <h5>Free shipping</h5>
      </CardTitle>
      <CardDescription>
       <p>On order over $100</p>
      </CardDescription>
     </CardContent>
    </Card>
    <Card className="gap-2 border-blue-300">
     <CardHeader>
      <Undo2 />
     </CardHeader>
     <CardContent className="flex flex-col gap-1">
      <CardTitle>
       <h5>Easy return</h5>
      </CardTitle>
      <CardDescription>
       <p>Just a phone call all you need</p>
      </CardDescription>
     </CardContent>
    </Card>
    <Card className="gap-2 border-green-300">
     <CardHeader>
      <Map />
     </CardHeader>
     <CardContent className="flex flex-col gap-1">
      <CardTitle>
       <h5>All over USA delivery</h5>
      </CardTitle>
      <CardDescription>
       <p>Delivery all over USA</p>
      </CardDescription>
     </CardContent>
    </Card>
    <Card className="gap-2 border-amber-300">
     <CardHeader>
      <BanknoteArrowDown />
     </CardHeader>
     <CardContent className="flex flex-col gap-1">
      <CardTitle>
       <h5>Refund policy</h5>
      </CardTitle>
      <CardDescription>
       <p>60 days return policy</p>
      </CardDescription>
     </CardContent>
    </Card>
   </div>
  </div>
 );
};

export default ProductRight;
