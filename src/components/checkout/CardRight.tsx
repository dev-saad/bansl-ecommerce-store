"use client";

import { currency } from "@/lib/config";
import { shippings } from "@/lib/siteData";
import { useCartStore } from "@/store/cartStore";
import { useCheckoutStore } from "@/store/checkoutStore";
import Link from "next/link";
import Img from "../Image";
import MotionButton from "../motion-elements/MotionButton";
import { Button } from "../ui/button";
import {
 Card,
 CardAction,
 CardContent,
 CardFooter,
 CardHeader,
} from "../ui/card";
import { Input } from "../ui/input";

const CardRight = () => {
 const items = useCartStore((state) => state.items);
 const subtotal = useCartStore((state) => state.subtotal());
 const { shippingMethod } = useCheckoutStore();
 const shippingPrice =
  shippings.find((s) => s.value === shippingMethod)?.cost || 0;

 return (
  <div className="flex-1 max-w-full lg:max-w-[600px] h-fit lg:sticky top-25">
   <Card>
    <CardHeader>
     <h4 className="text-xl font-medium">Order Summery</h4>
    </CardHeader>
    <CardContent className="flex flex-col gap-4">
     {items.length > 0 ? (
      items.map((item) => (
       <div className="flex items-center gap-4" key={item.id}>
        <div className="relative">
         <Img src={item.img} alt={item.name} className="w-13 aspect-square" />
         <div className="absolute -top-2 -right-2 text-[10px] w-4 aspect-square rounded-full bg-primary flex justify-center items-center text-white leading-none">
          {item.quantity}
         </div>
        </div>
        <div className="flex flex-col mb-1">
         <span className="font-medium">{item.name}</span>
         <span className="text-muted-foreground text-xs">
          Material: Wood, Metal | Color: Unique
         </span>
        </div>
        <span className="ml-auto text-sm">
         {currency}
         {item.price}
        </span>
       </div>
      ))
     ) : (
      <div className="flex flex-col items-center gap-2">
       <p>Your Cart is empty. Start adding favorite products to cart! </p>
       <MotionButton hoverEffect="shake" className="cursor-pointer" asChild>
        <Link href="/products">Explore Products</Link>
       </MotionButton>
      </div>
     )}
     <div className="flex gap-2">
      <Input placeholder="Discount code or gift card" />
      <MotionButton className="cursor-pointer">Apply</MotionButton>
     </div>
     <div className="flex flex-col gap-2">
      <div className="flex justify-between items-center">
       <span className="text-sm">Subtotal</span>
       <span className="text-sm">
        {currency}
        {subtotal}
       </span>
      </div>
      <div className="flex justify-between items-center">
       <span className="text-sm">Shipping</span>
       <span className="text-sm">
        {currency}
        {shippingPrice}
       </span>
      </div>
      <div className="flex justify-between items-center">
       <span className="text-sm">Discount</span>
       <span className="text-sm">{currency}0</span>
      </div>
      <div className="flex justify-between items-center">
       <span className="text-base font-medium">Total</span>
       <span className="text-base font-medium">
        {currency}
        {subtotal + Number(shippingPrice)}
       </span>
      </div>
     </div>
    </CardContent>
    <CardFooter className="lg:hidden">
     <CardAction className="w-full">
      <Button className="w-full cursor-pointer">Pay Now</Button>
     </CardAction>
    </CardFooter>
   </Card>
  </div>
 );
};

export default CardRight;
