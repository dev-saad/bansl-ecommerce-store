import Img from "@/components/Image";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { currency } from "@/lib/config";
import { useCartStore } from "@/store/cartStore";
import { ProductType } from "@/types/product";
import { XIcon } from "lucide-react";
import { toast } from "sonner";

export const handleAddToCart = (
 product: ProductType & { quantity: number }
) => {
 useCartStore.getState().addToCart({
  id: product.id,
  name: product.name,
  price: product.discount_price || product.price,
  quantity: product.quantity,
  img: product.image_path,
 });
 const setCartOpen = useCartStore.getState().setCartOpen;
 toast.custom(
  (t) => (
   <div className="flex flex-col gap-3 bg-background ring ring-border rounded-md px-4 py-3 relative w-[400px] max-w-full">
    <h5 className="text-lg leading-none">Added to cart</h5>
    <Separator />
    <div className="w-full flex  gap-3">
     <Img src={product.image_path} alt={product.name} className="w-15 h-17" />
     <div className="flex justify-between flex-1 gap-2">
      <div className="flex flex-col gap-1">
       <span className="text-base line-clamp-1">{product.name}</span>
       <span className="text-xs text-muted-foreground">
        qty: {product.quantity}
       </span>
      </div>
      <div className="flex flex-col items-end justify-between">
       <span className="text-sm mt-1">
        {currency}
        {product.discount_price || product.price}
       </span>
       <Button
        variant="ghost"
        size="sm"
        className="cursor-pointer"
        onClick={() => {
         setCartOpen(true);
         toast.dismiss();
        }}>
        View cart
       </Button>
      </div>
     </div>
    </div>
    <Button
     className="absolute -left-1.5 -top-1.5 w-5 h-5 cursor-pointer"
     variant="secondary"
     size="icon"
     onClick={() => toast.dismiss(t)}>
     <XIcon className="size-4" />
    </Button>
   </div>
  ),
  {}
 );

 // cartToast({
 //  name: product.name,
 //  price: product.discount_price || product.price,
 //  quantity: product.quantity,
 //  img: product.image_path,
 //  cartButton: () => {
 //   setCartOpen(true);
 //   toast.dismiss();
 //  },
 // });
};
