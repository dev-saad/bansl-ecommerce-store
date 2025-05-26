import { contacts, navMenus } from "@/lib/siteData";
import { cn } from "@/lib/utils";
import { MenuIcon } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import {
 Accordion,
 AccordionContent,
 AccordionItem,
 AccordionTrigger,
} from "./ui/accordion";
import { Button, buttonVariants } from "./ui/button";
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
    <Accordion type="single" className="flex flex-col" collapsible>
     {navMenus.map(({ link, name, dropDownItems }, index) =>
      dropDownItems ? (
       <AccordionItem value={"item-" + index} key={link} className="border-b-0">
        <AccordionTrigger className="underline-offset-4 cursor-pointer">
         {name}
        </AccordionTrigger>
        <AccordionContent className="px-4">
         {dropDownItems.map(({ link, name, Icon }) => (
          <Link
           href={link}
           key={name}
           className={cn(
            buttonVariants({ variant: "link" }),
            "w-full justify-between h-[42px] !px-0"
           )}>
           {name}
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
         buttonVariants({ variant: "link" }),
         "w-full justify-start h-[52px] px-0 text-foreground"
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
