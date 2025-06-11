"use client";

import { getProducts } from "@/actions/getProducts";
import { useScrollDirection } from "@/hooks/scroll";
import { currency } from "@/lib/config";
import { contacts, socials } from "@/lib/siteData";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store/cartStore";
import { ProductType } from "@/types/product";
import {
 CreditCard,
 HeartIcon,
 LifeBuoy,
 LogInIcon,
 LogOutIcon,
 LucideShoppingCart,
 ReceiptText,
 SearchIcon,
 Settings,
 User,
 User2Icon,
 UserIcon,
 UserPlus,
} from "lucide-react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Counter from "./Counter";
import Img from "./Image";
import Logo from "./Logo";
import MotionButton from "./motion-elements/MotionButton";
import NavMenu from "./NavMenu";
import Sidebar from "./Sidebar";
import { Button, buttonVariants } from "./ui/button";
import {
 CommandDialog,
 CommandEmpty,
 CommandGroup,
 CommandInput,
 CommandItem,
 CommandList,
 CommandSeparator,
} from "./ui/command";
import {
 DropdownMenu,
 DropdownMenuContent,
 DropdownMenuItem,
 DropdownMenuLabel,
 DropdownMenuSeparator,
 DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Separator } from "./ui/separator";
import {
 Sheet,
 SheetContent,
 SheetFooter,
 SheetHeader,
 SheetTitle,
 SheetTrigger,
} from "./ui/sheet";

const Header = () => {
 const [showSearch, setShowSearch] = useState(false);
 const logoRef = useRef<HTMLDivElement>(null);
 const [products, setProducts] = useState<ProductType[]>();
 const [searchValue, setSearchValue] = useState("");
 const { isScrolled } = useScrollDirection();
 const items = useCartStore((state) => state.items);
 const removeFromCart = useCartStore((state) => state.removeFromCart);
 const updateQuantity = useCartStore((state) => state.updateQuantity);
 const subtotal = useCartStore((state) => state.subtotal());
 const cartOpen = useCartStore((state) => state.cartOpen);
 const setCartOpen = useCartStore((state) => state.setCartOpen);

 useEffect(() => {
  const fetchProducts = async () => {
   const { products } = await getProducts({ search: searchValue });
   setProducts(products);
  };
  fetchProducts();
 }, [searchValue]);

 const profileLinks = [
  {
   name: "Profile",
   Icon: UserIcon,
   link: "/profile",
  },
  {
   name: "Orders",
   Icon: ReceiptText,
   link: "/orders",
  },
  {
   name: "Wishlist",
   Icon: HeartIcon,
   link: "/wishlist",
  },
  {
   name: "Help",
   Icon: LifeBuoy,
   link: "/help",
  },
  {
   name: "Log Out",
   Icon: LogOutIcon,
  },
 ];

 return (
  <m.header
   layoutRoot
   className="flex flex-col justify-center items-center divide-y fixed z-50 w-full bg-background top-0">
   <div className="w-full">
    <div className="container flex items-center h-20 py-0">
     <m.div
      ref={logoRef}
      animate={
       isScrolled
        ? {
           x: 40,
          }
        : {
           x: 0,
          }
      }>
      <Logo />
     </m.div>
     <AnimatePresence initial={false}>
      {!isScrolled && (
       <m.div
        className="flex-1 flex justify-between ml-10 md:ml-20"
        initial={{
         opacity: 0,
         y: -20,
        }}
        exit={{
         opacity: 0,
         y: -20,
        }}
        animate={{
         opacity: 1,
         y: 0,
         transition: {
          delay: 0.2,
         },
        }}
        key="topContent">
        <address className="hidden sm:flex items-center gap-0 md:gap-3">
         {contacts
          .filter(({ type }) => type !== "address")
          .map(({ Icon, data, link }) => {
           return (
            <Link
             href={link}
             key={data}
             className={cn(
              buttonVariants({
               variant: "link",
               size: "sm",
               className: "text-foreground hover:text-primary",
              })
             )}>
             <Icon />
             <span>{data}</span>
            </Link>
           );
          })}
        </address>
        <div className="ml-auto flex gap-2 items-center">
         {socials.map(({ Icon, link, name }) => (
          <MotionButton
           variant={"outline"}
           size={"icon"}
           className="text-foreground hover:text-primary"
           key={name}
           asChild>
           <Link href={link}>
            <Icon />
           </Link>
          </MotionButton>
         ))}
        </div>
       </m.div>
      )}
     </AnimatePresence>
    </div>
   </div>
   <m.div
    className="container py-0 h-14"
    animate={
     isScrolled
      ? {
         height: 0,
        }
      : {
         height: 56,
        }
    }
    transition={{
     duration: 0.3,
    }}>
    <m.div
     className="h-full flex items-center flex-wrap ml-auto gap-1"
     animate={
      isScrolled
       ? {
          y: -56,
          gap: (logoRef.current?.clientWidth ?? 0) + 38 + "px",
          transition: {
           type: "tween",
           ease: "easeInOut",
          },
         }
       : {
          y: 0,
          gap: "4px",
          transition: {
           type: "tween",
           ease: "easeInOut",
           width: {
            delay: 0.2,
           },
          },
         }
     }>
     <Sidebar />
     <NavMenu />
     <div className="flex items-center gap-2 ml-auto">
      <div className="flex relative pl-1 gap-1">
       <Button
        variant="ghost"
        size={"icon"}
        className={cn(
         "cursor-pointer",
         showSearch && "bg-primary-foreground text-primary"
        )}
        onClick={() => setShowSearch(true)}>
        <SearchIcon />
       </Button>
       {/* <AnimatePresence>
        {showSearch && (
      
        )}
       </AnimatePresence> */}
       <CommandDialog open={showSearch} onOpenChange={setShowSearch}>
        <CommandInput
         placeholder="Type a command or search..."
         onValueChange={(value) => setSearchValue(value)}
        />
        <CommandList>
         <CommandEmpty>No results found.</CommandEmpty>
         <CommandGroup heading="Products">
          {products?.map((product) => (
           <CommandItem
            key={product.id}
            value={`${product.name} ${product.id}`}
            className="hover:!bg-primary-foreground">
            <Img
             src={product.image_path}
             className="min-w-10 w-15 aspect-square"
             alt="Product Img"
            />
            <div className="flex flex-col w-fit">
             <span className="text-base font-medium">{product.name}</span>
             <p className="line-clamp-2 text-sm text-muted-foreground">
              {product.description}
             </p>
            </div>
           </CommandItem>
          ))}
         </CommandGroup>
         <CommandSeparator />
         <CommandGroup heading="User">
          <CommandItem>
           <User />
           <span>Profile</span>
          </CommandItem>
          <CommandItem>
           <CreditCard />
           <span>Orders</span>
          </CommandItem>
          <CommandItem>
           <Settings />
           <span>Settings</span>
          </CommandItem>
         </CommandGroup>
        </CommandList>
       </CommandDialog>
      </div>
      <div>
       <DropdownMenu>
        <DropdownMenuTrigger asChild>
         <Button variant={"ghost"} size={"icon"} className="cursor-pointer">
          <User2Icon />
         </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-50">
         <DropdownMenuLabel>My Account</DropdownMenuLabel>
         {profileLinks.map(({ name, Icon, link }) => (
          <DropdownMenuItem key={name} asChild>
           <Link href={link || ""}>
            <Icon />
            {name}
           </Link>
          </DropdownMenuItem>
         ))}
         <DropdownMenuSeparator />
         <DropdownMenuItem>
          <LogInIcon />
          Login
         </DropdownMenuItem>
         <DropdownMenuItem>
          <UserPlus />
          Sign Up
         </DropdownMenuItem>
        </DropdownMenuContent>
       </DropdownMenu>
      </div>
      <div>
       <Sheet open={cartOpen} onOpenChange={setCartOpen}>
        <SheetTrigger asChild>
         <Button variant={"ghost"} size={"icon"} className="cursor-pointer">
          <LucideShoppingCart />
         </Button>
        </SheetTrigger>
        <SheetContent side="right" className="sm:max-w-lg">
         <SheetHeader>
          <SheetTitle className="text-2xl">Shopping cart</SheetTitle>
         </SheetHeader>
         <Separator />
         <div className="flex flex-col gap-5 pt-3 px-6 divide-y overflow-y-auto flex-1">
          <AnimatePresence>
           {items.length > 0 ? (
            items.map((item) => (
             <m.div
              className="flex flex-col md:flex-row gap-4 pb-5"
              key={item.id}
              initial={{
               opacity: 0,
               x: 20,
              }}
              animate={{
               opacity: 1,
               x: 0,
              }}
              exit={{
               opacity: 0,
               x: 20,
              }}>
              <Img src={item.img} alt={item.name} className="w-20 h-22" />
              <div className="flex-1 h-full flex justify-between">
               <div className="h-full flex flex-col gap-3">
                <p className="text-base md:text-lg lg:text-xl font-medium">
                 {item.name}
                </p>
                <Counter
                 size="sm"
                 defaultQuantity={item.quantity}
                 onQuantityChange={(qty) => updateQuantity(item.id, qty)}
                />
               </div>
               <div className="h-full flex flex-col items-end justify-between">
                <span className="text-base font-medium mt-1">
                 {currency}
                 {item.price}
                </span>
                <Button
                 variant="ghost"
                 onClick={() => removeFromCart(item.id)}
                 className="cursor-pointer">
                 Remove
                </Button>
               </div>
              </div>
             </m.div>
            ))
           ) : (
            <div className="h-full flex justify-center items-center">
             <p className="text-center">
              You haven&apos;t added any products to your cart
             </p>
            </div>
           )}
          </AnimatePresence>
         </div>
         <SheetFooter className="border-t gap-4">
          <div>
           <div className="flex w-full justify-between">
            <h4 className="text-lg font-medium">Subtotal</h4>
            <span className="font-medium">
             {currency}
             {subtotal}
            </span>
           </div>
           <p className="text-muted-foreground">
            Shipping and taxes calculated at checkout.
           </p>
          </div>
          <MotionButton
           className="w-full cursor-pointer"
           disabled={items.length < 1}
           size="lg"
           mainClass="w-full"
           onClick={() => setCartOpen(false)}
           asChild>
           <Link href="/checkout">Checkout</Link>
          </MotionButton>
         </SheetFooter>
        </SheetContent>
       </Sheet>
      </div>
     </div>
    </m.div>
   </m.div>
  </m.header>
 );
};

export default Header;
