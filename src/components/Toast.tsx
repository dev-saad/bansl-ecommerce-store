"use client";

import { currency } from "@/lib/config";
import { XIcon } from "lucide-react";
import { toast as sonnerToast } from "sonner";
import Img from "./Image";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";

/** I recommend abstracting the toast function
 *  so that you can call it without having to use toast.custom everytime. */
export function cartToast(toast: Omit<ToastProps, "id">) {
 return sonnerToast.custom((id) => (
  <Toast
   id={id}
   name={toast.name}
   img={toast.img}
   quantity={toast.quantity}
   price={toast.price}
   cartButton={() => console.log("Button clicked")}
  />
 ));
}

/** A fully custom toast that still maintains the animations and interactions. */
function Toast(props: ToastProps) {
 const { id, img, name, quantity, price, cartButton } = props;

 return (
  <div className="flex flex-col gap-3 bg-background ring ring-border rounded-md px-4 py-3 relative w-full md:max-w-[364px]">
   <h5 className="text-lg leading-none">Added to cart</h5>
   <Separator />
   <div className="w-full flex gap-3">
    <Img src={img} alt={name} className="w-15 h-17" />
    <div className="flex flex-1 gap-2">
     <div className="flex flex-col gap-1">
      <span className="text-base line-clamp-1">{name}</span>
      <span className="text-xs text-muted-foreground">qty: {quantity}</span>
     </div>
     <div className="flex flex-col items-end justify-between">
      <span className="text-sm mt-1">
       {currency}
       {price}
      </span>
      <Button
       variant="ghost"
       size="sm"
       className="cursor-pointer"
       onClick={cartButton}>
       View cart
      </Button>
     </div>
    </div>
   </div>
   <Button
    className="absolute -left-1.5 -top-1.5 w-5 h-5 cursor-pointer"
    variant="secondary"
    size="icon"
    onClick={() => sonnerToast.dismiss(id)}>
    <XIcon className="size-4" />
   </Button>
  </div>
 );
}

// export default function Headless() {
//  return (
//   <button
//    className="relative flex h-10 flex-shrink-0 items-center justify-center gap-2 overflow-hidden rounded-full bg-white px-4 text-sm font-medium shadow-sm transition-all hover:bg-[#FAFAFA] dark:bg-[#161615] dark:hover:bg-[#1A1A19] dark:text-white"
//    onClick={() => {
//     cartToast({
//      title: "This is a headless toast",
//      description:
//       "You have full control of styles and jsx, while still having the animations.",
//      button: {
//       label: "Reply",
//       onClick: () => sonnerToast.dismiss(),
//      },
//     });
//    }}>
//    Render toast
//   </button>
//  );
// }

interface ToastProps {
 id: string | number;
 name: string;
 img: string;
 quantity: number;
 price: number;
 cartButton: () => void;
}
