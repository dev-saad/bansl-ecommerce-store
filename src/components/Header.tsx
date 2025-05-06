"use client";

import { breakpoints } from "@/enums/screenSizes";
import { Breakpoint } from "@/hooks/breakpoints";
import { cn } from "@/lib/utils";
import {
 IconType,
 SiFacebook,
 SiInstagram,
 SiX,
 SiYoutube,
} from "@icons-pack/react-simple-icons";
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";
import {
 ArrowRight,
 LucideProps,
 LucideShoppingCart,
 MailIcon,
 MenuIcon,
 PhoneCallIcon,
 SearchIcon,
 User2Icon,
} from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { ComponentType, useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import { Button } from "./ui/button";
import {
 DropdownMenuContent,
 DropdownMenuItem,
 DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Input } from "./ui/input";
import {
 NavigationMenu,
 NavigationMenuContent,
 NavigationMenuItem,
 NavigationMenuLink,
 NavigationMenuList,
 NavigationMenuTrigger,
 navigationMenuTriggerStyle,
} from "./ui/navigation-menu";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";

const Header = () => {
 const [showSearch, setShowSearch] = useState(false);
 const [sidebarOpen, setSidebarOpen] = useState(false);
 const sidebarRef = useRef<HTMLDivElement>(null);
 const logoRef = useRef<HTMLDivElement>(null);
 const [logoCenterValue, setLogoCenterValue] = useState(0);
 const contacts: {
  type: string;
  Icon: ComponentType<LucideProps>;
  data: string;
 }[] = [
  {
   type: "phone",
   Icon: PhoneCallIcon,
   data: "(504) 4466-0757",
  },
  {
   type: "email",
   Icon: MailIcon,
   data: "contact@bansl.com",
  },
 ];

 const socials: { name: string; Icon: IconType; link: string }[] = [
  {
   name: "Facebook",
   Icon: SiFacebook,
   link: "www.facebook.com",
  },
  {
   name: "X",
   Icon: SiX,
   link: "www.x.com",
  },
  {
   name: "YouTube",
   Icon: SiYoutube,
   link: "www.youtube.com",
  },
  {
   name: "Instagram",
   Icon: SiInstagram,
   link: "www.instagram.com",
  },
 ];

 const navMenus: {
  name: string;
  link: string;
  dropDownItems?: {
   name: string;
   link: string;
   description?: string;
   icon?: ComponentType<LucideProps>;
  }[];
 }[] = [
  {
   name: "Home",
   link: "/",
  },
  {
   name: "Products",
   link: "/products",
   dropDownItems: [
    {
     name: "Product 1",
     link: "/product-1",
     description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,",
    },
    {
     name: "Product 2",
     link: "/product-2",
     description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,",
    },
    {
     name: "Product 3",
     link: "/product-3",
    },
    {
     name: "Product 4",
     link: "/product-4",
    },
    {
     name: "Product 5",
     link: "/product-5",
    },
    {
     name: "Product 6",
     link: "/product-6",
    },
    {
     name: "View All",
     link: "/products",
     icon: ArrowRight,
    },
   ],
  },
  {
   name: "Categories",
   link: "/categories",
   dropDownItems: [
    {
     name: "Category 1",
     link: "/category-1",
     description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,",
    },
    {
     name: "Category 2",
     link: "/category-2",
     description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,",
    },
    {
     name: "Category 3",
     link: "/category-3",
    },
    {
     name: "Category 3",
     link: "/category-3",
    },
    {
     name: "Category 4",
     link: "/category-4",
    },
    {
     name: "Category 5",
     link: "/category-5",
    },
   ],
  },
  {
   name: "About Us",
   link: "/",
  },
  {
   name: "Contact",
   link: "/",
  },
 ];

 //  const sidebarRoutes = [{
 //   name:
 //  }];

 const searchVariants = {
  hidden: {
   maxWidth: "2.25rem",
   opacity: 0,
  },
  visible: {
   maxWidth: "14rem",
   width: Breakpoint(breakpoints.LG) ? "12rem" : "14rem",
   opacity: 1,
  },
 };

 const onSearchVariants = {
  hidden: {
   opacity: 0,
   width: 0,
   x: -20,
  },
  visible: {
   opacity: 1,
   width: "auto",
   x: 0,
   transition: {
    delay: 0.1,
   },
  },
 };

 const LogoVariants = {
  default: {
   zIndex: 1,
   x: 0,
   transition: {
    type: "tween",
   },
  },
  animate: {
   zIndex: 60,
   x: logoCenterValue + "px",
   transition: {
    type: "tween",
    delay: 0.05,
   },
  },
 };
 const calculateLogoCenter = () => {
  const logoOffsetLeft = logoRef.current?.getBoundingClientRect().left ?? 0;
  const logoOffsetWidth = logoRef.current?.getBoundingClientRect().width ?? 0;
  const sidebarWidth = sidebarRef.current?.getBoundingClientRect().width ?? 0;
  // Calculate the offset to center the logo
  const offsetToCenterLogo =
   sidebarWidth / 2 - (logoOffsetLeft + logoOffsetWidth / 2);
  setLogoCenterValue(offsetToCenterLogo);
 };

 useEffect(() => {
  setTimeout(() => {
   calculateLogoCenter();
  }, 0); // Initial calculation
 }, [sidebarOpen, logoRef]);

 return (
  <header className="flex flex-col justify-center items-center divide-y">
   <div className="w-full">
    <div className="container flex items-center h-20">
     <motion.div
      variants={LogoVariants}
      initial="default"
      animate={sidebarOpen ? "animate" : "default"}
      ref={logoRef}>
      <Logo />
     </motion.div>
     <address className="flex items-center gap-3 ml-20">
      {contacts.map(({ Icon, data, type }) => (
       <Button key={data} variant={"link"} asChild>
        <Link
         href={`${
          (type === "phone" && "tel:") || (type === "email" && "mailto:")
         }:${data}`}
         className="">
         <Icon />
         <span>{data}</span>
        </Link>
       </Button>
      ))}
     </address>
     <div className="ml-auto flex gap-2 items-center">
      {socials.map(({ Icon, link, name }) => (
       <Button variant={"outline"} size={"icon"} key={name} asChild>
        <Link href={link}>
         <Icon />
        </Link>
       </Button>
      ))}
     </div>
    </div>
   </div>
   <div className="container min-h-14 py-3 flex items-center flex-wrap gap-1">
    <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
     <SheetTrigger asChild>
      <Button variant={"ghost"} size={"icon"} className="cursor-pointer">
       <MenuIcon />
      </Button>
     </SheetTrigger>
     <SheetContent side="left" ref={sidebarRef}></SheetContent>
    </Sheet>
    <NavigationMenu>
     <NavigationMenuList>
      {navMenus.map((menu) => (
       <NavigationMenuItem key={menu.name}>
        {!menu.dropDownItems ? (
         <Link href={menu.link || "/"} passHref>
          <NavigationMenuLink className={navigationMenuTriggerStyle()}>
           {"name" in menu && menu.name}
          </NavigationMenuLink>
         </Link>
        ) : (
         <>
          <Link href={menu.link} passHref>
           <NavigationMenuTrigger className="cursor-pointer">
            {menu.name}
           </NavigationMenuTrigger>
          </Link>
          <NavigationMenuContent>
           <div className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
            {menu.dropDownItems?.map((item) => (
             <Link
              href={menu.link || "/"}
              passHref
              key={item.name}
              className="w-full">
              <NavigationMenuLink
               className={cn(
                navigationMenuTriggerStyle(),
                "w-full overflow-hidden max-w-full flex flex-row gap-2 justify-between items-center h-auto",
                item.description && "pb-3"
               )}>
               <div className="flex flex-col gap-1">
                <div className="text-base">{item.name}</div>
                {item.description && (
                 <p className="max-w-[600px] line-clamp-2 text-xs text-muted-foreground">
                  {item.description}
                 </p>
                )}
               </div>
               {item.icon && <item.icon size={16} />}
              </NavigationMenuLink>
             </Link>
            ))}
           </div>
          </NavigationMenuContent>
         </>
        )}
       </NavigationMenuItem>
      ))}
     </NavigationMenuList>
    </NavigationMenu>
    <div className="flex items-center gap-2 ml-auto">
     <div className="flex relative pl-1 gap-1">
      <motion.div
       variants={searchVariants}
       initial={"hidden"}
       animate={showSearch ? "visible" : "hidden"}
       className=""
       transition={{
        type: "tween",
        duration: 0.3,
        ease: ["easeIn", "easeOut"],
       }}>
       <Input
        onBlur={() => setShowSearch(false)}
        onFocus={() => setShowSearch(true)}
        className="max-w-full"
        placeholder="Search for what you need"
       />
      </motion.div>
      <Button
       variant={showSearch ? "secondary" : "ghost"}
       size={"icon"}
       className={`absolute right-0 cursor-pointer`}
       onClick={() => setShowSearch(true)}
       onFocus={() => setShowSearch(true)}
       onBlur={() => setShowSearch(false)}>
       <SearchIcon />
      </Button>
     </div>
     <motion.div
      variants={onSearchVariants}
      initial={"visible"}
      animate={Breakpoint(breakpoints.LG) && showSearch ? "hidden" : "visible"}>
      <DropdownMenu>
       <DropdownMenuTrigger asChild>
        <Button variant={"ghost"} size={"icon"} className="cursor-pointer">
         <User2Icon />
        </Button>
       </DropdownMenuTrigger>
       <DropdownMenuContent align="end">
        <DropdownMenuItem>Login</DropdownMenuItem>
        <DropdownMenuItem>Sign Up</DropdownMenuItem>
       </DropdownMenuContent>
      </DropdownMenu>
     </motion.div>
     <motion.div
      variants={onSearchVariants}
      initial={"visible"}
      animate={Breakpoint(breakpoints.LG) && showSearch ? "hidden" : "visible"}>
      <Popover>
       <PopoverTrigger>
        <Button variant={"ghost"} size={"icon"} className="cursor-pointer">
         <LucideShoppingCart />
        </Button>
       </PopoverTrigger>
       <PopoverContent align="end">
        Place content for the popover here.
       </PopoverContent>
      </Popover>
     </motion.div>
    </div>
   </div>
  </header>
 );
};

export default Header;
