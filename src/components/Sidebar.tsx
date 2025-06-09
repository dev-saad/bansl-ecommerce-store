import { contacts, navMenus } from "@/lib/siteData";
import { cn } from "@/lib/utils";
import { MenuIcon } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import Logo from "./Logo";
import {
 Accordion,
 AccordionContent,
 AccordionItem,
 AccordionTrigger,
} from "./ui/accordion";
import { Button, buttonVariants } from "./ui/button";
import { Separator } from "./ui/separator";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";

const Sidebar = () => {
 const [sidebarOpen, setSidebarOpen] = useState(false);
 const sidebarRef = useRef<HTMLDivElement>(null);
 return (
  <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
   <SheetTrigger asChild>
    <Button variant={"ghost"} size={"icon"} className="cursor-pointer">
     <MenuIcon />
    </Button>
   </SheetTrigger>
   <SheetContent side="left" ref={sidebarRef} className="px-6 py-10">
    <Logo />
    <Separator />
    <Accordion type="single" className="flex flex-col gap-2" collapsible>
     {navMenus.map(({ link, name, dropDownItems }, index) =>
      dropDownItems ? (
       <AccordionItem value={"item-" + index} key={link} className="border-b-0">
        <AccordionTrigger
         className={cn(
          buttonVariants({ variant: "ghost" }),
          "justify-start !px-4 hover:no-underline hover:[&>svg]:text-primary [&[data-state=open]]:bg-primary-foreground/50 [&[data-state=open]]:text-primary [&[data-state=open]>svg]:text-primary"
         )}>
         {name}
        </AccordionTrigger>
        <AccordionContent className=" ml-4 px-2 border-l border-primary/20">
         {dropDownItems.map(({ link, name, Icon }) => (
          <Link
           href={link}
           key={name}
           className={cn(
            buttonVariants({ variant: "link" }),
            "w-full justify-between h-[42px] !px-0 group relative before:content-[''] before:absolute before:w-1.5 before:h-0.5 before:bg-primary/20 hover:before:border-border hover:before:scale-x-200 before:duration-300 before:origin-left hover:before:bg-primary before:-left-2"
           )}>
           <span className="group-hover:translate-x-2 duration-300">
            {name}
           </span>
           {Icon && <Icon size={16} />}
          </Link>
         ))}
        </AccordionContent>
       </AccordionItem>
      ) : (
       <Link
        key={link}
        href={link}
        className={cn(
         buttonVariants({ variant: "ghost" }),
         "w-full justify-start text-foreground"
        )}>
        {name}
       </Link>
      )
     )}
    </Accordion>
    <address className="sm:hidden flex items-center gap-0 md:gap-3 flex-wrap">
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
   </SheetContent>
  </Sheet>
 );
};

export default Sidebar;
