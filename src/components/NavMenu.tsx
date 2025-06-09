import { navMenus } from "@/lib/siteData";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
 NavigationMenu,
 NavigationMenuContent,
 NavigationMenuItem,
 NavigationMenuLink,
 NavigationMenuList,
 NavigationMenuTrigger,
 navigationMenuTriggerStyle,
} from "./ui/navigation-menu";

const NavMenu = () => {
 const pathname = usePathname();
 const basePath = "/" + pathname.split("/")[1];
 return (
  <NavigationMenu className="hidden lg:flex">
   <NavigationMenuList>
    {navMenus.map((menu) => (
     <NavigationMenuItem key={menu.name}>
      {!menu.dropDownItems ? (
       <Link href={menu.link || "/"} passHref>
        <NavigationMenuLink
         className={cn(
          navigationMenuTriggerStyle(),
          basePath === menu.link && "bg-primary-foreground text-primary"
         )}>
         {"name" in menu && menu.name}
        </NavigationMenuLink>
       </Link>
      ) : (
       <>
        <Link href={menu.link} passHref>
         <NavigationMenuTrigger
          className={cn(
           "cursor-pointer",
           basePath === menu.link && "bg-primary-foreground text-primary"
          )}>
          {menu.name}
         </NavigationMenuTrigger>
        </Link>
        <NavigationMenuContent>
         <div
          className={cn(
           "grid w-[400px] gap-3 p-4 md:w-[500px] grid-cols-2 lg:w-[600px]",
           menu.name === "Categories" && "grid-cols-3"
          )}>
          {menu.dropDownItems?.map(({ link, name, description, Icon }) => (
           <Link href={link || "/"} passHref key={name} className="w-full">
            <NavigationMenuLink
             className={cn(
              navigationMenuTriggerStyle(),
              "w-full overflow-hidden max-w-full flex flex-row gap-2 justify-between items-center h-auto",
              description && "pb-3"
             )}>
             <div className="flex flex-col gap-1">
              <div className="text-base">{name}</div>
              {description && (
               <p className="max-w-[600px] line-clamp-2 text-xs text-muted-foreground">
                {description}
               </p>
              )}
             </div>
             {Icon && <Icon size={16} />}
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
 );
};

export default NavMenu;
