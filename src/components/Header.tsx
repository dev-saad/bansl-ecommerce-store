"use client";

import { breakpoints } from "@/enums/screenSizes";
import { Breakpoint } from "@/hooks/breakpoints";
import { useScrollDirection } from "@/hooks/scroll";
import { contacts, socials } from "@/lib/siteData";
import { cn } from "@/lib/utils";
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";
import { LucideShoppingCart, SearchIcon, User2Icon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useRef, useState } from "react";
import Logo from "./Logo";
import MotionButton from "./motion-elements/MotionButton";
import NavMenu from "./NavMenu";
import Sidebar from "./Sidebar";
import { Button, buttonVariants } from "./ui/button";
import {
 DropdownMenuContent,
 DropdownMenuItem,
 DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Input } from "./ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";

const Header = () => {
 const [showSearch, setShowSearch] = useState(false);
 const logoRef = useRef<HTMLDivElement>(null);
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

 const { isScrolled } = useScrollDirection();

 return (
  <motion.header
   layoutRoot
   className="flex flex-col justify-center items-center divide-y fixed z-50 w-full bg-background top-0">
   <div className="w-full">
    <div className="container flex items-center h-20 pb-0">
     <motion.div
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
     </motion.div>
     <AnimatePresence initial={false}>
      {!isScrolled && (
       <motion.div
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
             className={cn(buttonVariants({ variant: "link", size: "sm" }))}>
             <Icon />
             <span>{data}</span>
            </Link>
           );
          })}
        </address>
        <div className="ml-auto flex gap-2 items-center">
         {socials.map(({ Icon, link, name }) => (
          <MotionButton variant={"outline"} size={"icon"} key={name} asChild>
           <Link href={link}>
            <Icon />
           </Link>
          </MotionButton>
         ))}
        </div>
       </motion.div>
      )}
     </AnimatePresence>
    </div>
   </div>
   <motion.div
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
    <motion.div
     className="h-full flex items-center flex-wrap ml-auto "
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
      <div>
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
      </div>
      <div>
       <Popover>
        <PopoverTrigger asChild>
         <Button variant={"ghost"} size={"icon"} className="cursor-pointer">
          <LucideShoppingCart />
         </Button>
        </PopoverTrigger>
        <PopoverContent align="end">
         Place content for the popover here.
        </PopoverContent>
       </Popover>
      </div>
     </div>
    </motion.div>
   </motion.div>
  </motion.header>
 );
};

export default Header;
